import { registerPlugin } from '@capacitor/core';
const NativeBackupDownloads=registerPlugin('NativeBackupDownloads');
const DB_NAME='daily-khata-files', STORE='files', DB_VERSION=1;
function safeFolderPart(value,fallback='Customer'){
 const cleaned=String(value||fallback).normalize('NFKC').replace(/[\\\\/:*?"<>|]/g,'_').replace(/[. ]+$/g,'').trim();
 return (cleaned||fallback).slice(0,70);
}
function timestampForRecord(record){
 const date=String(record.date||'').match(/^\d{4}-\d{2}-\d{2}$/)?record.date:new Date(record.createdAt||Date.now()).toISOString().slice(0,10);
 const stamp=new Date(Number(record.createdAt)||Date.now());
 const time=[stamp.getHours(),stamp.getMinutes(),stamp.getSeconds()].map(v=>String(v).padStart(2,'0')).join('-');
 return {date,time};
}
async function mirrorToDownloads(record){
 if(!record?.blob||!record?.id)return false;
 const dataUrl=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(String(fr.result));fr.onerror=reject;fr.readAsDataURL(record.blob)});
 const base64=dataUrl.split(',')[1]||'';
 const sourceFolder=String(record.folder||'');
 const isShopDocument=sourceFolder.startsWith('Shop Documents')||sourceFolder==='Document';
 const isDebit=String(record.type||'').toLowerCase()==='debit'||sourceFolder.includes('Debits');
 const side=isDebit?'Debits':'Credits';
 const customerKey=safeFolderPart(String(record.customerId||'').slice(0,8),'legacy');
 const customer=safeFolderPart(record.customerName,'Customer').slice(0,60);
 const folder=isShopDocument?'Shop Documents':(record.customerId?side+'/'+customer+'__'+customerKey:side+'/'+customer);
 const {date,time}=timestampForRecord(record);
 const original=safeFolderPart(record.name||'attachment','attachment');
 const filename=`${date}_${time}_${String(record.id).slice(0,8)}_${original}`;
 const saved=await NativeBackupDownloads.saveFile({folder,filename,base64,mimeType:record.mimeType||record.blob.type||'application/octet-stream'});
 return saved?.uri||null;
}
function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function put(record){
 const db=await openDb();
 await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put({...record,blob:record.blob});tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)};});
 try{const mirrorUri=await mirrorToDownloads(record);if(mirrorUri){const saved=await get(record.id);await putLocal({...saved,mirrorUri});}}
 catch(error){console.warn('Attachment mirror unavailable; IndexedDB copy remains available',record.id,error);try{const saved=await get(record.id);if(saved)await putLocal({...saved,mirrorAttemptedAt:Date.now()});}catch(markError){console.warn('Could not mark attachment mirror migration state',record.id,markError);}}
 return true;
}
async function putLocal(record){const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(record);tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)};});}
async function get(id){const db=await openDb();return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>{db.close();resolve(r.result||null)};r.onerror=()=>{db.close();reject(r.error)}});}
async function all(){const db=await openDb();return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>{db.close();resolve(r.result||[])};r.onerror=()=>{db.close();reject(r.error)}});}
async function remove(id){const record=await get(id);if(record?.mirrorUri&&NativeBackupDownloads?.deleteFile){try{await NativeBackupDownloads.deleteFile({uri:record.mirrorUri});}catch(error){console.error('Downloads attachment copy could not be deleted; keeping its ledger record for retry',id,error);throw new Error('The Downloads copy could not be deleted. The attachment is still listed; retry deletion or remove the Downloads copy manually.');}}const db=await openDb();await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error||new Error('Attachment deletion failed'));};});return true;}
async function exportAll(){const rows=await all(),out=[];for(const r of rows){const dataUrl=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(String(fr.result));fr.onerror=reject;fr.readAsDataURL(r.blob)});const {blob,...meta}=r;out.push({...meta,dataUrl});}return out;}
async function importAll(rows){
 const prepared=[];
 for(const r of rows||[]){
  if(!r?.id||typeof r.dataUrl!=='string'||!/^data:[^,]+;base64,[A-Za-z0-9+/=\r\n]*$/i.test(r.dataUrl))throw new Error('Backup contains an invalid embedded attachment.');
  const response=await fetch(r.dataUrl);if(!response.ok)throw new Error('Could not decode a backup attachment.');
  const blob=await response.blob();const {dataUrl,...meta}=r;prepared.push({...meta,blob,mirrorUri:null});
 }
 const db=await openDb();
 await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE);tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error||new Error('Attachment import rolled back'));};try{store.clear();prepared.forEach(record=>store.put(record));}catch(error){try{tx.abort();}catch(_){}db.close();reject(error);}});
 // The IndexedDB replacement above is the restore's source of truth. Downloads
 // mirroring is best-effort only: a mirror/metadata failure must never turn a
 // committed import into a failed restore or make the caller roll back good data.
 for(const record of prepared){
  try{
   const mirrorUri=await mirrorToDownloads(record);
   try{await putLocal({...record,mirrorUri:mirrorUri||null,mirrorAttemptedAt:Date.now()});}
   catch(metadataError){console.warn('Restored attachment is safe in IndexedDB; mirror metadata update failed',record.id,metadataError);}
  }catch(error){
   console.warn('Restored attachment remains in app storage; Downloads mirror failed',record.id,error);
   try{await putLocal({...record,mirrorUri:null,mirrorAttemptedAt:Date.now()});}
   catch(metadataError){console.warn('Restored attachment is safe in IndexedDB; could not record mirror attempt',record.id,metadataError);}
  }
 }
 return true;
}
async function updateTransactionAttachment(id,patch){const current=await get(id);if(!current)throw new Error('Attachment file not found: '+id);const updated={...current,...patch};let nextMirrorUri=null;if(current.mirrorUri||NativeBackupDownloads?.saveFile){try{nextMirrorUri=await mirrorToDownloads(updated);}catch(error){throw new Error('Could not move attachment to the updated transaction folder. The original attachment was kept. '+(error?.message||''));}}try{await putLocal({...updated,mirrorUri:nextMirrorUri||null,mirrorAttemptedAt:Date.now()});}catch(error){if(nextMirrorUri&&NativeBackupDownloads?.deleteFile){try{await NativeBackupDownloads.deleteFile({uri:nextMirrorUri});}catch(cleanupError){console.warn('Could not clean up replacement attachment copy',cleanupError);}}throw error;}if(current.mirrorUri&&current.mirrorUri!==nextMirrorUri&&NativeBackupDownloads?.deleteFile){try{await NativeBackupDownloads.deleteFile({uri:current.mirrorUri});}catch(error){console.warn('Old attachment mirror could not be removed after the new copy was saved',id,error);}}return true;}
async function updateMirrorMetadataIfUnchanged(snapshot,metadata){const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE),request=store.get(snapshot.id);let updated=false;request.onsuccess=()=>{const current=request.result;if(!current||current.mirrorUri||current.mirrorAttemptedAt)return;const same=current.createdAt===snapshot.createdAt&&current.name===snapshot.name&&current.size===snapshot.size&&current.transactionId===snapshot.transactionId&&current.blob?.size===snapshot.blob?.size&&current.blob?.type===snapshot.blob?.type;if(!same)return;store.put({...current,...metadata});updated=true;};tx.oncomplete=()=>{db.close();resolve(updated)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error||new Error('Attachment migration update aborted'))};});}
async function clearAll(){
 const db=await openDb();
 await new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,'readwrite');
  tx.objectStore(STORE).clear();
  tx.oncomplete=()=>{db.close();resolve(true)};
  tx.onerror=()=>{db.close();reject(tx.error)};
  tx.onabort=()=>{db.close();reject(tx.error||new Error('Could not clear attachment database'))};
 });
 return true;
}
let mirrorMigration=null;
async function mirrorExisting(){if(mirrorMigration)return mirrorMigration;mirrorMigration=(async()=>{const rows=await all();let copied=0,failed=0;for(const row of rows){if(row.mirrorUri||row.mirrorAttemptedAt)continue;try{const mirrorUri=await mirrorToDownloads(row);const updated=await updateMirrorMetadataIfUnchanged(row,{mirrorUri:mirrorUri||null,mirrorAttemptedAt:Date.now()});if(updated&&mirrorUri)copied++;else if(!updated||!mirrorUri)failed++;}catch(e){failed++;try{await updateMirrorMetadataIfUnchanged(row,{mirrorAttemptedAt:Date.now()});}catch(markError){console.warn('Could not mark file mirror attempt',row.id,markError);}console.warn('File mirror failed',row.id,e);}}return {copied,failed};})();try{return await mirrorMigration;}finally{mirrorMigration=null;}}
window.KhataFileStore={put,get,all,remove,exportAll,importAll,clearAll,mirrorExisting,mirrorToDownloads,updateTransactionAttachment};

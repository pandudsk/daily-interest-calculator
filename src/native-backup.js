import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Capacitor, registerPlugin } from '@capacitor/core';

const NativeBackupDownloads = registerPlugin('NativeBackupDownloads');
window.NativeBackupDownloads = NativeBackupDownloads;
async function shareBackup(json, filename) {
 if (!Capacitor.isNativePlatform()) throw new Error('Backup sharing is available only in the Android app.');
 const result = await Filesystem.writeFile({path:filename,data:json,directory:Directory.Cache,encoding:'utf8',recursive:true});
 try{await Share.share({title:'Daily Khata Book Backup',text:'Keep this backup file safe. It contains your customers and transactions.',url:result.uri,dialogTitle:'Share backup'});}
 catch(error){try{await Filesystem.deleteFile({path:filename,directory:Directory.Cache});}catch(cleanupError){console.warn('Could not remove rejected backup transfer file',cleanupError);}throw error;}
 // Keep the shared URI available: Share.share resolves when the chooser closes, not when the receiving app has read the file.
 return true;
}

async function listBackupFiles() {
 if(!Capacitor.isNativePlatform()||!NativeBackupDownloads?.listBackupFiles)return [];
 const result=await NativeBackupDownloads.listBackupFiles();
 return Array.isArray(result?.files)?result.files:[];
}
async function readBackupFile(filename, folder='Backup') {
 if(!Capacitor.isNativePlatform()||!NativeBackupDownloads?.readBackupFile)throw new Error('Backup archive is unavailable on this device.');
 const result=await NativeBackupDownloads.readBackupFile({filename,folder});
 return typeof result?.content==='string'?result.content:null;
}
window.NativeBackup={shareBackup,listBackupFiles,readBackupFile};
if(Capacitor.isNativePlatform() && NativeBackupDownloads?.ensureFolderStructure){
 NativeBackupDownloads.ensureFolderStructure().then(result=>console.info('Daily Khata Book folders ready:',result?.path)).catch(error=>console.warn('Could not prepare shared folders:',error));
}

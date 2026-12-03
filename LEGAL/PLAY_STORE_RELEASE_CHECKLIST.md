# Google Play Release Compliance Checklist

App: Daily Khata Book  
Developer: Sathishkumar Dintakurthi (individual developer)  
Project name: Dintakurthi's Finsol  
Support / privacy email supplied: pandudsk@gmail.com

This checklist records work required before a production Play Store submission. A checked item must be verified against the actual release build and Play Console; this document is not a certification.

## Ownership and identity
- [ ] Verify the Play Console account is registered as an individual and complete identity/contact verification.
- [ ] Confirm the legal developer name and public developer display name.
- [ ] Confirm rights to the app name, source code, logo, splash artwork, fonts, icons and screenshots.
- [ ] Keep dated source history and original design/assets as ownership evidence.

## Legal pages
- [ ] Confirm pandudsk@gmail.com is monitored and suitable as the public support/privacy contact.
- [ ] Publish the Privacy Policy at a stable public HTTPS URL.
- [ ] Publish Terms & Conditions at a stable public HTTPS URL.
- [ ] Link both pages from inside the app and the Play Store listing where applicable.
- [ ] Publish and test the external account-deletion request webpage on GitHub Pages; enter its live URL in Play Console.
- [x] Add an in-app account deletion path that deletes the Firebase account and attempts to clear app-local data, attachments, app-private backups and the app's Downloads folder.
- [ ] Ensure the deletion process explains what is deleted and any data retained for legitimate/legal reasons.

## Data and privacy declarations
- [ ] Verify the current Firebase Authentication providers and data processed by Google/Firebase.
- [ ] Verify whether any analytics, crash reporting, advertising, cloud database, or other SDK is included in the release APK.
- [ ] Complete the Play Console Data Safety form based on the actual release build and all SDK behaviour.
- [ ] Provide accurate disclosure for local customer records, attachments, authentication data, backups and user-initiated sharing.
- [ ] Verify data security, access control and backup/restore behaviour on real devices.
- [ ] Review applicable Indian privacy/data-protection obligations.

## Open-source and intellectual property
- [ ] Generate a complete direct and transitive npm dependency licence report from the actual lockfile/build.
- [ ] Generate a complete Android/Gradle dependency licence report from the actual release build.
- [ ] Include required licence texts and notices.
- [ ] Confirm original app icon, splash screen, illustrations and fonts are owned or properly licensed.

## App functionality and store review
- [ ] Test registration, email verification, Google sign-in, login, password reset and logout.
- [ ] Test account deletion on a real Android device: Firebase account, localStorage (including account-specific state keys), IndexedDB attachments, app-private files, Downloads copies, reminders and app-lock preferences.
- [ ] Test recent-login-required handling; verify local data is preserved if Firebase refuses deletion.
- [ ] Test external deletion requests end-to-end, including identity verification and Firebase Console deletion.
- [ ] Test local data persistence, backup export, restore and attachment handling.
- [ ] Verify app does not claim automatic Google Drive backup unless that feature is actually implemented.
- [ ] Test all interest calculations with independent sample cases; app is not certified accounting software.
- [ ] Complete Play Console App content, target audience, content rating, ads declaration and other applicable forms truthfully.
- [ ] Provide working reviewer access/instructions if app access is restricted by login.
- [ ] Verify target API, signing, privacy disclosures, screenshots, store listing and release track requirements at submission time.

## Known source-audit findings (3 December 2026)
- Ledger and profile state is stored locally in browser local storage; file attachments use IndexedDB and can be mirrored to Downloads.
- Firebase Authentication is used for Email/Password and Google sign-in.
- User-initiated backup sharing is available through Android's share sheet.
- The reviewed source explicitly disables scheduled automatic backup; no Google Drive cloud-sync implementation was found.
- - Privacy and Terms pages are drafted; the public Pages deployment and in-app links must be verified.
- In-app Firebase account deletion and local cleanup code have been added; device-level testing is still required.
- External deletion request page source has been added; GitHub Pages must be enabled and the live URL verified.
- The source README says calculation output is not certified accounting software.

**Release status: NOT READY for Play Store submission until GitHub Pages is enabled and verified, in-app/external deletion flows are tested end-to-end, public legal links are active, Data Safety disclosures are completed, and full npm/Gradle licence audits are finished.**

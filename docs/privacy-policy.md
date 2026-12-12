# Daily Khata Book — Privacy Policy

**Effective date:** 3 December 2026  
**App:** Daily Khata Book  
**Developer / data contact:** Sathishkumar Dintakurthi  
**Project name:** Dintakurthi's Techsol  
**Contact email:** pandudsk@gmail.com

## 1. Scope

Daily Khata Book is an independent, student-developed khata and interest-calculation application. This policy describes the data handling observed in the current Android source code. It must be reviewed again whenever app functionality, SDKs, or data flows change.

## 2. Information the app may handle

Depending on the features a user chooses to use, the app can store:

- Customer ledger details entered by the user, including customer name, parent name, mobile number, village/town and gender.
- Ledger entries and financial record details, including amounts, dates, transaction types, interest settings, balances and statements.
- Shop/profile details entered by the user, such as shop name, owner name, contact details, email, profile photo and document/reminder metadata.
- Files or attachments that the user adds to customer or shop records.
- App preferences and local settings, including app-lock and notification/reminder preferences.
- Account information handled by Firebase Authentication when the user registers or signs in, including email address and authentication identifiers. Google sign-in is also offered.

Do not enter information about another person unless you are authorised to keep that record and have provided any notice required by applicable law.

## 3. Where information is stored and processed

- Ledger and profile information is stored locally on the device using browser-based local storage and IndexedDB.
- The Android app can create backup copies in its private app storage and in the device's Downloads folder. Customer/shop attachments are also mirrored into the app-managed Downloads/Daily Khata Book folders so they can be accessed outside the app.
- A user can explicitly share an exported backup through Android's share sheet (for example, Quick Share or another app selected by the user). The destination app or service then handles the shared copy under its own terms and privacy policy.
- Firebase Authentication is used for account registration and sign-in. Authentication data is processed by Google/Firebase under Google's applicable terms and privacy documentation.
- The current source reviewed does not show a developer-operated server or a cloud database syncing customer ledgers. Do not assume that signing in automatically syncs customer records across devices.

## 4. Sharing

The developer does not intentionally sell customer ledger data. The app does not currently show an in-app advertising or analytics integration in the reviewed source. Information may be processed by Firebase/Google for authentication, and data may be shared by the user through Android's share feature to a destination the user selects.

## 5. Notifications

If enabled and permission is granted, the app can schedule local reminders for shop-document expiry dates. These reminders are scheduled on the device; the reviewed implementation uses Android local notifications.

## 6. Retention and deletion

Ledger records and attachments remain on the device until the user deletes them, clears app storage, or uninstalls the app. When an attachment is deleted in File Storage, the app also attempts to delete its app-managed Downloads copy. If that cleanup fails, or if the file was separately copied/exported, a separate copy may remain. Users can check Downloads / Daily Khata Book / Shop Documents, Credits, or Debits and manually remove any remaining copy. Exported backup files and copies shared to another app or service are separate and may remain after local records are deleted.

Automatic copies of attachments stored in the device's Downloads/Daily Khata Book folder are outside Android's app-private storage. They may remain after app data is cleared or the app is uninstalled, even if no cleanup error was reported. Check that folder and remove any remaining copies separately.

When a user confirms Delete Account in the app, the app permanently deletes the Firebase Authentication account and attempts to delete all app-associated data stored locally on that device, including customer and transaction records, shop profile data, attachments in IndexedDB, app-private backup files, scheduled reminders and files in the app's Downloads/Daily Khata Book folder. The user is warned before deletion. If Firebase requires recent authentication, the app asks the user to sign in again and does not start local deletion until Firebase account deletion succeeds. Copies previously exported or shared to third-party services (for example, a recipient's device, email or cloud storage) are outside the app's control and must be deleted separately by the user. An external request can be submitted using the account-deletion webpage or by emailing pandudsk@gmail.com; after ownership verification, the developer deletes the Firebase account and any account-associated data held by the developer. Customer ledger records are not uploaded to a developer-operated cloud database, so they cannot be remotely erased from a device by the developer. If the user cannot access the app, they should uninstall it and separately remove Downloads/Daily Khata Book and other exported copies. Firebase may require recent authentication for the in-app deletion action.

For a privacy or deletion request, contact: **pandudsk@gmail.com**.

## 7. Security

The app uses device-local storage and Firebase Authentication. Users should protect their device with a screen lock, keep backups secure, avoid sharing backup files with untrusted recipients, and use the app lock where available. No method of electronic storage or transmission can be guaranteed completely secure.

## 8. Children's privacy

Daily Khata Book is a record-keeping tool, not designed specifically for children. Do not knowingly use it to collect personal information from children in violation of applicable law.

## 9. Changes

This policy may be updated when app features, service providers, or legal requirements change. The effective date above will be updated when a revised policy is published.

## 10. Contact

Privacy contact: **Sathishkumar Dintakurthi**  
Email: **pandudsk@gmail.com**

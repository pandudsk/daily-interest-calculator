# Daily Khata Book — Privacy Policy

**Effective date:** 3 December 2026  
**App:** Daily Khata Book  
**Developer / data contact:** Sathishkumar Dintakurthi  
**Project name:** Dintakurthi's Finsol  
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
- The Android app can create backup copies in its private app storage and in the device's Downloads folder.
- A user can explicitly share an exported backup through Android's share sheet (for example, Quick Share or another app selected by the user). The destination app or service then handles the shared copy under its own terms and privacy policy.
- Firebase Authentication is used for account registration and sign-in. Authentication data is processed by Google/Firebase under Google's applicable terms and privacy documentation.
- The current source reviewed does not show a developer-operated server or a cloud database syncing customer ledgers. Do not assume that signing in automatically syncs customer records across devices.

## 4. Sharing

The developer does not intentionally sell customer ledger data. The app does not currently show an in-app advertising or analytics integration in the reviewed source. Information may be processed by Firebase/Google for authentication, and data may be shared by the user through Android's share feature to a destination the user selects.

## 5. Notifications

If enabled and permission is granted, the app can schedule local reminders for shop-document expiry dates. These reminders are scheduled on the device; the reviewed implementation uses Android local notifications.

## 6. Retention and deletion

Ledger records and local attachments remain on the device until the user deletes them, clears app storage, or uninstalls the app. Exported backups in Downloads or in another app/service are separate copies and may remain after local records are deleted.

Firebase sign-in accounts are separate from local ledger data. The current source includes an in-app Delete Account action that permanently deletes the Firebase Authentication account while preserving the local Khata records and local attachments on the device. Exported backup files are separate copies and are not deleted by this action. Firebase may require the user to sign in again before allowing this security-sensitive action. Before public release, the developer must also publish and test a working external web page where users can request account deletion.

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

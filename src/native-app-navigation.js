import { App } from '@capacitor/app';

// Capacitor's backButton listener consumes Android's system Back gesture/button.
// The app-level handler decides whether to close an overlay, navigate, or stay at Dashboard.
App.addListener('backButton', () => {
  window.dispatchEvent(new CustomEvent('daily-khata-back', { cancelable: true }));
});

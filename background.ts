// This script runs in the background and is responsible for handling the extension's action (toolbar icon) click.

// Using `self` to refer to the global scope of the service worker
self.addEventListener('install', () => {
  // Optional: Perform any setup during installation
});

// Check if chrome.action is available before adding a listener
// FIX: Cast `self` to `any` to access the `chrome` property, which is available in the
// extension's service worker environment but not in the default TypeScript global type.
if ((self as any).chrome && (self as any).chrome.action) {
  (self as any).chrome.action.onClicked.addListener((tab) => {
    // When the user clicks the extension icon, open the specified URL in a new tab.
    (self as any).chrome.tabs.create({ url: 'https://easelearn.ai/dashboard' });
  });
}

// Service Worker for LMA Smart Search Sidecar
// Handles extension lifecycle and error logging

chrome.runtime.onInstalled.addListener(() => {
  console.log('LMA Smart Search Sidecar installed successfully');
  console.log('Extension ID:', chrome.runtime.id);
});

// Global error handler
self.addEventListener('error', (event) => {
  console.error('Extension error:', event.error);
});

// Unhandled promise rejection handler
self.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// Handle side panel opening with compatibility check
chrome.action.onClicked.addListener(async (tab) => {
  try {
    // Check if sidePanel API is available
    if (chrome.sidePanel && chrome.sidePanel.open) {
      await chrome.sidePanel.open({ windowId: tab.windowId });
      console.log('Side panel opened successfully');
    } else {
      console.error('Side Panel API not available in this browser version');
      // Fallback: open as popup if sidePanel not supported
      chrome.windows.create({
        url: 'sidepanel.html',
        type: 'popup',
        width: 400,
        height: 600
      });
    }
  } catch (error) {
    console.error('Failed to open side panel:', error);
    // Fallback to popup
    chrome.windows.create({
      url: 'sidepanel.html',
      type: 'popup',
      width: 400,
      height: 600
    });
  }
});

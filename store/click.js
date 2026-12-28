// Runs on Reboot01 and in the popup. Once someone opens our GitHub page through a "Support us with a star" link, stop asking.
document.addEventListener('click', event => {
  if (event.isTrusted && event.target.closest('.r01e-star')) chrome.storage.local.set({ starred: true });
}, true);

// Tell the page (ui.js) and the popup, in tabs that are already open too.
const stopAsking = starred => { if (starred) document.documentElement.dataset.r01eStarred = 'yes'; };
chrome.storage.local.get('starred').then(({ starred }) => stopAsking(starred));
chrome.storage.onChanged.addListener(({ starred }) => stopAsking(starred?.newValue));

// Runs on Reboot01 and in the popup. Remembers a real click on a "Support us with a star" link,
// so star.js can add the star on the GitHub page that link opens. Clicks made by scripts don't count.
document.addEventListener('click', event => {
  if (event.isTrusted && event.target.closest('.r01e-star')) chrome.storage.local.set({ starClickedAt: Date.now() });
}, true);

// Once the star is there, tell the page (ui.js) and the popup to stop asking, in tabs that are already open too.
const stopAsking = starred => { if (starred) document.documentElement.dataset.r01eStarred = 'yes'; };
chrome.storage.local.get('starred').then(({ starred }) => stopAsking(starred));
chrome.storage.onChanged.addListener(({ starred }) => stopAsking(starred?.newValue));

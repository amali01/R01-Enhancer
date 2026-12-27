// Runs on Reboot01 and in the popup. Chrome never updates an add-on loaded from a folder, so this looks for a
// newer version once a day and says so. Firefox installs updates by itself (update_url in the manifest).
(async () => {
  if (chrome.runtime.getURL('').startsWith('moz-')) return;

  let { latest, checkedAt = 0, dismissed } = await chrome.storage.local.get(['latest', 'checkedAt', 'dismissed']);
  let justChecked = false;
  if (Date.now() - checkedAt > 24 * 60 * 60 * 1000) {
    const response = await fetch('https://raw.githubusercontent.com/amali01/R01-Enhancer/main/manifest.json').catch(() => null);
    if (response?.ok) {
      latest = (await response.json()).version;
      justChecked = true;
      await chrome.storage.local.set({ latest, checkedAt: Date.now() });
    }
  }
  if (!latest || latest.localeCompare(chrome.runtime.getManifest().version, 'en', { numeric: true }) <= 0) return;

  const popupLink = document.querySelector('.update');
  if (popupLink) {
    popupLink.textContent = `⬆️ Version ${latest} is available`;
    popupLink.hidden = false;
    return;
  }
  if (!justChecked || dismissed === latest) return;

  const toast = document.createElement('div');
  toast.className = 'r01e-toast';
  toast.style.background = '#2980b9';
  toast.textContent = `Reboot01 Enhancer ${latest} is available`;
  const link = document.createElement('a');
  link.href = 'https://github.com/amali01/R01-Enhancer/releases/latest';
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Get the update';
  const close = document.createElement('button');
  close.textContent = '×';
  close.ariaLabel = 'Close';
  close.addEventListener('click', () => { toast.remove(); chrome.storage.local.set({ dismissed: latest }); });
  toast.append(link, close);
  document.body.append(toast);
  setTimeout(() => toast.remove(), 15000);
})();

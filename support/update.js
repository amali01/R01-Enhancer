// Runs on Reboot01 and in the popup. Chrome never updates an add-on loaded from a folder, so this looks for a
// newer version once a day and walks people through it. Firefox installs updates by itself (update_url in the manifest).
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
  document.getElementById('r01e-update-btn')?.remove(); // left over in an open tab after an update
  document.querySelector('.r01e-steps')?.remove();
  if (!latest || latest.localeCompare(chrome.runtime.getManifest().version, 'en', { numeric: true }) <= 0) return;

  const popupUpdate = document.querySelector('.update');
  if (popupUpdate) {
    popupUpdate.querySelector('a').textContent = `⬆️ Download version ${latest}`;
    // Loads the new files from the folder, like the reload icon in chrome://extensions
    popupUpdate.querySelector('button').addEventListener('click', () => chrome.runtime.reload());
    popupUpdate.hidden = false;
    return;
  }

  const element = (tag, properties, ...children) => {
    const el = Object.assign(document.createElement(tag), properties);
    el.append(...children);
    return el;
  };

  const toggleSteps = () => {
    const open = document.querySelector('.r01e-steps');
    if (open) return open.remove();
    const steps = element('div', { className: 'r01e-steps' },
      element('strong', {}, `Update to version ${latest}`),
      element('ol', {},
        element('li', {}, element('a', { href: 'https://github.com/amali01/R01-Enhancer/releases/latest/download/R01E_chrome.zip' }, 'Download the new version')),
        element('li', {}, 'Extract it over the folder you installed the extension from, replacing the old files'),
        element('li', {}, 'Click the extension\'s icon in the browser toolbar and press "Finish update"'),
        element('li', {}, 'Refresh this page')),
      element('button', { onclick: () => steps.remove() }, 'Close'));
    document.body.append(steps);
  };

  const label = `Update available: version ${latest}`;
  document.body.append(element('button', { id: 'r01e-update-btn', className: 'r01e-btn', title: label, ariaLabel: label, onclick: toggleSteps }, '⬆️'));

  if (!justChecked || dismissed === latest) return;
  const toast = element('div', { className: 'r01e-toast' }, `Reboot01 Enhancer ${latest} is available`,
    element('button', { className: 'r01e-link', onclick: () => { toast.remove(); toggleSteps(); } }, 'Show me how'),
    element('button', { ariaLabel: 'Close', onclick: () => { toast.remove(); chrome.storage.local.set({ dismissed: latest }); } }, '×'));
  toast.style.background = '#2980b9';
  document.body.append(toast);
  setTimeout(() => toast.remove(), 15000);
})();

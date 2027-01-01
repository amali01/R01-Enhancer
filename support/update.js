// Runs on Reboot01 and in the popup. Chrome never updates a copy loaded from a folder, so this moves people to the
// Chrome Web Store version, which it does update (store/build.sh leaves this file out of that one).
// Firefox installs updates by itself (update_url in the manifest).
(() => {
  if (chrome.runtime.getURL('').startsWith('moz-')) return;

  const popupMove = document.querySelector('.update');
  if (popupMove) {
    popupMove.querySelector('button').addEventListener('click', () =>
      chrome.management.uninstallSelf({ showConfirmDialog: true }).catch(() => {})); // rejects when they press Cancel
    popupMove.hidden = false;
    return;
  }

  document.getElementById('r01e-update-btn')?.remove(); // left over in an open tab after an update
  document.querySelector('.r01e-steps')?.remove();

  const element = (tag, properties, ...children) => {
    const el = Object.assign(document.createElement(tag), properties);
    el.append(...children);
    return el;
  };

  const toggleSteps = () => {
    const open = document.querySelector('.r01e-steps');
    if (open) return open.remove();
    const steps = element('div', { className: 'r01e-steps' },
      element('strong', {}, 'Get automatic updates'),
      element('ol', {},
        element('li', {}, element('a', { href: 'https://chromewebstore.google.com/detail/kbdeeenjhifbekjndmdldgilnbjombmk', target: '_blank', rel: 'noopener' }, 'Add the extension from the Chrome Web Store')),
        element('li', {}, 'Click this old copy\'s icon in the browser toolbar and press "Remove this copy". If you see two icons, it is the one with that button'),
        element('li', {}, 'Refresh this page')),
      element('button', { onclick: () => steps.remove() }, 'Close'));
    document.body.append(steps);
  };

  const label = 'Get automatic updates from the Chrome Web Store';
  document.body.append(element('button', { id: 'r01e-update-btn', className: 'r01e-btn', title: label, ariaLabel: label, onclick: toggleSteps }, '⬆️'));
})();

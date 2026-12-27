// Runs on Reboot01. A round star button for new users. It goes away for good once they click it or the star is there;
// only removing and reinstalling the extension brings it back. click.js and star.js do the actual starring.
(async () => {
  const { starred, starButtonClicked } = await chrome.storage.local.get(['starred', 'starButtonClicked']);
  document.getElementById('r01e-star-btn')?.remove(); // left over in an open tab after an update
  if (starred || starButtonClicked) return;

  const button = document.createElement('a');
  button.id = 'r01e-star-btn';
  button.className = 'r01e-btn r01e-star';
  button.href = 'https://github.com/amali01/R01-Enhancer';
  button.target = '_blank';
  button.rel = 'noopener';
  button.title = button.ariaLabel = 'Support us with a star (stars our GitHub project from your account)';
  button.textContent = '⭐';
  button.addEventListener('click', event => { if (event.isTrusted) chrome.storage.local.set({ starButtonClicked: true }); });
  chrome.storage.onChanged.addListener(({ starred, starButtonClicked }) => {
    if (starred?.newValue || starButtonClicked?.newValue) button.remove();
  });
  document.body.append(button);
})();

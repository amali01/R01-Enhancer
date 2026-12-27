// Runs on this project's GitHub page only. Presses GitHub's Star button if the person has just asked for it (see click.js).
(async () => {
  const { starClickedAt } = await chrome.storage.local.get('starClickedAt');
  if (!(Date.now() - starClickedAt < 5 * 60 * 1000)) return;
  if (document.querySelector('a[data-testid="star-button"]')) return; // signed out: still counts if they sign in and come back
  await chrome.storage.local.remove('starClickedAt');

  // The label starts with "Star " only while there is no star, so this can never remove one.
  // GitHub's button ignores clicks until its page has finished loading, hence the repeats.
  let clicked = false;
  for (let i = 0; i < 20; i++) {
    const button = document.querySelector('button[data-testid="star-button"][aria-label^="Star "]');
    if (button) button.click();
    else if (clicked) return;
    clicked ||= !!button;
    await new Promise(resolve => setTimeout(resolve, 500));
  }
})();

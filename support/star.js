// Runs on this project's GitHub page only. Presses GitHub's Star button if the person has just asked for it (see click.js).
(async () => {
  const { starClickedAt } = await chrome.storage.local.get('starClickedAt');
  if (!(Date.now() - starClickedAt < 5 * 60 * 1000)) return;
  if (document.querySelector('a[data-testid="star-button"]')) return; // signed out: still counts if they sign in and come back
  await chrome.storage.local.remove('starClickedAt');

  // The label is "Star ..." without a star and "Unstar ..." with one, so this can never remove a star.
  // GitHub's button ignores clicks until its page has finished loading, hence the repeats.
  let seenStarred = 0;
  for (let i = 0; i < 20; i++) {
    const button = document.querySelector('button[data-testid="star-button"]');
    if (button?.ariaLabel.startsWith('Star ')) {
      if (seenStarred) return; // GitHub could not save it, or the person took it back
      button.click();
    } else if (button?.ariaLabel.startsWith('Unstar ') && ++seenStarred === 3) {
      await chrome.storage.local.set({ starred: true }); // click.js then stops the asking
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
})();

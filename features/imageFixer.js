(function () {
  const mediaUrl = "https://learn.reboot01.com/git/root/public/media/branch/master/subjects";
  const fallback = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" fill="#555" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">Image not found</text></svg>');

  const maxParallel = 32; // for the whole page, to stay polite to the site
  let running = 0;
  const waiting = [];

  // Returns the HTTP status, or 0 when the request failed
  async function headStatus(url) {
    if (running < maxParallel) running++;
    else await new Promise(resolve => waiting.push(resolve)); // takes over a finished request's slot
    try {
      return (await fetch(url, { method: 'HEAD' })).status;
    } catch {
      return 0;
    } finally {
      if (waiting.length) waiting.shift()();
      else running--;
    }
  }

  async function urlExists(url) {
    const status = await headStatus(url);
    return status >= 200 && status < 300;
  }

  const categoryLookups = new Map();

  // Category folders that can hold the project, looked up once per project so images don't search the rest.
  // Empty when no folder is confirmed; otherwise only a clear 404 rules a folder out.
  function categoriesOf(project) {
    if (!categoryLookups.has(project)) {
      categoryLookups.set(project, Promise.all(r01e.categories.map(p => headStatus(`${r01e.subjectsUrl}/${p}/${project}/`)))
        .then(statuses => statuses.some(status => status >= 200 && status < 300) ? r01e.categories.filter((p, i) => statuses[i] !== 404) : []));
    }
    return categoryLookups.get(project);
  }

  // Returns the image's working address, or undefined
  async function findImage(src) {
    const [url, query] = src.split('?');
    const project = r01e.projectName();
    const media = url.match(/\/media\/(?:([^/]+)\/)?([^/]+)$/); // /media/folder/file or /media/file
    const filename = media ? media[2] : url.split('/').pop();
    if (!project || !media && (!filename.includes('.') || filename.length >= 50)) return;

    const paths = [filename, `pictures/${filename}`, `resources/${filename}`];
    if (media?.[1]) paths.push(`${media[1]}/${filename}`);

    // Asks for all of the folders' candidates at once
    const startChecks = folders => [...new Set(folders.flatMap(f => paths.map(p => `${mediaUrl}/${f}${project}/${p}${query ? '?' + query : ''}`)))]
      .map(candidate => ({ candidate, exists: urlExists(candidate) }));
    const inFolders = list => startChecks(list.map(c => c + '/'));

    // The checks overlap but their answers are read in folder order, so the first match still wins
    const mainChecks = startChecks(['']);
    const known = categoriesOf(project);
    const knownChecks = known.then(inFolders);
    const searchAll = async () => (await known).length ? [] : inFolders(r01e.categories); // no folder confirmed

    for (const getChecks of [() => mainChecks, () => knownChecks, searchAll]) {
      for (const { candidate, exists } of await getChecks()) {
        if (await exists) return candidate;
      }
    }
  }

  async function fixImage(img) {
    if (img.dataset.fixing || img.dataset.fixed) return;
    img.dataset.fixing = "true";
    const originalSrc = img.src;
    const found = await findImage(originalSrc);
    delete img.dataset.fixing;
    if (img.src !== originalSrc) return fixIfBroken(img); // the site replaced it meanwhile

    img.onerror = null;
    img.src = found ?? fallback;
    img.dataset.fixed = found ? "true" : "fallback";
  }

  function fixIfBroken(img) {
    if (img.complete && !img.naturalWidth && img.src && !/^(data|blob):/.test(img.src)) fixImage(img);
  }

  function attachFixer(img) {
    if (img.dataset.autoFixAttached) return;
    img.dataset.autoFixAttached = "true";
    img.onerror = () => fixImage(img);
    fixIfBroken(img);
  }

  const observer = new MutationObserver(mutations => {
    for (const node of mutations.flatMap(m => [...m.addedNodes])) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      if (node.tagName === 'IMG') attachFixer(node);
      else node.querySelectorAll('img').forEach(attachFixer);
    }
  });

  let active = false;
  const button = r01e.addButton({
    id: 'reboot-enhancer-image-btn',
    icon: '🖼️',
    title: 'Fix Broken Images',
    bottom: '80px',
    color: '#e67e22',
    onClick() {
      active = !active;
      button.style.background = active ? '#2ecc71' : '#e67e22';
      if (!active) return observer.disconnect();
      observer.observe(document.body, { childList: true, subtree: true });
      document.querySelectorAll('img').forEach(attachFixer);
    },
  });
  button.addEventListener('mouseenter', () => {
    const project = r01e.projectName();
    if (project) categoriesOf(project); // start looking while the pointer is on its way to the click
  });
})();

(function () {
  // Asks for all paths at once but reads the answers in order, so the first match still wins
  async function tryAuditPaths(project) {
    const checks = [`${project}/audit`, ...r01e.categories.map(category => `${category}/${project}/`)]
      .map(path => `${r01e.subjectsUrl}/${path}`)
      .map(url => ({ url, exists: fetch(url, { method: 'HEAD' }).then(response => response.ok, () => false) }));
    for (const { url, exists } of checks) {
      if (await exists) return url;
    }
  }

  const lookups = new Map();

  // Shares one lookup per project between hover and click; a failed one is forgotten so the next click retries
  function findAuditPage(project) {
    if (!lookups.has(project)) {
      lookups.set(project, tryAuditPaths(project).then(url => {
        if (!url) lookups.delete(project);
        return url;
      }));
    }
    return lookups.get(project);
  }

  const button = r01e.addButton({
    id: 'auditButton',
    icon: '🔍',
    title: 'Open Audit Page',
    bottom: '200px',
    color: '#2c3e50',
    async onClick() {
      const project = r01e.projectName();
      if (!project) {
        r01e.toast('Could not determine the project name from the URL.', '#e74c3c');
        return;
      }
      const url = await findAuditPage(project);
      if (url) window.open(url, '_blank');
      else r01e.toast(`No audit page found for project "${project}"`, '#e74c3c');
    },
  });
  // Start looking while the pointer is on its way to the click
  button.addEventListener('mouseenter', () => {
    const project = r01e.projectName();
    if (project) findAuditPage(project);
  });
})();

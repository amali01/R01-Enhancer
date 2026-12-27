
(function () {
  'use strict';

  const baseAuditPath = 'https://learn.reboot01.com/git/root/public/src/branch/master/subjects';
  const fallbackPaths = [
    '', // default
    'mobile-dev',
    'ai',
    'cybersecurity',
    'blockchain',
    'devops',
    'gaming',
    'java/projects',
  ];

  function showError(message) {
    const msgBox = document.createElement('div');
    msgBox.textContent = message;
    msgBox.style.position = 'fixed';
    msgBox.style.top = '50%';
    msgBox.style.left = '50%';
    msgBox.style.transform = 'translate(-50%, -50%)';
    msgBox.style.background = 'red';
    msgBox.style.color = 'white';
    msgBox.style.padding = '15px 20px';
    msgBox.style.borderRadius = '10px';
    msgBox.style.fontSize = '16px';
    msgBox.style.zIndex = '10000';
    document.body.appendChild(msgBox);
    setTimeout(() => msgBox.remove(), 3000);
  }

  async function auditPathExists(fullPath) {
    try {
      const response = await fetch(fullPath, { method: 'HEAD' });
      return response.ok;
    } catch (err) {
      console.warn(`Failed to check ${fullPath}`);
      return false;
    }
  }

  // Asks for all paths at once but reads the answers in order, so the first match still wins
  async function tryAuditPaths(projectName) {
    const checks = fallbackPaths
      .map(path => path ? `${baseAuditPath}/${path}/${projectName}/` : `${baseAuditPath}/${projectName}/audit`)
      .map(fullPath => ({ fullPath, exists: auditPathExists(fullPath) }));
    for (const { fullPath, exists } of checks) {
      if (await exists) return fullPath;
    }
    return null;
  }

  const lookups = new Map();

  // Shares one lookup per project between hover and click; a failed one is forgotten so the next click retries
  function findAuditPage(projectName) {
    if (!lookups.has(projectName)) {
      lookups.set(projectName, tryAuditPaths(projectName).then(url => {
        if (!url) lookups.delete(projectName);
        return url;
      }));
    }
    return lookups.get(projectName);
  }

  function getProjectName() {
    return window.location.pathname.split('/').filter(Boolean).pop();
  }

  async function openAuditPage() {
    const projectName = getProjectName();

    if (!projectName) {
      showError('Could not determine the project name from the URL.');
      return;
    }

    const workingUrl = await findAuditPage(projectName);
    if (workingUrl) {
      window.open(workingUrl, '_blank');
    } else {
      showError(`No audit page found for project "${projectName}"`);
    }
  }

  function createAuditButton() {
    const button = document.createElement("button");
    button.id = "auditButton";
    button.textContent = "🔍";
    button.title = "Open Audit Page";
    button.style.position = "fixed";
    button.style.bottom = "200px";
    button.style.left = "20px";
    button.style.width = "50px";
    button.style.height = "50px";
    button.style.zIndex = "9999";
    button.style.backgroundColor = "#2c3e50";
    button.style.color = "white";
    button.style.border = "none";
    button.style.borderRadius = "50%";
    button.style.cursor = "pointer";
    button.style.display = "flex";
    button.style.alignItems = "center";
    button.style.justifyContent = "center";
    button.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
    button.style.fontSize = "20px";
    button.style.padding = "0";

    // Start looking while the pointer is on its way to the click
    button.addEventListener("mouseenter", () => {
      const projectName = getProjectName();
      if (projectName) findAuditPage(projectName);
    });
    button.addEventListener("click", openAuditPage);
    document.body.appendChild(button);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      createAuditButton();
    });
  } else {
    createAuditButton();
  }
})();

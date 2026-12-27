// Shared by all features, so it is loaded first. Everything runs in the page's MAIN world:
// two features need the site's db object, and Chrome loads a shared file into only one world.
var r01e = { // var: Firefox re-runs this file in open tabs after an update, where const would throw
  subjectsUrl: 'https://learn.reboot01.com/git/root/public/src/branch/master/subjects',
  categories: ['mobile-dev', 'ai', 'cybersecurity', 'blockchain', 'devops', 'gaming', 'java/projects'],

  projectName() {
    return location.pathname.split('/').filter(Boolean).pop();
  },

  addButton({ id, icon, title, bottom, color, onClick }) {
    document.getElementById(id)?.remove(); // left over in an open tab after an update
    const button = document.createElement('button');
    button.id = id;
    button.className = 'r01e-btn';
    button.textContent = icon;
    button.title = title;
    button.style.bottom = bottom;
    button.style.background = color;
    button.addEventListener('click', onClick);
    document.body.appendChild(button);
    return button;
  },

  toast(message, color, ms = 4000) {
    document.querySelector('.r01e-toast')?.remove();
    const toast = document.createElement('div');
    toast.className = 'r01e-toast';
    toast.textContent = message;
    toast.style.background = color;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), ms);
    return toast;
  },

  // Message for a job done. The 1st, 11th, 21st... time for each feature, it also asks for a star,
  // until there is one (see support/).
  success(feature, message) {
    const key = `r01e-${feature}-count`;
    const count = (Number(localStorage[key]) || 0) + 1;
    localStorage[key] = count;
    const ask = count % 10 === 1 && !document.documentElement.dataset.r01eStarred;
    const toast = r01e.toast(message, '#2ecc71', ask ? 15000 : undefined);
    if (!ask) return;

    const link = document.createElement('a');
    link.className = 'r01e-star';
    link.href = 'https://github.com/amali01/R01-Enhancer';
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = 'Stars our GitHub project from your account';
    link.textContent = '⭐ Support us with a star';
    const close = document.createElement('button');
    close.textContent = '×';
    close.ariaLabel = 'Close';
    close.addEventListener('click', () => toast.remove());
    toast.append(link, close);
  },
};

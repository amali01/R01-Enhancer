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

  toast(message, color) {
    document.querySelector('.r01e-toast')?.remove();
    const toast = document.createElement('div');
    toast.className = 'r01e-toast';
    toast.textContent = message;
    toast.style.background = color;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  },
};

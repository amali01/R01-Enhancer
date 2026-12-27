{
  const button = r01e.addButton({
    id: 'reboot-enhancer-audit-link-btn',
    icon: '🔧',
    title: 'Fix Audit Link',
    bottom: '140px',
    color: '#2980b9',
    onClick() {
      const project = document.querySelector('h1')?.textContent.match(/^[\w-]+/)?.[0];
      try {
        db.campus.value.children['bh-module'].children[project].attrs.validations[0].form =
          `/api/content/root/01-edu_module/content/${project}/audit/README.md`;
        button.textContent = '✅';
      } catch (err) {
        console.error('Fix Audit Link:', err);
        button.textContent = '❌';
      }
      setTimeout(() => { button.textContent = '🔧'; }, 3000);
    },
  });
}

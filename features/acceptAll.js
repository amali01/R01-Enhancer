r01e.addButton({
  id: 'reboot-enhancer-accept-all-btn',
  icon: '✅',
  title: 'Accept All Audits and Submit',
  bottom: '260px',
  color: '#4CAF50',
  onClick() {
    const radios = document.querySelectorAll('input[type="radio"][data-test="YES"]');
    if (!radios.length) {
      r01e.toast('No YES radio buttons found!', '#e74c3c');
      return;
    }
    radios.forEach(radio => radio.click());

    const submit = [...document.querySelectorAll('button')].findLast(b => b.textContent.trim() === 'Submit Audit');
    if (!submit) {
      r01e.toast(`Clicked ${radios.length} YES buttons. No Submit Audit button found, so nothing was submitted.`, '#2ecc71');
      return;
    }
    setTimeout(() => submit.click(), 100); // let the site register the answers first
    r01e.success('accept-all', `Clicked ${radios.length} YES buttons and submitted!`);
  },
});

(() => {
  const script = document.currentScript;
  const previous = script.dataset.version === 'previous';
  const label = document.createElement('label');
  label.className = 'demo-version-switch';
  label.hidden = script.hasAttribute('data-hide-switch');
  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.checked = previous;
  toggle.addEventListener('change', () => {
    const target = new URL(script.dataset.otherVersion, location.href);
    target.hash = location.hash;
    location.assign(target);
  });
  label.append(toggle, 'Предыдущая версия');
  document.querySelector('.df-panel').append(label);
})();

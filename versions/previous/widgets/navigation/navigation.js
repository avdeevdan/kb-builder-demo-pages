const navigationDefaults = Object.freeze({
  width:360, height:'', show:true, base:'', fill:'#ffffff', shadow:false, border:false, radius:0
});

function configureNavigation(nav, options = navigationDefaults) {
  nav.querySelectorAll('[data-base]').forEach(row => {
    row.hidden = !options.show || !!options.base && options.base !== row.dataset.base;
  });
  nav.style.setProperty('--nav-width', options.width + 'px');
  Object.assign(nav.style, {
    height: options.height ? options.height + 'px' : 'auto',
    backgroundColor: options.fill,
    boxShadow: options.shadow ? '0 4px 18px #0002' : '',
    border: options.border ? '1px solid #ccd1dd' : '',
    borderRadius: options.radius + 'px'
  });
}

function mountNavigation(nav, { bases, groups, currentKey }) {
  for (const [index, item] of [...bases, ...groups].entries()) {
    const key = `item-${index}`;
    const row = document.createElement('div');
    row.className = 'kb-row';
    if (item.folder) row.classList.add('is-folder');
    const icon = item.blue ? `<svg viewBox="0 0 100 100" fill="none" stroke="#333" stroke-width="4.5" aria-hidden="true">
      <path d="${item.dark}"/><path d="${item.blue}" stroke="#078ef1" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>` : '';
    row.innerHTML = `<div class="entry"><button>${icon}</button></div><div hidden></div>`;
    const entry = row.firstElementChild;
    entry.firstChild.dataset.key = key;
    entry.firstChild.append(item.title);
    if (item.blue) row.dataset.base = item.title;
    if (item.children?.length) {
      entry.insertAdjacentHTML('afterbegin','<button class="kb-expand" aria-expanded="false" aria-label="Развернуть раздел"></button>');
      item.children.forEach((name, i) => {
        const child = document.createElement('button');
        child.dataset.key = key + '-' + i;
        child.className = 'entry';
        child.textContent = (i ? '•  ' : '›  ') + name;
        row.lastElementChild.append(child);
      });
    }
    nav.append(row);
  }
  configureNavigation(nav);
  function expand(toggle, open) {
    toggle.parentElement.nextElementSibling.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    toggle.ariaLabel = open ? 'Свернуть раздел' : 'Развернуть раздел';
  }
  function select(key) {
    const entry = nav.querySelector(`[data-key="${key}"]`)?.closest('.entry');
    if (!entry) return;
    const toggle = entry.closest('.kb-row').querySelector('.kb-expand');
    if (toggle) expand(toggle, true);
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    entry.setAttribute('aria-current','true');
  }
  if (currentKey) select(currentKey);
  document.addEventListener('click', event => {
    if (!currentKey && nav.isConnected && !event.composedPath().includes(nav)) {
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    }
  }, true);
  nav.onclick = event => {
    if (!nav.closest('.is-read')) return;
    const toggle = event.target.closest('.kb-expand');
    if (toggle) return expand(toggle, toggle.ariaExpanded !== 'true');
    const button = event.target.closest('[data-key]');
    if (button) select(button.dataset.key);
  };
  return { select };
}

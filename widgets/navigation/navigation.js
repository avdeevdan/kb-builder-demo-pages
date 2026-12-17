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

function renderNavigationRows(nav, { bases, groups, navigationRows }) {
  const items = [...bases, ...groups];
  const rows = navigationRows || items.map((item, index) => ({ index, title: item.title }));
  for (const [position, display] of rows.entries()) {
    const item = items[display.index] || {};
    const key = display.index == null ? `nav-${position}` : `item-${display.index}`;
    const row = document.createElement('div');
    row.className = 'kb-row';
    if (item.folder) row.classList.add('is-folder');
    const icon = item.blue && !navigationRows ? `<svg viewBox="0 0 100 100" fill="none" stroke="#333" stroke-width="4.5" aria-hidden="true">
      <path d="${item.dark}"/><path d="${item.blue}" stroke="#078ef1" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>` : '';
    row.innerHTML = `<div class="entry"><button>${icon}</button></div><div hidden></div>`;
    const entry = row.firstElementChild;
    entry.firstChild.dataset.key = key;
    entry.firstChild.append(display.title);
    if (display.code) {
      const code = document.createElement('span');
      code.className = 'nav-code';
      code.textContent = ' ' + display.code;
      entry.firstChild.append(code);
    }
    if (item.blue) row.dataset.base = item.title;
    if (display.folder && !item.children?.length) {
      entry.insertAdjacentHTML('afterbegin','<span class="kb-expand nav-folder" aria-hidden="true"></span>');
    }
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
}

function mountNavigation(nav, catalog) {
  let currentKey;
  function showCatalog(data) {
    nav.replaceChildren();
    renderNavigationRows(nav, data);
    currentKey = data.currentKey;
    if (currentKey) select(currentKey);
  }
  function showResults(fromBase) {
    nav.replaceChildren();
    currentKey = null;
    renderSearchNavigation(nav, fromBase);
  }
  showCatalog(catalog);
  configureNavigation(nav);
  function expand(toggle, open) {
    toggle.parentElement.nextElementSibling.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    toggle.ariaLabel = open ? 'Свернуть раздел' : 'Развернуть раздел';
  }
  function select(key) {
    const entry = nav.querySelector(`[data-key="${key}"]`)?.closest('.entry');
    if (!entry) return;
    const toggle = entry.closest('.kb-row').querySelector('button.kb-expand');
    if (toggle) expand(toggle, true);
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    entry.setAttribute('aria-current','true');
  }
  document.addEventListener('click', event => {
    if (!currentKey && nav.isConnected && !event.composedPath().includes(nav)) {
      nav.querySelector('.kb-row [aria-current]')?.removeAttribute('aria-current');
    }
  }, true);
  nav.onclick = event => {
    if (!nav.closest('.is-read')) return;
    const toggle = event.target.closest('button.kb-expand');
    if (toggle) return expand(toggle, toggle.ariaExpanded !== 'true');
    const button = event.target.closest('[data-key]');
    if (button) select(button.dataset.key);
  };
  return { select, showCatalog, showResults };
}

function renderSearchNavigation(nav, fromBase) {
  const sections = [
    ['Бухгалтерия', 8],
    ...(fromBase ? [] : [['Документооборот', 5]]),
    ['С чего начать', 2, !fromBase],
    ['Управление бизнес-процессами', 5],
    ['Все о компаниях', 1],
    ['Торги и закупки', 4]
  ];
  nav.querySelector(':scope > .search-tree')?.remove();
  nav.prepend(createSearchTree(sections, fromBase ? 8 : 24, fromBase));
}

function createSearchTree(sections, totalCount, fromBase = false) {
  const tree = document.createElement('div');
  tree.className = fromBase ? 'search-tree' : 'search-tree search-tree--catalog';
  function row(title, count, folder = false, tag = 'div') {
    const entry = document.createElement(tag);
    entry.className = 'entry';
    if (folder) entry.innerHTML = '<span class="kb-expand" aria-hidden="true"></span>';
    const label = document.createElement('span');
    label.className = 'search-tree__label';
    label.textContent = title;
    const total = document.createElement('span');
    total.className = 'nav-code';
    total.textContent = count;
    entry.append(label, total);
    return entry;
  }
  const all = row('Все результаты', totalCount);
  all.setAttribute('aria-current', 'true');
  tree.append(all);
  let list = tree;
  if (fromBase) {
    const report = row('Отчетность', 8);
    report.querySelector('.search-tree__label').insertAdjacentHTML('beforeend', ' <span class="nav-code">report</span>');
    list = document.createElement('details');
    list.open = true;
    list.append(row('В других разделах', 25, true, 'summary'));
    tree.append(report, list);
  }
  for (const [title, count, folder = true] of sections) list.append(row(title, count, folder));
  return tree;
}

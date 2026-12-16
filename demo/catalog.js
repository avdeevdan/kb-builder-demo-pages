const accountingBase = {
  ...accountingCatalog,
  currentKey: 'item-0',
  bases: [{title: 'Бухгалтерия'}],
  groups: [],
  navigationRows: [
    {index: 0, title: 'Бухгалтерия'},
    {title: 'О системе'},
    ...['План внедрения', 'Справочники', 'Начальные остатки', 'Календарь бухгалтера',
      'Управление финансовыми операциями', 'Работа с документами', 'Складской учет',
      'Расчеты с контрагентами'].map(title => ({title, folder: true})),
    {title: 'Связь оплат в документах'},
    ...['Учет имущества', 'Кадровый учет', 'Учет зарплаты', 'Аналитические и бухгалтерские отчеты',
      'Закрытие месяца', 'Проверка учета', 'Налоги', 'Отчетность', 'Инструкции для сотрудников',
      'Готовые решения', 'Управленческий учет'].map(title => ({title, folder: true}))
  ]
};

(() => {
  const canvas = document.getElementById('page');
  let activeSection = canvas.querySelector('.kb-section');
  const template = activeSection.cloneNode(true);
  const pages = new Map();
  function showPage(page) {
    const homeNav = activeSection.querySelector('.kb-home .kb-navigation');
    if (homeNav?.offsetHeight) {
      canvas.style.setProperty('--home-nav-height', homeNav.offsetHeight + 'px');
    }
    let section = pages.get(page.id);
    if (!section) {
      section = template.cloneNode(true);
      pages.set(page.id, section);
      activeSection.replaceWith(section);
      mountCatalog(section.querySelector('.kb'), page);
    } else {
      activeSection.replaceWith(section);
    }
    activeSection = section;
    canvas.scrollTop = 0;
    canvas.dataset.page = page.id;
    if (page.layoutMode === 'Поиск') {
      const origin = sitePages.find(item => item.id === Number(canvas.dataset.searchOrigin));
      renderSearchNavigation(section.querySelector('nav'), origin?.layoutMode === 'База знаний');
    } else {
      delete canvas.dataset.searchOrigin;
    }
  }
  canvas.addEventListener('site-page', event => showPage(event.detail));
  showPage(sitePages.find(page => page.home));
})();

function mountCatalog(root, page) {
  const base = page.base || page.previewBase;
  const catalog = base === 'bu' ? accountingBase : base === 'report' ? reportCatalog : knowledgeCatalog;
  if (base) root.dataset.base = base;
  const nav = root.querySelector('nav');
  const isResults = page.layoutMode === 'Поиск';
  const navigation = isResults ? null : mountNavigation(nav, page.home ? {...catalog, currentKey: 'nav-0'} : catalog);
  if (isResults) configureNavigation(nav);
  if (base === 'bu') {
    for (const button of nav.querySelectorAll('button')) button.disabled = true;
    nav.onclick = null;
  }
  root.style.setProperty('--navigation-width', navigationDefaults.width + 'px');
  const searchHost = root.querySelector('.kb-search');
  const articleHost = root.querySelector('.kb-article');
  const articleCatalog = isResults ? {...catalog, results: reportResults} : catalog;
  const article = page.home ? null : mountArticle(articleHost, articleCatalog);
  const openPage = id => root.dispatchEvent(new CustomEvent('open-site-page', {detail:id, bubbles:true}));
  const demoQuery = 'Отчетность';
  const search = mountSearch(searchHost, undefined, submitSearch);
  const input = searchHost.querySelector('input');
  if (isResults) {
    searchHost.parentElement.classList.add('search-preview');
    searchHost.searchPreview = mountSearchPreview(searchHost);
    searchHost.querySelector('.search-clear').addEventListener('click', () => {
      const canvas = root.closest('#page');
      openPage(Number(canvas.dataset.searchOrigin) || 1);
    });
  }
  function showQuery(field) {
    field.querySelector('input').value = demoQuery;
    field.searchPreview.submit();
  }
  let clicked = false;
  input.addEventListener('blur', () => { clicked = false; });
  input.addEventListener('click', () => {
    if (clicked) submitSearch();
    else clicked = true;
  });
  function submitSearch() {
    if (!root.closest('.is-read')) return;
    input.blur();
    const canvas = document.getElementById('page');
    if (!isResults) {
      canvas.dataset.searchOrigin = page.id;
      search.clear();
      openPage(3);
    }
    showQuery(canvas.querySelector('.kb-search'));
    canvas.scrollTop = 0;
  }
  if (isResults) article.filter(demoQuery);
  let promoStack;
  if (page.home) {
    root.classList.add('kb-home');
    promoStack = createHomePromoStack(() => select(root));
    articleHost.parentElement.replaceWith(promoStack);
    const openAccounting = () => {
      if (root.closest('.is-read')) openPage(2);
    };
    mountHomePromo(promoStack.querySelector('.home-promo'), openAccounting);
    const accountingRow = catalog.navigationRows.find(row => row.code === 'bu');
    const link = nav.querySelector('[data-key="item-' + accountingRow.index + '"]');
    for (const button of nav.querySelectorAll('button')) button.disabled = button !== link;
    nav.onclick = openEvent => {
      if (link.contains(openEvent.target)) openAccounting();
    };
    const logo = document.querySelector('.demo-header-logo');
    logo.onclick = () => logo.dispatchEvent(new CustomEvent('open-site-page', {detail:1, bubbles:true}));
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (!button || button.disabled || (nav.contains(button) && !nav.closest('.is-read'))) return;
    if (nav.contains(button)) {
      article?.select(button.dataset.key);
      if (!isResults) search.clear();
    } else {
      navigation?.select(button.dataset.key);
    }
  });

  const stage = document.getElementById('stage');
  const editors = [];
  const layoutHost = document.createElement('div');
  layoutHost.className = 'layout-editor';
  root.append(layoutHost);
  const layout = createLayoutSettings(layoutHost.attachShadow({mode:'open'}), root, page.layoutMode,
    page.base ? catalog.bases[0].title : '');

  function select(target) {
    layoutHost.hidden = target !== root;
    if (layoutHost.hidden) layout.closeSettings();
    root.classList.toggle('selected', target === root);
    if (promoStack) {
      const selected = target === promoStack;
      promoStack.classList.toggle('is-selected', selected);
      promoStack.querySelector('.promo-stack__tools').hidden = !selected;
    }
    for (const {widget, host, editor} of editors) {
      if (target !== widget) editor.closeSettings();
      host.hidden = target !== widget;
    }
  }

  function attachEditor(content, createScreen, options) {
    const widget = content.parentElement;
    const host = document.createElement('div');
    host.className = 'kb-editor';
    host.hidden = true;
    widget.append(host);
    const editor = createScreen(host.attachShadow({mode:'open'}), () => select(root),
      {widget, content, ...options});
    editors.push({widget, content, host, editor});
  }
  attachEditor(nav, createNavigationScreen, {
    setWidth: width => root.style.setProperty('--navigation-width',
      width === 'max-content' ? navigationDefaults.width + 'px' : width)
  });
  attachEditor(searchHost, createSearchScreen, {search});
  if (article) attachEditor(articleHost, createArticleScreen, {article});

  document.getElementById('page').addEventListener('click', event => {
    if (!root.isConnected || stage.classList.contains('is-read') || event.target.closest('.kb-editor, .layout-editor')) return;
    select(event.target.closest('.kb-child, .kb'));
  });
  function syncMode() {
    const read = stage.classList.contains('is-read');
    if (isResults) {
      if (read) showQuery(searchHost);
      else searchHost.searchPreview.setMode('static');
    }
    if (isResults || (page.previewBase && !page.base)) {
      const mode = isResults ? 'results' : 'base';
      setWidgetEmpty(nav, read ? '' : emptyMessages.navigation[mode]);
      setWidgetEmpty(articleHost, read ? '' : emptyMessages.articles[mode]);
    }
    if (page.home) document.querySelector('.demo-header-logo').disabled = !read;
    const accountingLink = root.querySelector('[data-open-accounting]');
    if (accountingLink) accountingLink.disabled = !read;
    for (const {content} of editors) content.inert = !read;
    select(read ? null : root);
  }
  new MutationObserver(syncMode).observe(stage, {attributes:true, attributeFilter:['class']});
  syncMode();
}

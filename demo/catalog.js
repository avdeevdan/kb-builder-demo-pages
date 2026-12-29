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
  const trigger = canvas.querySelector('.adaptive-navigation');
  const overlay = document.querySelector('.navigation-overlay');
  const sheet = overlay.querySelector('.navigation-sheet');
  const handle = sheet.querySelector('.sheet-handle');
  let slot;
  function closeSheet() {
    if (!slot) return;
    slot.prepend(sheet.querySelector('nav'));
    slot = null;
    overlay.hidden = true;
    canvas.inert = false;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({preventScroll:true});
  }
  trigger.onclick = () => {
    slot = canvas.querySelector('.kb-navigation[data-collapse-adaptive]');
    if (!slot) return;
    sheet.append(slot.querySelector('nav'));
    canvas.inert = true;
    overlay.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    handle.focus({preventScroll:true});
  };
  overlay.onclick = event => {
    if (event.target === overlay || event.target.closest('.sheet-handle, button[data-key]:enabled')) closeSheet();
  };
  overlay.onkeydown = event => {
    if (event.key === 'Escape') closeSheet();
  };
  const sheetObserver = new MutationObserver(() => {
    if (slot && !trigger.offsetWidth) closeSheet();
  });
  sheetObserver.observe(canvas, {attributes:true, attributeFilter:['data-phone']});
  sheetObserver.observe(document.getElementById('stage'), {attributes:true, attributeFilter:['class']});
  sheetObserver.observe(document.getElementById('app'), {attributes:true, attributeFilter:['hidden']});
  const header = canvas.querySelector('.demo-header-section');
  const topInset = parseFloat(getComputedStyle(header).marginTop);
  canvas.addEventListener('scroll', () => {
    header.classList.toggle('is-pinned', canvas.scrollTop > topInset);
  }, {passive: true});
  new ResizeObserver(() => {
    canvas.style.setProperty('--site-header-height', header.offsetHeight + 'px');
  }).observe(header);
  let activeSection = canvas.querySelector('.kb-section');
  const template = activeSection.cloneNode(true);
  const pages = new Map();
  function routeSearch(origin, destination) {
    const target = sitePages.find(item => item.id === destination);
    if (target.layoutMode === 'Поиск') canvas.dataset.searchOrigin = origin;
    if (Number(canvas.dataset.page) !== destination) {
      canvas.dispatchEvent(new CustomEvent('open-site-page', {detail: destination}));
    }
    pages.get(destination).showResults(origin);
    canvas.scrollTop = 0;
  }
  function showPage(page) {
    closeSheet();
    pages.get(Number(canvas.dataset.page))?.clearInline();
    const section = pages.get(page.id)?.section || template.cloneNode(true);
    activeSection.replaceWith(section);
    if (!pages.has(page.id)) {
      const catalog = mountCatalog(section.querySelector('.kb'), page, routeSearch);
      pages.set(page.id, {section, ...catalog});
    }
    activeSection = section;
    canvas.scrollTop = 0;
    const viewer = section.querySelector('.kb-article');
    if (viewer) viewer.scrollTop = 0;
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

function addBaseExample(nav, articleHost) {
  const tree = document.createElement('div');
  tree.className = 'kb-example kb-guide-tree';
  mountNavigation(tree, {
    bases: [], groups: [], currentKey: 'nav-0',
    navigationRows: [
      {title: 'База знаний с Главной'},
      ...['С чего начать', 'Настройка', 'Основные возможности', 'Вопросы и ответы', 'Полезные материалы']
        .map(title => ({title, folder:true}))
    ]
  });
  nav.append(tree);
  articleHost?.insertAdjacentHTML('beforeend', `
    <article class="kb-example kb-guide">
      <h1>Как здесь появятся статьи</h1>
      <p>Когда вы выберете базу знаний на Главной странице, слева автоматически отобразятся её разделы, а здесь — её статьи. Для каждой базы можно использовать текущую страницу.</p>
      <div class="kb-guide-steps">
        <section><svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 22L24 4l21 18 M9 18v24h30V18 M19 42V27h10v15"/></svg>Главная</section>
        <i></i>
        <section><svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 13Q16 6 4 8v29q12-2 20 5 8-7 20-5V8Q32 6 24 13v29 M10 17l8 2 M10 24l8 2 M30 19l8-2 M30 26l8-2"/></svg>Выбранная база</section>
        <i></i>
        <section><svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M10 4h19l9 9v30H10z M28 4v11h10 M17 22h14 M17 28h14 M17 34h8"/></svg>Разделы и статьи</section>
      </div>
      <h2>Если на Главной несколько баз</h2>
      <p>Содержимое страницы зависит от выбора пользователя. Например, если на Главной странице открыть «Бухгалтерию», здесь отобразятся её разделы и статьи.</p>
      <h2>Как вернуться к списку баз</h2>
      <p>В режиме просмотра нажмите кнопку «Назад» над навигацией или кликните по логотипу в шапке страницы.</p>
    </article>`);
}

function addSearchExample(nav, articleHost) {
  const items = [
    {
      section: 'С чего начать',
      title: 'Как запустить поиск',
      text: 'Введите в строку поиска несколько слов и нажмите Enter или лупу. Здесь появятся статьи, в заголовке или тексте которых нашлись эти слова.'
    },
    {
      section: 'С чего начать',
      title: 'Где искать статьи',
      text: 'Чтобы найти статью во всех базах знаний, запустите поиск с Главной. Если вы уже открыли «Бухгалтерию», сначала увидите статьи из этой базы.'
    },
    {
      section: 'Настройка',
      title: 'Где открыть результаты поиска',
      text: 'В настройках виджета «Поиск» выберите страницу результатов. Чтобы показать найденные статьи на этой же странице, укажите её в списке.'
    },
    {
      section: 'Основные возможности',
      title: 'Что означают числа рядом с разделами',
      text: 'Слева показаны разделы, в которых есть совпадения. Число рядом с названием показывает, сколько статей в разделе подходит под ваш поисковый запрос.'
    },
    {
      section: 'Основные возможности',
      title: 'Как выбрать статью в результатах поиска',
      text: 'Над заголовком указан путь к статье, а под ним — фрагмент текста. Слова из поискового запроса выделены жёлтым, чтобы вы могли быстро оценить совпадение.'
    },
    {
      section: 'Вопросы и ответы',
      title: 'Как вернуться со страницы поиска',
      text: 'Нажмите крестик рядом с запросом, чтобы вернуться на страницу, с которой вы запустили поиск.'
    }
  ];
  const counts = new Map();
  for (const {section} of items) counts.set(section, (counts.get(section) || 0) + 1);
  const tree = document.createElement('div');
  tree.className = 'kb-example';
  tree.append(createSearchTree(counts, items.length));
  nav.append(tree);
  if (!articleHost) return;
  const results = document.createElement('div');
  results.className = 'kb-example';
  results.append(createArticleResults(items.map(({section, title, text}) => ({
    path: ['База знаний с Главной', section], title, text
  })), /(?<!\p{L})поиск/giu));
  articleHost.append(results);
}

function addClickHints(targets) {
  const hints = targets.map(target => {
    const hint = document.createElement('span');
    hint.className = 'click-hint';
    hint.setAttribute('aria-hidden', 'true');
    target.append(hint);
    return hint;
  });
  let pointer;
  function update() {
    for (const hint of hints) {
      const rect = hint.getBoundingClientRect();
      const near = pointer && rect.width && Math.hypot(
        pointer.clientX - rect.left - rect.width / 2,
        pointer.clientY - rect.top - rect.height / 2
      ) <= 20;
      hint.classList.toggle('is-near', Boolean(near));
    }
  }
  document.addEventListener('pointermove', event => { pointer = event; update(); });
  document.addEventListener('pointerleave', () => { pointer = null; update(); });
  document.getElementById('page').addEventListener('scroll', update, {passive: true});
  new ResizeObserver(update).observe(hints[0]);
}

function mountCatalog(root, page, routeSearch) {
  const base = page.base || page.previewBase;
  const catalog = base === 'bu' ? accountingBase : base === 'report' ? reportCatalog : knowledgeCatalog;
  if (base) root.dataset.base = base;
  const nav = root.querySelector('nav');
  const isResults = page.layoutMode === 'Поиск';
  root.dataset.example = 'demo';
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
  if (!page.home) showWidgetScrollShadows(articleHost);
  const openPage = id => root.dispatchEvent(new CustomEvent('open-site-page', {detail:id, bubbles:true}));
  if (page.layoutMode === 'База знаний') {
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'kb-back btn btn--filled btn--style-default btn--size-xl';
    back.ariaLabel = 'Назад на Главную';
    back.innerHTML = '<span class="btn__icon" aria-hidden="true">&#xe9a9;</span>';
    back.onclick = () => openPage(1);
    const stack = document.createElement('div');
    stack.className = 'kb-nav-stack';
    const row = document.createElement('div');
    row.className = 'kb-child kb-back-row';
    row.append(back);
    const navigationSlot = nav.parentElement;
    navigationSlot.replaceWith(stack);
    stack.append(row, navigationSlot);
  }
  const demoQuery = 'Отчетность';
  const search = mountSearch(searchHost, undefined, submitSearch);
  search.resultsPage = page.layoutMode === 'База знаний' ? page.id : 3;
  const input = searchHost.querySelector('input');
  let inlineOrigin;
  if (!page.home) {
    searchHost.parentElement.classList.add('search-preview');
    searchHost.searchPreview = mountSearchPreview(searchHost);
    if (isResults) addClickHints([searchHost.querySelector('.search-clear')]);
    searchHost.querySelector('.search-clear').addEventListener('click', () => {
      const canvas = root.closest('#page');
      const origin = inlineOrigin ?? (Number(canvas.dataset.searchOrigin) || 1);
      clearInline();
      if (origin !== page.id) openPage(origin);
      canvas.scrollTop = 0;
    });
  }
  function showQuery(field, query = demoQuery) {
    field.querySelector('input').value = query;
    field.searchPreview.submit();
  }
  function clearInline() {
    if (inlineOrigin == null) return;
    inlineOrigin = undefined;
    articleHost.scrollTop = 0;
    root.classList.remove('inline-results');
    nav.querySelector(':scope > .search-tree')?.remove();
    articleHost.querySelector(':scope > .article-results')?.remove();
    searchHost.searchPreview.setMode('static');
  }
  function showResults(origin) {
    articleHost.scrollTop = 0;
    if (page.home) {
      search.clear();
      return;
    }
    if (!isResults) {
      inlineOrigin = origin;
      root.classList.add('inline-results');
      renderSearchNavigation(nav, origin === page.id);
      if (!articleHost.querySelector(':scope > .article-results')) {
        articleHost.append(createArticleResults(reportResults));
      }
    }
    showQuery(searchHost);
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
    const origin = inlineOrigin ?? (Number(canvas.dataset.searchOrigin) || (isResults ? 1 : page.id));
    if (search.resultsPage !== page.id) search.clear();
    routeSearch(origin, search.resultsPage);
  }
  if (isResults) {
    article.filter(demoQuery);
    for (const row of articleHost.querySelectorAll('.article-results > li')) {
      row.tabIndex = 0;
      row.setAttribute('role', 'link');
      row.addEventListener('click', () => {
        if (root.closest('.is-read')) openPage(Number(root.dataset.articlePage));
      });
      row.addEventListener('keydown', event => {
        if (event.key === 'Enter') row.click();
      });
    }
  }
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
    addClickHints([link.closest('.entry'), promoStack.querySelector('[data-open-accounting] .promo-caption')]);
    for (const button of nav.querySelectorAll('button')) button.disabled = button !== link;
    nav.onclick = openEvent => {
      if (link.contains(openEvent.target)) openAccounting();
    };
    const logo = document.querySelector('.demo-header-logo');
    addClickHints([logo]);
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
  const layout = createLayoutSettings(layoutHost.attachShadow({mode:'open'}), root, page.layoutMode, syncPreview);

  function select(target) {
    layoutHost.hidden = target !== root;
    if (layoutHost.hidden) layout.closeSettings();
    root.classList.toggle('selected', target === root);
    const backRow = root.querySelector('.kb-back-row');
    backRow?.classList.toggle('is-selected', target === backRow);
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
    paddingTop: page.layoutMode === 'База знаний' ? 0 : Math.round((searchDefaults.height - 31) / 2),
    setWidth: width => root.style.setProperty('--navigation-width',
      width === 'max-content' ? navigationDefaults.width + 'px' : width)
  });
  attachEditor(searchHost, createSearchScreen, {search});
  if (article) attachEditor(articleHost, createArticleScreen, {article});

  document.getElementById('page').addEventListener('click', event => {
    if (!root.isConnected || stage.classList.contains('is-read') || event.target.closest('.kb-editor, .layout-editor')) return;
    select(event.target.closest('.kb-child, .kb'));
  });
  let example = 'demo';
  let renderedMode;
  function syncPreview() {
    const read = stage.classList.contains('is-read');
    const mode = root.dataset.editorMode;
    root.dataset.example = mode === 'catalog' ? 'demo' : example;
    const exampleArticle = page.home ? null : articleHost;
    if (!read && renderedMode !== mode) {
      for (const host of [nav, articleHost]) host.querySelector(':scope > .kb-example')?.remove();
      if (mode === 'results') addSearchExample(nav, exampleArticle);
      else if (mode === 'base') addBaseExample(nav, exampleArticle);
      else if (!page.home) {
        const tree = document.createElement('div');
        tree.className = 'kb-example navigation-sample';
        mountNavigation(tree, {...knowledgeCatalog, currentKey: 'nav-0'});
        nav.append(tree);
      }
      renderedMode = mode;
    }
    const preview = !read && !(page.home && mode === 'catalog');
    setWidgetEmpty(nav, preview ? emptyMessages.navigation[mode] : '');
    if (page.home) return;
    setWidgetEmpty(articleHost, preview ? emptyMessages.articles[mode] || ' ' : '');
    const demoResults = !read && mode === 'results' && root.dataset.example === 'demo';
    const query = 'Пример работы поиска';
    if (read && isResults) showQuery(searchHost);
    else if (demoResults) showQuery(searchHost, query);
    else if (!read || input.value === query) searchHost.searchPreview.setMode('static');
  }
  root.addEventListener('editor-example', event => {
    example = event.detail;
    syncPreview();
  });
  function syncMode() {
    const read = stage.classList.contains('is-read');
    if (!read) clearInline();
    syncPreview();
    if (page.home) document.querySelector('.demo-header-logo').disabled = !read;
    const accountingLink = root.querySelector('[data-open-accounting]');
    if (accountingLink) accountingLink.disabled = !read;
    for (const {content} of editors) content.inert = !read;
    select(read ? null : root);
  }
  new MutationObserver(syncMode).observe(stage, {attributes:true, attributeFilter:['class']});
  syncMode();
  return {showResults, clearInline};
}

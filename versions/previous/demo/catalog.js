(() => {
  const canvas = document.getElementById('page');
  const template = canvas.querySelector('.kb-section').cloneNode(true);
  const pages = new Map();
  function showPage(page) {
    let section = pages.get(page.id);
    if (!section) {
      section = template.cloneNode(true);
      pages.set(page.id, section);
      canvas.replaceChildren(section);
      mountCatalog(section.querySelector('.kb'), page);
    } else {
      canvas.replaceChildren(section);
    }
    canvas.dataset.page = page.id;
  }
  canvas.addEventListener('site-page', event => showPage(event.detail));
  showPage(sitePages.find(page => page.home));
})();

function mountCatalog(root, page) {
  const catalog = page.base === 'report' ? reportCatalog : knowledgeCatalog;
  if (page.base) root.dataset.base = page.base;
  const nav = root.querySelector('nav');
  const navigation = mountNavigation(nav, catalog);
  root.style.setProperty('--navigation-width', navigationDefaults.width + 'px');
  const search = mountSearch(root.querySelector('.kb-search'), filter);
  const article = mountArticle(root.querySelector('.kb-article'), catalog);

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (!button || (nav.contains(button) && !nav.closest('.is-read'))) return;
    if (nav.contains(button)) {
      article.select(button.dataset.key);
      search.clear();
    } else {
      navigation.select(button.dataset.key);
    }
  });

  function filter(query) {
    article.filter(query);
  }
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
  attachEditor(root.querySelector('.kb-search'), createSearchScreen, {search});
  attachEditor(root.querySelector('.kb-article'), createArticleScreen, {article});

  document.getElementById('page').addEventListener('click', event => {
    if (!root.isConnected || stage.classList.contains('is-read') || event.target.closest('.kb-editor, .layout-editor')) return;
    select(event.target.closest('.kb-child, .kb'));
  });
  function syncMode() {
    const read = stage.classList.contains('is-read');
    for (const {content} of editors) {
      // Оставляем прокрутку длинной статьи и дерева доступной в редакторе.
      if (page.base && content.matches('nav, .kb-article')) {
        for (const child of content.children) child.inert = !read;
      } else {
        content.inert = !read;
      }
    }
    select(read ? null : root);
  }
  new MutationObserver(syncMode).observe(stage, {attributes:true, attributeFilter:['class']});
  syncMode();
}

let articleHost;
function showArticles(screen, back) {
  if (!articleHost) {
    articleHost = document.createElement('div');
    createArticleScreen(articleHost.attachShadow({mode:'open'}), back);
  }
  screen.replaceChildren(articleHost);
}

function createArticleScreen(root, back, embedded) {
  return createWidgetDemo(root, back, {
    embedded,
    title: 'Просмотр статей',
    object: 'просмотр статей',
    defaults: articleDefaults,
    initialHeightMode: embedded ? 'auto' : 'px',
    maxWidth: 980,
    resizeEdges: true,
    styles: `<link rel="stylesheet" href="widgets/article/editor.css">
      <link rel="stylesheet" href="widgets/article/accounting.css">
      <link rel="stylesheet" href="widgets/article/results.css">
      <style>
        .stage:not(.embedded) { grid-template-columns: 2fr 1fr; }
        .sample .kb-article { overflow: hidden; }
        .examples .kb { width: ${articleDefaults.width}px; }
      </style>`,
    actionTitle: 'Сбросить вид',
    sample: '<div class="kb-main kb-article" inert></div>',
    properties: `<label class="pe__label" for="article-view">Вид по умолчанию</label>
      <button type="button" class="btn btn--link btn--style-link btn--size-m" id="article-view">
        <span class="btn__icon" aria-hidden="true"></span><span class="btn__caption">Лента</span>
      </button>`,
    examples: `<h2>Просмотр статей</h2>
      <div class="kb"><div class="kb-main kb-article"></div></div>`,
    mount($, choice) {
      const field = $('#article-view');
      const caption = field.querySelector('.btn__caption');
      const menu = choice(field, ['Страница', 'Лента'], update);
      menu.classList.add('article-views');
      const content = embedded?.content || $('.sample .kb-article');
      const article = embedded?.article || mountArticle(content, accountingCatalog);
      let preview;
      if (!embedded) {
        const sample = $('.sample .kb');
        const previewWidget = $('.examples .kb');
        preview = mountArticle($('.examples .kb-article'), accountingCatalog);
        for (const host of [content, $('.examples .kb-article')]) {
          host.append(createArticleResults(reportResults));
        }
        new ResizeObserver(() => {
          if (sample.offsetWidth) previewWidget.style.width = sample.offsetWidth + 'px';
        }).observe(sample);
      }
      function update() {
        const view = caption.textContent === 'Страница' ? 'page' : 'feed';
        field.dataset.view = view;
        article.setView(view);
        preview?.setView(view);
      }
      return {content, update, action() {
        caption.textContent = 'Лента';
        update();
      }};
    }
  });
}

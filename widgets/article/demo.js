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
    maxWidth: Infinity,
    resizeEdges: true,
    styles: `<link rel="stylesheet" href="widgets/article/editor.css">
      <link rel="stylesheet" href="widgets/article/accounting.css">
      <link rel="stylesheet" href="widgets/article/results.css">
      <style>
        .stage:not(.embedded) { grid-template-columns: 2fr 1fr; }
        .sample .kb-article { overflow: hidden; }
        .stage:not(.embedded) .sample .kb { min-width: ${articleDefaults.minWidth}px; }
        .examples .article-size-example { width: var(--example-width); margin-bottom: 12px; }
        .article-size-example .kb-article { height: ${articleDefaults.minHeight}px; overflow: auto; scrollbar-width: none; }
      </style>`,
    actionTitle: 'Сбросить вид',
    sample: '<div class="kb-main kb-article" inert></div>',
    properties: `<label class="pe__label" for="article-view">Вид по умолчанию</label>
      <button type="button" class="btn btn--link btn--style-link btn--size-m" id="article-view">
        <span class="btn__icon" aria-hidden="true"></span><span class="btn__caption">Лента</span>
      </button>`,
    examples: `
      <section class="navigation-sizes">
        <h2>Минимальная высота (от ${articleDefaults.minHeight} px до ${articleDefaults.maxHeight} px)</h2>
        <h3>Минимальная ширина от ${articleDefaults.minWidth} px до бесконечности</h3>
        ${[`${articleDefaults.minWidth}px`, '100%'].map(width => `
          <div class="kb article-size-example" style="--example-width:${width}">
            <div class="kb-main kb-article" tabindex="0" role="region" aria-label="Просмотр статей, ширина ${width}"></div>
          </div>`).join('')}
      </section>`,
    mount($, choice) {
      const field = $('#article-view');
      const caption = field.querySelector('.btn__caption');
      const menu = choice(field, ['Страница', 'Лента'], update);
      menu.classList.add('article-views');
      const content = embedded?.content || $('.sample .kb-article');
      const articles = [];
      if (embedded) {
        articles.push(embedded.article);
      } else {
        for (const host of root.querySelectorAll('.kb-article')) {
          articles.push(mountArticle(host, accountingCatalog));
          host.append(createArticleResults(reportResults));
          if (host !== content) showWidgetScrollShadows(host);
        }
      }
      function update() {
        const view = caption.textContent === 'Страница' ? 'page' : 'feed';
        field.dataset.view = view;
        for (const article of articles) article.setView(view);
      }
      return {content, update, action() {
        caption.textContent = 'Лента';
        update();
      }};
    }
  });
}

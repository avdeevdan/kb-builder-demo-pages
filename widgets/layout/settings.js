function createLayoutSettings(root, widget, initialMode, onModeChange) {
  const modes = ['Каталог баз знаний', 'База знаний', 'Результаты поиска'];
  const initial = initialMode === 'Поиск' ? modes[2] : initialMode ?? modes[0];
  const directoryTitle = knowledgeCatalog.navigationRows[0].title;
  return createWidgetDemo(root, null, {
    title: 'Раскладка базы знаний',
    hideAppearance: true,
    object: 'раскладку',
    embedded: {widget},
    defaults: {width: 1200, height: 780, minHeight: 88},
    initialHeightMode: 'auto',
    maxWidth: 1400,
    styles: '<link rel="stylesheet" href="widgets/layout/settings.css">',
    actionTitle: 'Сбросить настройки',
    properties: `<label class="pe__label" for="layout-mode">Отображать</label>
      <button type="button" class="choice" id="layout-mode"><span class="btn__caption">${initial}</span></button>
      <span class="pe__label" data-mode="catalog">Раздел</span>
      <span class="layout-directory" data-mode="catalog" role="combobox" aria-label="Раздел" aria-disabled="true" aria-expanded="false">
        <span class="directory-value"></span>
        <span class="directory-clear" aria-hidden="true">&#xe66c;</span>
      </span>
      <label data-mode="results" class="pe__label" for="layout-article-page">Открывать статью на</label>
      <button data-mode="results" type="button" class="choice" id="layout-article-page"></button>
      <label data-mode="results" class="pe__label" for="layout-return-page">Возвращать из поиска на</label>
      <button data-mode="results" type="button" class="choice" id="layout-return-page"></button>`,
    mount($, choice) {
      const value = $('.directory-value');
      value.textContent = value.title = directoryTitle;
      function display(mode) {
        widget.dataset.editorMode = mode;
        const properties = $('.properties');
        properties.classList.toggle('layout-search-properties', mode === 'results');
        for (const field of properties.querySelectorAll('[data-mode]')) {
          field.hidden = field.dataset.mode !== mode;
        }
      }
      const keys = ['catalog', 'base', 'results'];
      const defaultMode = keys[modes.indexOf(initial)];
      display(defaultMode);
      choice($('#layout-mode'), modes, (_, index) => {
        display(keys[index]);
        onModeChange();
      });
      const pageNames = sitePages.map(page => page.name);
      const articlePage = $('#layout-article-page');
      const defaultPage = sitePages.find(page => page.layoutMode === 'База знаний');
      articlePage.textContent = defaultPage.name;
      widget.dataset.articlePage = defaultPage.id;
      choice(articlePage, pageNames, (_, index) => {
        widget.dataset.articlePage = sitePages[index].id;
      });
      $('form').addEventListener('reset', () => {
        display(defaultMode);
        onModeChange();
        widget.dataset.articlePage = defaultPage.id;
      });
      const returnPage = $('#layout-return-page');
      returnPage.textContent = sitePages.find(page => page.home).name;
      choice(returnPage, pageNames);
      return {content: widget, update() {}, action: () => $('form').reset()};
    }
  });
}

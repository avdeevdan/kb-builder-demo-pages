function createLayoutSettings(root, widget, initialMode, baseTitle = '') {
  const modes = ['Каталог баз знаний', 'База знаний', 'Поиск'];
  const searchPage = initialMode === 'Поиск';
  const catalogPage = (initialMode ?? modes[0]) === modes[0];
  const directoryLabel = catalogPage ? 'Раздел' : 'База знаний';
  const directoryTitle = catalogPage ? knowledgeCatalog.navigationRows[0].title : baseTitle;
  const modeCaption = mode => searchPage && mode === 'Поиск' ? 'Результаты поиска' : mode;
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
    properties: `<label class="pe__label" for="layout-mode">${searchPage ? 'Что показывать <span class="layout-required">*</span>' : 'Отображать'}</label>
      <button type="button" class="choice" id="layout-mode"><span class="btn__caption">${modeCaption(initialMode ?? modes[0])}</span></button>
      <span class="pe__label">${directoryLabel}</span>
      <span class="layout-directory" role="combobox" aria-label="${directoryLabel}" aria-disabled="true" aria-expanded="false">
        <span class="directory-value">Выберите базу знаний</span>
        ${directoryTitle ? '<span class="directory-clear" aria-hidden="true">&#xe66c;</span>' : ''}
      </span>
      ${searchPage ? `
        <label class="pe__label" for="layout-article-page">Открывать статью</label>
        <button type="button" class="choice" id="layout-article-page"></button>
        <label class="pe__label" for="layout-return-page">Вернуться из поиска</label>
        <button type="button" class="choice" id="layout-return-page"></button>
      ` : ''}`,
    mount($, choice) {
      if (directoryTitle) {
        const value = $('.directory-value');
        value.textContent = directoryTitle;
        value.title = directoryTitle;
      }
      choice($('#layout-mode'), modes.map(modeCaption));
      if (searchPage) {
        $('.properties').classList.add('layout-search-properties');
        const pageNames = sitePages.map(page => page.name);
        for (const [selector, pageId] of [['#layout-article-page', 3], ['#layout-return-page', 1]]) {
          const field = $(selector);
          field.textContent = sitePages.find(page => page.id === pageId).name;
          choice(field, pageNames);
        }
      }
      return {content: widget, update() {}, action: () => $('form').reset()};
    }
  });
}

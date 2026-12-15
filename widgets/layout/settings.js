function createLayoutSettings(root, widget, initialMode) {
  const modes = ['Каталог баз знаний', 'База знаний', 'Поиск'];
  return createWidgetDemo(root, null, {
    title: 'Раскладка базы знаний',
    object: 'раскладку',
    embedded: {widget},
    defaults: {width: 1200, height: 780, minHeight: 88},
    initialHeightMode: 'px',
    maxWidth: 1400,
    styles: '<link rel="stylesheet" href="widgets/layout/settings.css">',
    actionTitle: 'Сбросить настройки',
    properties: `<label class="pe__label" for="layout-mode">Что показывать <span>*</span></label>
      <button type="button" class="choice" id="layout-mode"><span class="btn__caption">${initialMode ?? modes[0]}</span></button>
      <span class="pe__label">База знаний</span>
      <span class="layout-directory" role="combobox" aria-label="База знаний" aria-disabled="true" aria-expanded="false">Выберите базу знаний</span>`,
    mount($, choice) {
      choice($('#layout-mode'), modes);
      return {content: widget, update() {}, action: () => $('form').reset()};
    }
  });
}

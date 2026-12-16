let searchHost;
function showSearch(screen, back) {
  if (!searchHost) {
    searchHost = document.createElement('div');
    searchHost.className = 'search-host';
    createSearchScreen(searchHost.attachShadow({mode:'open'}), back);
  }
  screen.replaceChildren(searchHost);
}

function createSearchScreen(root, back, embedded) {
  return createWidgetDemo(root, back, {
    embedded,
    title: 'Поиск',
    object: 'поиск',
    defaults: searchDefaults,
    styles: '<link rel="stylesheet" href="vendor/ui-kit/components/input/input.css"><link rel="stylesheet" href="widgets/search/search.css">',
    actionTitle: 'Очистить запрос',
    sample: '<div class="kb-search" role="search" inert></div>',
    properties: `
      <span class="pe__label">Страница результатов</span>
      <button type="button" class="choice" id="destination" data-page="3"></button>
      <label class="input input--size-m">
        <span class="input__label">Подсказка</span>
        <span class="input__body"><span class="input__field">
          <input class="input__control" id="hint" type="text">
        </span></span>
      </label>`,
    examples: `
      <h2>Поиск по каталогу</h2>
      <div class="kb search-preview">
        <div class="kb-search" role="search"></div>
        <div class="matches" role="status"></div>
      </div>`,
    mount: mountSearchDemo
  });
}

function mountSearchDemo($, choice, embedded) {
  const hint = $('#hint');
  hint.placeholder = searchDefaults.placeholder;
  if (embedded) {
    return {
      content: embedded.content,
      action: embedded.search.clear,
      update: () => embedded.search.configure({placeholder: hint.value || searchDefaults.placeholder})
    };
  }
  const content = $('.sample .kb-search');
  const sample = mountSearch(content);
  const items = [...knowledgeCatalog.bases, ...knowledgeCatalog.groups];
  const results = $('.matches');
  const preview = mountSearch($('.examples .kb-search'), query => {
    results.replaceChildren();
    if (!query) return;
    for (const item of items) {
      const names = [item.title, ...(item.children || [])];
      if (!names.some(name => name.toLowerCase().includes(query))) continue;
      const row = document.createElement('div');
      row.textContent = names.join(' · ');
      results.append(row);
    }
    if (!results.childElementCount) results.textContent = 'Ничего не найдено';
  });
  return {
    content,
    action: preview.clear,
    update() {
      const options = {placeholder: hint.value || searchDefaults.placeholder};
      sample.configure(options);
      preview.configure(options);
    }
  };
}

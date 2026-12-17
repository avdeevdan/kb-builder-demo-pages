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
    hideAppearance: true,
    object: 'поиск',
    defaults: searchDefaults,
    selectPage(id) {
      if (embedded) embedded.search.resultsPage = id;
    },
    styles: '<link rel="stylesheet" href="vendor/ui-kit/components/input/input.css"><link rel="stylesheet" href="widgets/search/search.css">',
    actionTitle: 'Очистить запрос',
    sample: '<div class="kb-search" role="search" inert></div>',
    properties: `
      <span class="pe__label">Страница результатов</span>
      <button type="button" class="choice" id="destination" data-page="${embedded?.search.resultsPage ?? 3}"></button>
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
  const field = $('.examples .kb-search');
  const preview = mountSearch(field, undefined, () => panel.searchPreview.submit());
  const panel = field.getRootNode().host;
  panel.searchPreview = mountSearchPreview(field);
  return {
    content,
    action: () => panel.searchPreview.setMode('static'),
    update() {
      const options = {placeholder: hint.value || searchDefaults.placeholder};
      sample.configure(options);
      preview.configure(options);
    }
  };
}

function mountSearchPreview(field) {
  const input = field.querySelector('input');
  field.insertAdjacentHTML('beforeend', `
    <button type="button" class="search-clear g g--20" aria-label="Очистить запрос" hidden>&#xE66C;</button>`);
  const clear = field.querySelector('.search-clear');
  let mode = 'static';
  const measure = document.createElement('canvas').getContext('2d');
  function positionClear() {
    const style = getComputedStyle(input);
    measure.font = style.font;
    measure.letterSpacing = style.letterSpacing;
    const textWidth = measure.measureText(input.value).width;
    const start = input.offsetLeft + parseFloat(style.paddingLeft);
    const end = input.offsetLeft + input.clientWidth - 20 - clear.offsetWidth;
    clear.style.left = Math.min(start + textWidth, end) + 'px';
  }
  new ResizeObserver(positionClear).observe(input);
  document.fonts.ready.then(positionClear);

  function change(next) {
    mode = next;
    clear.hidden = mode !== 'submitted';
    if (!clear.hidden) positionClear();
    field.dispatchEvent(new CustomEvent('search-mode', {detail: mode, bubbles: true, composed: true}));
  }

  function submit() {
    if (!input.value.trim()) {
      input.focus();
      return;
    }
    input.blur();
    change('submitted');
  }

  function setMode(next) {
    if (next === 'submitted') {
      if (!input.value.trim()) input.value = 'Saby';
      submit();
      return;
    }
    if (next === 'static') {
      input.value = '';
      input.blur();
    } else {
      input.focus();
      input.setSelectionRange(0, 0);
    }
    change(next);
  }

  input.onfocus = () => change('typing');
  input.oninput = () => change('typing');
  clear.onclick = () => setMode('static');
  return {get mode() { return mode; }, setMode, submit};
}

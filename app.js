const sitePages = [
  { id: 1, name: 'Главная', home: true, layoutMode: 'Каталог баз знаний' },
  { id: 2, name: 'База знаний', layoutMode: 'База знаний', previewBase: 'bu' },
  { id: 3, name: 'Поиск', layoutMode: 'Поиск' },
];

const emptyMessages = {
    navigation: {
      catalog: 'Укажите раздел, чтобы отобразить список баз знаний.',
      base: 'Здесь появятся разделы базы знаний, которую посетитель выберет на Главной.',
      results: 'Отобразятся только те разделы, в которых найдены статьи.',
    },
    articles: {
      base: 'Здесь откроется статья из базы знаний, которую посетитель выберет на Главной.',
      results: 'Здесь появятся статьи, подходящие под поисковый запрос.',
    },
  };

function setWidgetEmpty(target, message) {
  target.querySelector(':scope > .widget-empty-description')?.remove();
  if (!message) {
    delete target.dataset.empty;
    return;
  }
  target.dataset.empty = message;
  const description = document.createElement('div');
  description.className = 'widget-empty-description';
  for (const sentence of message.split('\n')) {
    const paragraph = document.createElement('p');
    paragraph.textContent = sentence;
    description.append(paragraph);
  }
  target.append(description);
}

(function () {
  'use strict';

  const dpr = () => window.devicePixelRatio || 1;
  const $ = (id) => document.getElementById(id);
  /* Шапка: режим редактирования страницы сайта */
  const header = BuilderHeader.mount($('header'), {
    title: 'С чистого листа',
    mode: 'edit',
    devices: [
      {id: 'desktop', label: 'Компьютер', glyph: 'E730'},
      {id: 'phone', label: 'Телефон', glyph: 'E637'},
      {id: 'more', label: 'Другие размеры', glyph: 'EAB4'},
    ],
    onDevice: device => {
      $('page').toggleAttribute('data-phone', device === 'phone');
      $('page').scrollTop = 0;
      fitPage();
    },
    onMode: mode => {
      syncDevices();
      $('stage').classList.toggle('is-read', mode === 'read');
      if (frame.value.scenario !== mode) frame.select(mode);
    },
    history: { undo: true, redo: false, reset: true, layout: true, preview: true },
    revision: { date: '29 сен', editing: true, image: 'assets/avatar.png' },
    onClose: () => {
      if (header.mode === 'edit') header.setMode('read');
      return false;
    },
  });

  function syncDevices(home = Boolean($('page').querySelector('.kb-home'))) {
    $('header').querySelector('[data-bhd-device="more"]').disabled = true;
    const phone = $('header').querySelector('[data-bhd-device="phone"]');
    phone.disabled = !home && header.mode !== 'read';
    if (!phone.querySelector('.adaptive-change')) {
      const marker = document.createElement('span');
      marker.className = 'adaptive-change';
      marker.title = 'Мобильная версия изменена';
      marker.addEventListener('click', event => event.stopPropagation());
      phone.append(marker);
    }
    phone.querySelector('.adaptive-change').hidden = !home;
    if (phone.disabled) header.setDevice('desktop');
  }
  $('header').addEventListener('click', event => {
    if (event.target.closest('.bhd__zoom')) event.stopPropagation();
  }, true);
  const canvas = $('page').parentElement;
  function fitPage() {
    const available = canvas.clientWidth - $('dragL').offsetWidth - $('dragR').offsetWidth;
    if (available <= 0) return;
    let zoom = 100;
    if (header.device === 'desktop') {
      const style = getComputedStyle($('page'));
      const px = name => parseFloat(style.getPropertyValue(name));
      const side = px('--frame-inset') + px('--section-gutter');
      zoom = Math.max(1, Math.min(100, Math.floor((available - 2 * side) * 100 / px('--site-width'))));
    }
    $('page').style.setProperty('--page-scale', zoom / 100);
    header.setZoom(zoom);
  }
  const pages = LeftSidebar.mount($('lsb'), {
    pages: sitePages,
    active: 1,
    onSelect: page => {
      $('page').dispatchEvent(new CustomEvent('site-page', {detail: page}));
      syncDevices(page.home === true);
    },
  });
  syncDevices(true);
  fitPage();
  new ResizeObserver(fitPage).observe(canvas);
  $('page').addEventListener('open-site-page', event => pages.select(event.detail));

  const splitter = $('lsb').querySelector('.pages-resizer');
  const panel = $('lsb').querySelector('.lsb__panel');
  function resizePanel(width) {
    const value = Math.max(+splitter.ariaValueMin, Math.min(+splitter.ariaValueMax, Math.round(width)));
    panel.style.width = value + 'px';
    splitter.ariaValueNow = value;
  }
  let grabOffset;
  splitter.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    grabOffset = event.clientX - panel.getBoundingClientRect().right;
    splitter.setPointerCapture(event.pointerId);
  };
  splitter.onpointermove = event => {
    if (splitter.hasPointerCapture(event.pointerId)) {
      resizePanel(event.clientX - grabOffset - panel.getBoundingClientRect().left);
    }
  };
  splitter.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    resizePanel(panel.offsetWidth + (event.key === 'ArrowLeft' ? -10 : 10));
  };

  /* Доступны переходы, закрепление и изменение ширины панели. */
  ['click', 'dblclick', 'mousedown', 'contextmenu', 'keydown'].forEach((t) =>
    $('lsb').addEventListener(t, (e) => {
      if (e.target.closest('.lsb__toggle, .pages-resizer') || (t === 'click' && e.target.closest('.lsb__page'))) return;
      e.stopPropagation();
      e.preventDefault();
    }, true));

  const widgetTitles = {
    navigation: 'Навигация',
    articles: 'Просмотр статей',
    search: 'Поиск',
  };
  const widgetScreen = document.createElement('main');
  widgetScreen.className = 'widget-screen';
  widgetScreen.hidden = true;
  $('stage').append(widgetScreen);

  /* Рамка demo-frame: сцена 1600×900 в натуральную величину, панель сценариев справа */
  const frame = DemoFrame.mount({
    stage: $('stage'),
    top: 4,
    devices: [{ id: 'monitor', icon: 'monitor', size: '1600×900', name: 'монитор' }],
    fixedScale: 1,   // демо всегда 1:1 — одинаково в любом браузере; в маленьком окне страница прокручивается
    onScale: () => {
      // сдвиг сцены — в целые физические пиксели, чтобы тонкие линии не размывались
      const st = $('stage');
      st.style.transform = st.style.transform.replace(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/, (m, a, b) =>
        'translate(' + Math.round(a * dpr()) / dpr() + 'px, ' + Math.round(b * dpr()) / dpr() + 'px)');
    },
    team: [
      {label: 'Design', name: 'Авдеев Даниил'},
      {label: 'Develop', name: 'Валов Александр'},
    ],
    scenarios: [
      { id: 'edit', title: 'Настройка' },
      { id: 'read', title: 'Просмотр' },
      { group: 'Виджеты', items: Object.entries(widgetTitles).map(([id, title]) => ({
        id, title,
      })) },
    ],
    onChange: ({ scenario }) => {
      if (scenario === 'edit' || scenario === 'read') header.setMode(scenario);
      const title = widgetTitles[scenario];
      $('app').hidden = Boolean(title);
      widgetScreen.hidden = !title;
      if (scenario === 'articles') {
        showArticles(widgetScreen, () => frame.select(header.mode));
      } else if (scenario === 'search') {
        showSearch(widgetScreen, () => frame.select(header.mode));
      } else if (scenario === 'navigation') {
        showNavigation(widgetScreen, () => frame.select(header.mode));
      } else {
        widgetScreen.textContent = title || '';
      }
      showWidgetOptions(scenario);
    },
    value: { scenario: header.mode },
  });

  const [design, develop] = frame.panel.querySelectorAll('.df-team__info');
  design.insertAdjacentHTML('beforeend', '<span class="df-team__name">Федотова Екатерина</span><span class="team-note">Описание</span>');
  develop.insertAdjacentHTML('beforeend', '<span class="team-note">Задача</span>');

  const options = document.createElement('div');
  options.className = 'widget-options';
  options.hidden = true;
  options.addEventListener('click', event => event.stopPropagation());
  document.querySelector('[data-scenario="navigation"]').closest('.df-card').append(options);
  const exampleOptions = new Map();
  for (const page of sitePages) {
    const name = 'example-' + page.id;
    const state = {[name]: 'demo'};
    const group = document.createElement('div');
    group.className = 'widget-options';
    group.addEventListener('click', event => event.stopPropagation());
    options.after(group);
    exampleOptions.set(String(page.id), group);
    addGroup(group, state, () => {
      $('page').querySelector('.kb').dispatchEvent(new CustomEvent('editor-example', {detail: state[name]}));
    }, page.name, name, [['empty', 'Пустая заглушка'], ['demo', 'Демо-данные']]);
    if (page.layoutMode === 'База знаний') {
      const toggle = document.createElement('label');
      toggle.className = 'back-option';
      toggle.innerHTML = '<input type="checkbox" role="switch" checked>Кнопка «Назад»';
      toggle.onchange = () => $('page').toggleAttribute('data-back', toggle.firstChild.checked);
      toggle.onchange();
      group.querySelector('.df-options').append(toggle);
    }
  }
  function updateExampleOptions() {
    const editing = !$('app').hidden && !$('stage').classList.contains('is-read');
    const mode = $('page').querySelector('.kb')?.dataset.editorMode;
    for (const [id, group] of exampleOptions) {
      group.hidden = !editing || $('page').dataset.page !== id || mode === 'catalog';
      if (group.hidden) continue;
      const title = mode === 'results' ? 'Поиск' : 'База знаний';
      const toggle = group.querySelector('.back-option');
      if (toggle) toggle.hidden = mode !== 'base';
      group.querySelector('.df-group').textContent = title;
      group.querySelector('[role=radiogroup]').setAttribute('aria-label', title);
    }
  }
  const exampleObserver = new MutationObserver(updateExampleOptions);
  exampleObserver.observe($('page'), {attributes:true, subtree:true, attributeFilter:['data-page','data-editor-mode']});
  exampleObserver.observe($('stage'), {attributes:true, attributeFilter:['class']});
  updateExampleOptions();

  widgetScreen.addEventListener('search-mode', event => {
    const state = states.get('search');
    state.mode = event.detail;
    for (const radio of options.querySelectorAll('[name="widget-mode"]')) {
      radio.checked = radio.value === state.mode;
      radio.closest('.df-radio').classList.toggle('is-on', radio.checked);
    }
  });

  const states = new Map();
  const layouts = {
    catalog: 'Каталог баз знаний',
    base: 'База знаний',
    results: 'Результаты поиска',
  };
  function showWidgetOptions(scenario) {
    updateExampleOptions();
    options.hidden = !widgetTitles[scenario];
    if (options.hidden) return;
    const messages = emptyMessages[scenario];
    const isSearch = scenario === 'search';
    const state = states.get(scenario) || {fill: 'typical', layout: isSearch ? null : Object.keys(messages)[0]};
    states.set(scenario, state);
    const host = widgetScreen.firstElementChild;
    function render() {
      if (isSearch) {
        host.searchPreview.setMode(state.mode);
        return;
      }
      host.dataset.layout = state.layout;
      if (scenario === 'navigation') host.setNavigationLayout(state.layout);
      const empty = state.fill === 'empty';
      for (const target of host.shadowRoot.querySelectorAll('.kb > :is(nav, .kb-article)')) {
        setWidgetEmpty(target, empty ? messages[state.layout] : '');
      }
    }

    options.replaceChildren();
    const group = (...args) => addGroup(options, state, render, ...args);
    if (isSearch) {
      state.mode = host.searchPreview.mode;
      group('Заполненность', 'fill', [['typical', 'Типовое']]);
      group('Режим ввода', 'mode', [['static', 'Статика'], ['typing', 'Ввод'], ['submitted', 'Запуск поиска']]);
      return;
    }
    group('Заполненность', 'fill', [['empty', 'Пустое'], ['typical', 'Типовое']]);
    group('Режим раскладки', 'layout', Object.keys(messages).map(key => [key, layouts[key]]));
    render();
  }
  function addGroup(options, state, render, title, name, items) {
      const heading = document.createElement('div');
      heading.className = 'df-group';
      heading.textContent = title;
      const list = document.createElement('div');
      list.className = 'df-options';
      list.setAttribute('role', 'radiogroup');
      list.setAttribute('aria-label', title);
      for (const [value, label] of items) {
        const row = document.createElement('label');
        row.className = 'df-radio';
        row.innerHTML = '<input type="radio"><span class="df-radio__box"></span><span class="df-radio__text"></span>';
        row.lastElementChild.textContent = label;
        const input = row.firstElementChild;
        input.name = 'widget-' + name;
        input.value = value;
        input.checked = state[name] === value;
        row.classList.toggle('is-on', input.checked);
        input.onchange = () => {
          list.querySelector('.is-on').classList.remove('is-on');
          row.classList.add('is-on');
          state[name] = value;
          render();
        };
        list.append(row);
      }
      options.append(heading, list);
  }
})();

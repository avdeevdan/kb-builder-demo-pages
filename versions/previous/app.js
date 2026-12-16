const sitePages = [
  { id: 1, name: 'Главная', home: true, layoutMode: 'Каталог баз знаний' },
  { id: 2, name: 'База знаний', layoutMode: 'База знаний', base: 'report' },
  { id: 3, name: 'Поиск в каталоге', layoutMode: 'Поиск' },
];

(function () {
  'use strict';

  const dpr = () => window.devicePixelRatio || 1;
  const $ = (id) => document.getElementById(id);
  /* Шапка: режим редактирования страницы сайта */
  const header = BuilderHeader.mount($('header'), {
    title: 'С чистого листа',
    mode: 'edit',
    onMode: mode => $('stage').classList.toggle('is-read', mode === 'read'),
    history: { undo: true, redo: false, reset: true, layout: true, preview: true },
    zoom: 100,
    revision: { date: '29 сен', editing: true, image: 'assets/avatar.png' },
    onClose: () => {
      if (header.mode === 'edit') header.setMode('read');
      return false;
    },
  });

  LeftSidebar.mount($('lsb'), {
    pages: sitePages,
    active: 1,
    onSelect: page => $('page').dispatchEvent(new CustomEvent('site-page', {detail: page})),
  });

  /* Доступны переходы и закрепление панели. */
  ['click', 'dblclick', 'mousedown', 'contextmenu', 'keydown'].forEach((t) =>
    $('lsb').addEventListener(t, (e) => {
      if (e.target.closest('.lsb__toggle') || (t === 'click' && e.target.closest('.lsb__page'))) return;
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
    scenarios: [
      { id: 'one', title: 'Сценарий 1' },
      { id: 'two', title: 'Сценарий 2' },
      { group: 'Виджеты', items: Object.entries(widgetTitles).map(([id, title]) => ({
        id, title,
      })) },
    ],
    onChange: ({ scenario }) => {
      const title = widgetTitles[scenario];
      $('app').hidden = Boolean(title);
      widgetScreen.hidden = !title;
      if (scenario === 'articles') {
        showArticles(widgetScreen, () => frame.select('one'));
      } else if (scenario === 'search') {
        showSearch(widgetScreen, () => frame.select('one'));
      } else if (scenario === 'navigation') {
        showNavigation(widgetScreen, () => frame.select('one'));
      } else {
        widgetScreen.textContent = title || '';
      }
    },
    value: { scenario: 'one' },
  });
})();

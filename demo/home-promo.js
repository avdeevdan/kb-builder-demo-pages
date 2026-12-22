function mountHomePromo(host, openAccounting) {
  const asset = 'assets/home-promo/';
  const products = [
    ['Отчетность', 'report', 'report'],
    ['Бухгалтерия', 'bu', 'accounting'],
    ['Все о компаниях', 'profile', 'companies'],
    ['Документооборот', 'docs', 'documents'],
    ['Заказы<br>и поставки (EDI)', '', 'edi'],
    ['Маркировка <br>и все госсистемы', '', 'marking'],
    ['Торги и закупки', 'trade', 'trade'],
    ['Электронная<br>подпись', '', 'signature'],
    ['CRM для продаж', 'crm', 'crm'],
    ['ОФД и онлайн кассы', 'trade', 'cloud-cash'],
    ['Маркетинг и репутация', '', 'marketing'],
    ['Управление бизнес-процессами', '', 'processes']
  ];
  const people = [
    ['Кадровый ЭДО', 'staff', 'hr-docs'],
    ['Зарплаты', 'staff', 'payroll'],
    ['Кадровый учет', 'staff', 'hr-records'],
    ['Корпоративный портал', 'my', 'handshake'],
    ['Учет рабочего <br>времени', '', 'time-tracking'],
    ['Вебинары <br>и коммуникации', '', 'webinars'],
    ['Управление задачами <br>и проектами', '', 'tasks'],
    ['Управление знаниями', 'space', 'knowledge']
  ];
  const services = [
    ['Контакт-центр', '', 'contact-center'],
    ['Удалённый доступ', '', 'remote-access'],
    ['Видеонаблюдение', '', 'surveillance'],
    ['Облачная телефония', '', 'telephony']
  ];
  const ideas = [
    ['Магазины', '', 153],
    ['Маркетплейсы', '', 146],
    ['Рестораны и кафе', 'presto', 227],
    ['Гостиницы и отели', 'hotel', 224],
    ['Салоны и сфера услуг', 'clients', 261],
    ['Управление франшизой', 'net', 245]
  ];

  function image(name, className = '') {
    return `<img class="${className}" src="${asset}${name}.svg" alt="" draggable="false">`;
  }

  function icon(name) {
    let markup;
    switch (name) {
      case 'marking':
        markup = '<span class="promo-marking"><i></i><i></i><i></i><i></i></span>';
        break;
      case 'trade':
        markup = `<i class="promo-trade-box"></i>${image('trade-base', 'promo-trade-base')}
          <i class="promo-trade-mask"></i>${image('trade-line', 'promo-trade-line-top')}${image('trade-line', 'promo-trade-line-bottom')}`;
        break;
      case 'handshake':
      case 'marketing':
        markup = ['stripe', 'finger-1', 'finger-2', 'finger-3', 'sleeve', 'top']
          .map(part => image(`${name}-${part}`, `promo-icon-${part}`)).join('');
        break;
      case 'time-tracking':
        markup = image('time-tracking') + '<i class="promo-clock-mark">&#xe982;</i>';
        break;
      default:
        markup = image(name);
    }
    return `<span class="promo-icon promo-icon--${name}" aria-hidden="true">${markup}</span>`;
  }

  function tag(value) {
    return value ? `<span class="promo-tag">${value}</span>` : '';
  }

  function tile([title, subtitle, symbol]) {
    const body = `${icon(symbol)}<span class="promo-caption"><span class="promo-title">${title}</span>${tag(subtitle)}</span>`;
    return symbol === 'accounting'
      ? `<button class="promo-tile" type="button" data-open-accounting>${body}</button>`
      : `<div class="promo-tile">${body}</div>`;
  }

  host.innerHTML = `
    <div class="home-promo__content">
      <div class="promo-products" aria-label="Продукты Saby">${products.map(tile).join('')}</div>
      <section class="promo-solutions">
        ${image('solutions-floor', 'promo-solutions__floor')}
        <div class="promo-solutions__art"><img src="${asset}solutions-person.png" alt=""></div>
        <h2>Готовые решения <span>для автоматизации бизнеса</span></h2>
        <ul class="promo-ideas">
          ${ideas.map(([title, subtitle, width]) => `<li style="--idea-width:${width}px">${title}${tag(subtitle)}</li>`).join('')}
        </ul>
      </section>
      <section class="promo-section">
        <h2>Персонал и коммуникации</h2>
        <div class="promo-services">${people.map(tile).join('')}</div>
      </section>
      <section class="promo-section">
        <h2>Сервис-деск и администрирование</h2>
        <div class="promo-services promo-services--desk">${services.map(tile).join('')}</div>
      </section>
      <div class="promo-cta">
        <section class="promo-cta__launch">
          <div class="promo-cta__art"><img src="${asset}launch-person.png" alt=""></div>
          <h2>Запустим Saby вместе${image('launch-arrow')}</h2>
          <p>Обучим работе, настроим участки учета, перенесем за вас данные из другой системы</p>
          <span class="promo-cta__label">Поехали →</span>
        </section>
        <section class="promo-cta__academy">
          <h2>Академия саби</h2>
          <p>Курсы и практикумы от экспертов для специалистов любого уровня</p>
          <span class="promo-cta__label">Выбрать курс →</span>
        </section>
      </div>
    </div>`;
  host.querySelector('[data-open-accounting]').addEventListener('click', openAccounting);
}
function createHomePromoStack(onBack) {
  const stack = document.createElement('div');
  stack.className = 'kb-child promo-stack';
  const actions = [
    ['Назад', 0xe9a9],
    ['Вертикальный стек', 0xeac3, ' promo-stack__layout-icon'],
    ['Выравнивание по горизонтали', 0xebc2, ' promo-stack__layout-icon'],
    ['Выравнивание по вертикали', 0xebc6, ' promo-stack__layout-icon'],
    ['Настройки стека', 0xe75d],
    ['Удалить стек', 0xeb72, ' tb__btn--delete'],
    ['Ещё', 0xeab4]
  ];
  stack.innerHTML = `
    <div class="tb tb--style-info promo-stack__tools" role="toolbar" aria-label="Стек" hidden>
      ${actions.map(([label, icon, variant = ''], index) =>
        `<button type="button" class="tb__btn${variant}" aria-label="${label}" ${index ? 'aria-disabled="true"' : ''}>
          <span class="tb__icon" aria-hidden="true">${String.fromCodePoint(icon)}</span>
        </button>`).join('')}
    </div>
    <section class="home-promo" aria-label="Каталог продуктов Saby"></section>`;
  stack.querySelector('button').addEventListener('click', event => {
    event.stopPropagation();
    onBack();
  });
  return stack;
}


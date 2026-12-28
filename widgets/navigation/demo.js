let navigationHost;
function showNavigation(screen, back) {
  if (!navigationHost) {
    navigationHost = document.createElement('div');
    navigationHost.className = 'navigation-host';
    createNavigationScreen(navigationHost.attachShadow({mode:'open'}), back);
  }
  screen.replaceChildren(navigationHost);
}

function navigationSizeExamples() {
  return [
    {title: 'Минимальная высота (от 31 px до бесконечности)', height: 31},
    {title: 'Промежуточная высота — 400 px', height: 400}
  ].map(({title, height}) => `
    <section class="navigation-sizes${height === 31 ? ' navigation-sizes--single-row' : ''}" style="--example-height:${height}px">
      <h2><strong>${title}</strong></h2>
      <h3>Минимальная ширина от 220 px до бесконечности</h3>
      <div class="kb navigation-size-example" style="--example-width:220px">
        <nav aria-label="Навигация, 220 × ${height} px" tabindex="0"></nav>
      </div>
      <div class="kb navigation-size-example" style="--example-width:max(220px, 50%)">
        <nav aria-label="Навигация до середины блока, высота ${height} px" tabindex="0"></nav>
      </div>
    </section>`).join('');
}

function createNavigationScreen(root, back, embedded) {
  return createWidgetDemo(root, back, {
    embedded,
    title: 'Навигация',
    hideAppearance: true,
    object: 'навигацию',
    defaults: {...navigationDefaults, minHeight: 62},
    actionTitle: 'Свернуть все разделы',
    sample: '<nav class="navigation-sample" aria-label="Навигация по базам знаний"></nav>',
    properties: `<span class="pe__label">Страница раздела</span><button type="button" class="choice" id="destination" data-page="2"></button>
          <label class="pe__label" for="pin">Фиксировать при скролле</label>
          <input id="pin" type="checkbox" checked>
          <span class="pe__label">Клик по папке</span><button type="button" class="choice" id="folder">Открывать папку</button>`,
    extraProperties: '<div class="pe__card properties"><label class="pe__label" for="collapseAdaptive">Сворачивать в адаптиве</label><input id="collapseAdaptive" type="checkbox" checked></div>',
    examples: embedded ? '' : navigationSizeExamples(),
    mount($, choice) {
      const content = embedded?.content || $('nav');
      const previews = [...root.querySelectorAll('.navigation-size-example nav')];
      const navigations = [content, ...previews];
      if (!embedded) {
        const catalogExample = {...knowledgeCatalog, currentKey: 'nav-0'};
        const trees = navigations.map(nav => mountNavigation(nav, catalogExample));
        for (const nav of previews) {
          nav.style.removeProperty('height');
          if (!nav.closest('.navigation-sizes--single-row')) showWidgetScrollShadows(nav);
        }
        let currentLayout = 'catalog';
        root.host.setNavigationLayout = layout => {
          if (layout === currentLayout) return;
          currentLayout = layout;
          content.classList.toggle('navigation-base-preview', layout === 'base');
          for (const tree of trees) {
            if (layout === 'results') tree.showResults(false);
            else tree.showCatalog(layout === 'base' ? accountingBase : catalogExample);
          }
          for (const nav of navigations) nav.scrollTop = 0;
        };
      }
      choice($('#folder'), ['Открывать папку','Только раскрывать']);
      return {
        content,
        update() {
          for (const nav of navigations) {
            nav.classList.toggle('pin', $('#pin').checked);
            nav.parentElement?.toggleAttribute('data-collapse-adaptive', $('#collapseAdaptive').checked);
          }
        },
        action() {
          for (const nav of embedded ? [content] : previews) {
            nav.querySelectorAll('button.kb-expand').forEach(toggle => {
              toggle.setAttribute('aria-expanded', false);
              toggle.ariaLabel = 'Развернуть раздел';
              toggle.parentElement.nextElementSibling.hidden = true;
            });
          }
        }
      };
    }
  });
}

let navigationHost;
function showNavigation(screen, back) {
  if (!navigationHost) {
    navigationHost = document.createElement('div');
    navigationHost.className = 'navigation-host';
    createNavigationScreen(navigationHost.attachShadow({mode:'open'}), back);
  }
  screen.replaceChildren(navigationHost);
}

function createNavigationScreen(root, back, embedded) {
  return createWidgetDemo(root, back, {
    embedded,
    title: 'Навигация',
    object: 'навигацию',
    defaults: {...navigationDefaults, minHeight: 88},
    actionTitle: 'Свернуть все разделы',
    sample: '<nav aria-label="Навигация по базам знаний"></nav>',
    properties: `<span class="pe__label">Где открыть базу</span><button type="button" class="choice" id="destination" data-page="2"></button>
          <label class="pe__label" for="pin">Закреплять выбранную строку</label>
          <input id="pin" type="checkbox" checked>
          <span class="pe__label">Клик по папке</span><button type="button" class="choice" id="folder">Открывать папку</button>`,
    examples: `<h2>Минимальная высота от 88px до 166px</h2>
    <p>Минимальная ширина от 220px до 319px</p>
    <div class="kb"><nav aria-label="Узкая навигация"></nav></div>`,
    mount($, choice) {
      const content = embedded?.content || $('nav');
      const preview = embedded?.content || $('.examples nav');
      if (!embedded) {
        mountNavigation(content, knowledgeCatalog);
        mountNavigation(preview, knowledgeCatalog);
      }
      choice($('#folder'), ['Открывать папку','Только раскрывать']);
      return {
        content,
        update: () => preview.classList.toggle('pin', $('#pin').checked),
        action() {
          preview.querySelectorAll('.kb-expand').forEach(toggle => {
            toggle.setAttribute('aria-expanded', false);
            toggle.ariaLabel = 'Развернуть раздел';
            toggle.parentElement.nextElementSibling.hidden = true;
          });
        }
      };
    }
  });
}

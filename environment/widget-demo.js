function createWidgetDemo(root, back, config) {
  const {defaults, embedded, maxWidth = 520} = config;
  const {minWidth = 220, maxHeight = Infinity} = defaults;
  const widthMax = Number.isFinite(maxWidth) ? maxWidth : '';
  root.innerHTML = `
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="vendor/ui-kit/components/button/button.css">
<link rel="stylesheet" href="vendor/ui-kit/components/toolbar/toolbar.css">
<link rel="stylesheet" href="demo/catalog.css">
<link rel="stylesheet" href="environment/widget-plus.css">
<link rel="stylesheet" href="widgets/navigation/property-editor.css">
<link rel="stylesheet" href="widgets/navigation/chips.css">
<link rel="stylesheet" href="widgets/navigation/navigation.css">
<link rel="stylesheet" href="widgets/navigation/tree.css">
<link rel="stylesheet" href="environment/widget-size.css">
${config.styles || ""}
<main class="stage${embedded ? ' embedded' : ''}">
  <section class="sample">
    <div class="kb selected">
      <div class="kb-tools tb tb--style-info" role="toolbar" aria-label="${config.title}">
        <button class="tb__btn" aria-label="Назад"><span class="tb__icon">&#xe9a9;</span></button>
        <button class="tb__btn" aria-label="Настройки"><span class="tb__icon">&#xe75d;</span></button>
        <button class="tb__btn" aria-label="Размер" ${embedded ? 'aria-haspopup="dialog"' : ''}><span class="tb__icon" aria-hidden="true">&#xE63E;</span></button>
        <button class="tb__btn tb__btn--delete" aria-label="Удалить"><span class="tb__icon">&#xeb72;</span></button>
        <button class="tb__btn" aria-label="Ещё" popovertarget="more"><span class="tb__icon">&#xeab4;</span></button>
      </div>
      <div class="kb-frame"><button type="button" class="wg__plus wg__plus--up" aria-label="Добавить виджет сверху"></button><button type="button" class="wg__plus wg__plus--left" aria-label="Добавить виджет слева"></button><button type="button" class="wg__plus wg__plus--down" aria-label="Добавить виджет снизу"></button><button type="button" class="wg__plus wg__plus--right" aria-label="Добавить виджет справа"></button></div>
      ${embedded ? '' : config.sample}
    </div>
    <button id="restore" hidden>Вернуть ${config.object}</button>
    <div id="more" popover><button id="widget-action">${config.actionTitle}</button></div>
  </section>
  <section class="settings">
    <form class="pe">
      <header class="pe__head">
        <button type="button" class="pe__back" aria-label="Назад">&#xEB9E;</button>
        <span class="pe__name pe__name--static">${config.title}</span>
        <div class="pe__cmds">
          <button type="reset" class="pe__reset" aria-label="Сбросить настройки">&#xe629;</button>
          <button type="button" disabled class="pe__done" aria-label="Применить">&#xe75e;</button>
          <button type="button" disabled class="pe__close" aria-label="Закрыть">&#xe66c;</button>
        </div>
      </header>
      <div class="pe__body">
        <div class="pe__card properties">
          ${config.properties}
        </div>
        ${config.extraProperties || ''}
        <div class="pe__card dimensions">
          <label class="pe__label" for="width">Ширина</label>
          <div class="pe__dim"><input id="width" name="width" class="pe__dim-value" type="number" min="${minWidth}" max="${widthMax}" readonly><button type="button" class="pe__dim-unit" data-axis="width"><span class="btn__caption">px</span></button></div>
          <button type="button" class="pe__arrow" aria-label="Размер виджета"></button>
          <label class="pe__label" for="height">Высота</label>
          <div class="pe__dim"><input id="height" name="height" class="pe__dim-value" type="number" min="${defaults.minHeight}" max="${Number.isFinite(maxHeight) ? maxHeight : ''}" readonly><button type="button" class="pe__dim-unit" data-axis="height"><span class="btn__caption">по контенту</span></button></div>
        </div>
          <svg width="0" height="0" style="position:absolute"><symbol id="i-pad-h" viewBox="0 0 12 12"><g fill="currentColor"><rect x="0" y="1" width="1" height="10" rx=".5"/><rect x="11" y="1" width="1" height="10" rx=".5"/></g><rect x="3.5" y="3.5" width="5" height="5" rx="1.5" fill="none" stroke="currentColor"/></symbol>                        <symbol id="i-pad-v" viewBox="0 0 12 12"><g fill="currentColor"><rect x="1" y="0" width="10" height="1" rx=".5"/><rect x="1" y="11" width="10" height="1" rx=".5"/></g><rect x="3.5" y="3.5" width="5" height="5" rx="1.5" fill="none" stroke="currentColor"/></symbol></svg>
        <div class="pe__card social-size__position" role="group" aria-labelledby="socialSizePositionTitle">
          <div class="pe__title" id="socialSizePositionTitle">Положение</div>
          <div class="pe__rows">
            <div class="pe__row">
              <span class="pe__label" id="socialSizeVerticalLabel">По вертикали</span>
              <button type="button" disabled class="position-value" aria-labelledby="socialSizeVerticalLabel socialSizeVerticalValue"><span class="btn__caption" id="socialSizeVerticalValue">По умолчанию</span></button>
            </div>
            <div class="pe__row">
              <span class="pe__label" id="socialSizeHorizontalLabel">По горизонтали</span>
              <button type="button" disabled class="position-value" aria-labelledby="socialSizeHorizontalLabel socialSizeHorizontalValue"><span class="btn__caption" id="socialSizeHorizontalValue">По умолчанию</span></button>
            </div>
          </div>
        </div>
        <div class="pe__card" id="widgetSpacing">
          <div class="pe__title">Отступы</div>
          <div class="social-size__spacing" id="socialSpacingGrid">
            <span class="pe__label">Внутренние</span>
            <div class="social-size__axes">
              <label class="pe__num" title="Слева / справа"><svg class="social-size__axis" width="12" height="12" aria-hidden="true"><use href="#i-pad-h"/></svg><input value="0" class="pe__num-value" name="paddingInline" aria-label="Внутренние слева / справа"></label>
              <label class="pe__num" title="Сверху / снизу"><svg class="social-size__axis" width="12" height="12" aria-hidden="true"><use href="#i-pad-v"/></svg><input value="0" class="pe__num-value" name="paddingBlock" aria-label="Внутренние сверху / снизу"></label>
            </div>
            <div class="social-size__sides" id="socialPaddingSides" hidden>
              <input value="0" class="social-size__side--top" name="paddingTop" inputmode="decimal" aria-label="Внутренний отступ сверху">
              <input value="0" class="social-size__side--left" name="paddingLeft" inputmode="decimal" aria-label="Внутренний отступ слева">
              <input value="0" class="social-size__side--right" name="paddingRight" inputmode="decimal" aria-label="Внутренний отступ справа">
              <input value="0" class="social-size__side--bottom" name="paddingBottom" inputmode="decimal" aria-label="Внутренний отступ снизу">
            </div>
            <button type="button" class="social-size__space-toggle" data-spacing="padding" aria-expanded="false" aria-controls="socialPaddingSides" aria-label="Внутренние отступы по сторонам">&#xEBCE;</button>
            <span class="pe__label">Внешние</span>
            <div class="social-size__axes">
              <label class="pe__num" title="Слева / справа"><svg class="social-size__axis" width="12" height="12" aria-hidden="true"><use href="#i-pad-h"/></svg><input value="0" class="pe__num-value" name="marginInline" aria-label="Внешние слева / справа"></label>
              <label class="pe__num" title="Сверху / снизу"><svg class="social-size__axis" width="12" height="12" aria-hidden="true"><use href="#i-pad-v"/></svg><input value="0" class="pe__num-value" name="marginBlock" aria-label="Внешние сверху / снизу"></label>
            </div>
            <div class="social-size__sides" id="socialMarginSides" hidden>
              <input value="0" class="social-size__side--top" name="marginTop" inputmode="decimal" aria-label="Внешний отступ сверху">
              <input value="0" class="social-size__side--left" name="marginLeft" inputmode="decimal" aria-label="Внешний отступ слева">
              <input value="0" class="social-size__side--right" name="marginRight" inputmode="decimal" aria-label="Внешний отступ справа">
              <input value="0" class="social-size__side--bottom" name="marginBottom" inputmode="decimal" aria-label="Внешний отступ снизу">
            </div>
            <button type="button" class="social-size__space-toggle" data-spacing="margin" aria-expanded="false" aria-controls="socialMarginSides" aria-label="Внешние отступы по сторонам">&#xEBCE;</button>
          </div>
        </div>
        <div class="pe__chips" ${config.hideAppearance ? 'hidden' : ''}>
          ${['Фон','Тень','Границы','Скругления'].map(name => '<button type="button" disabled class="chips chips--optional">'+name+'</button>').join('')}
        </div>
      </div>
    </form>
  </section>
  <section class="examples is-read">
    ${embedded ? '' : config.examples}
  </section>
</main>
  `;
  const $ = selector => root.querySelector(selector);
  const form = $('form');
  const header = form.querySelector('.pe__head');
  function liftSettings(rect, left = rect.left, top = rect.top) {
    form.popover = 'manual';
    form.showPopover();
    form.style.setProperty('--panel-scale', rect.width / form.getBoundingClientRect().width);
    const zoom = form.currentCSSZoom || 1;
    form.style.setProperty('--panel-x', left / zoom + 'px');
    form.style.setProperty('--panel-y', top / zoom + 'px');
  }
  let drag;
  header.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, .pe__cmds')) return;
    const rect = form.getBoundingClientRect();
    drag = {x:event.clientX, y:event.clientY, rect};
    header.setPointerCapture(event.pointerId);
  };
  header.onlostpointercapture = () => { drag = null; };
  header.onpointermove = event => {
    if (!drag || !header.hasPointerCapture(event.pointerId)) return;
    const {x, y, rect} = drag;
    const dx = event.clientX - x, dy = event.clientY - y;
    if (!form.matches(':popover-open')) {
      if (Math.hypot(dx, dy) < 3) return;
      // Верхний слой позволяет выйти за область прокрутки холста.
      liftSettings(rect);
    }
    const zoom = form.currentCSSZoom || 1;
    const left = Math.max(160 - rect.width, Math.min(innerWidth - 80, rect.left + dx));
    const top = Math.max(0, Math.min(innerHeight - 44, rect.top + dy));
    form.style.setProperty('--panel-x', left / zoom + 'px');
    form.style.setProperty('--panel-y', top / zoom + 'px');
  };
  for (const button of form.querySelectorAll('.choice, .position-value, .pe__dim-unit')) {
    button.classList.add('btn', 'btn--size-m', 'btn--link',
      button.matches('.pe__dim-unit') ? 'btn--style-label' : 'btn--style-link');
    if (button.matches('.position-value')) button.disabled = false;
  }
  const fields = form.elements;
  const widget = embedded?.widget || $('.sample .kb');
  const destination = $('#destination');
  if (destination) {
    const initialPage = Number(destination.dataset.page);
    destination.textContent = sitePages.find(page => page.id === initialPage).name;
    choice(destination, sitePages.map(page => page.name), config.selectPage && ((_, index) => {
      destination.dataset.page = sitePages[index].id;
      config.selectPage(sitePages[index].id);
    }));
    form.addEventListener('reset', () => {
      destination.dataset.page = initialPage;
      config.selectPage?.(initialPage);
    });
  }
  const instance = config.mount($, choice, embedded);
  const content = instance.content;
  fields.width.defaultValue = defaults.width;
  fields.height.defaultValue = defaults.height;
  function choice(trigger, values, onSelect) {
    const menu = document.createElement('div');
    menu.className = 'choices';
    menu.popover = 'auto';
    form.append(menu);
    trigger.popoverTargetElement = menu;
    const caption = trigger.querySelector('.btn__caption') || trigger;
    const initial = caption.textContent;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'dismiss';
    close.ariaLabel = 'Закрыть';
    close.innerHTML = '&#xe66c;';
    close.onclick = () => menu.hidePopover();
    for (const [index, value] of values.entries()) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'option';
      item.textContent = value;
      if (trigger === destination && !onSelect) item.setAttribute('aria-disabled', 'true');
      else item.onclick = () => {
        caption.textContent = value;
        onSelect?.(value, index);
        menu.hidePopover();
      };
      menu.append(item);
    }
    menu.append(close);
    menu.onbeforetoggle = event => {
      if (event.newState !== 'open') return;
      for (const item of menu.querySelectorAll('.option')) {
        item.ariaPressed = String(item.textContent === caption.textContent);
      }
      const rect = trigger.getBoundingClientRect();
      menu.style.left = rect.left - 30 + 'px';
      menu.style.top = rect.top + rect.height / 2 - 24 + 'px';
    };
    form.addEventListener('reset', () => caption.textContent = initial);
    return menu;
  }
  $('.stage').addEventListener('scroll', () => {
    form.querySelectorAll(':popover-open').forEach(menu => menu.hidePopover());
  });
  const spacing = [...form.querySelectorAll('[data-spacing]')];
  function restorePadding() {
    if (!embedded?.paddingTop) return;
    fields.paddingTop.defaultValue = embedded.paddingTop;
    const toggle = $('[data-spacing="padding"]');
    const sides = toggle.previousElementSibling;
    sides.hidden = false;
    sides.previousElementSibling.hidden = true;
    toggle.ariaExpanded = 'true';
  }
  restorePadding();
  for (const button of spacing) {
    button.onclick = () => {
      const sides = button.previousElementSibling;
      const axes = sides.previousElementSibling;
      const expand = sides.hidden;
      if (expand) {
        for (const input of sides.children) {
          input.value = axes.children[/Top|Bottom/.test(input.name) ? 1 : 0].querySelector('input').value;
        }
      }
      sides.hidden = !expand;
      axes.hidden = expand;
      button.ariaExpanded = String(expand);
      update();
    };
  }
  const initialWidth = (embedded?.search || embedded?.article) ? 'fill' : 'px';
  const initialHeight = config.initialHeightMode ?? 'auto';
  const modes = {width:initialWidth, height:initialHeight};
  const canResize = config.resizeEdges && !embedded;

  function resizeBounds() {
    const sample = widget.parentElement;
    const padding = getComputedStyle(sample);
    const margins = getComputedStyle(widget);
    const available = sample.clientWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight)
      - parseFloat(margins.marginLeft) - parseFloat(margins.marginRight);
    return {
      available,
      width: widget.offsetWidth,
      height: content.offsetHeight,
      left: parseFloat(widget.style.left) || 0
    };
  }

  function resizeInline(side, delta, bounds) {
    const {available, width, left} = bounds;
    const right = left + width;
    const limit = Math.min(maxWidth, side === 'left' ? right : available - left);
    const requested = width + (side === 'left' ? -delta : delta);
    const nextWidth = Math.round(Math.max(minWidth, Math.min(limit, requested)));
    widget.style.left = (side === 'left' ? right - nextWidth : left) + 'px';
    modes.width = 'px';
    fields.width.min = minWidth;
    fields.width.max = widthMax;
    fields.width.value = nextWidth;
    update();
  }

  function resizeEdge(side, delta, bounds) {
    if (side === 'down') {
      modes.height = 'px';
      fields.height.value = Math.min(maxHeight, Math.max(defaults.minHeight, Math.round(bounds.height + delta)));
      update();
    } else {
      resizeInline(side, delta, bounds);
    }
  }

  if (canResize) {
    for (const [side, label] of [['left', 'Изменить ширину слева'], ['right', 'Изменить ширину справа'], ['down', 'Изменить высоту снизу']]) {
      const vertical = side === 'down';
      const coordinate = vertical ? 'clientY' : 'clientX';
      const [backward, forward] = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
      const handle = widget.querySelector('.wg__plus--' + side);
      handle.className = 'widget-resize-handle widget-resize-handle--' + side;
      handle.ariaLabel = label;
      let drag;
      handle.onpointerdown = event => {
        if (event.button !== 0 || !event.isPrimary) return;
        const bounds = resizeBounds();
        drag = {
          ...bounds,
          start: event[coordinate],
          scale: widget.getBoundingClientRect().width / bounds.width
        };
        handle.setPointerCapture(event.pointerId);
      };
      handle.onpointermove = event => {
        if (drag && handle.hasPointerCapture(event.pointerId)) {
          const delta = event[coordinate] - drag.start;
          if (delta || widget.classList.contains('is-resizing')) {
            widget.classList.add('is-resizing');
            resizeEdge(side, delta / drag.scale, drag);
          }
        }
      };
      handle.onlostpointercapture = () => {
        drag = null;
        widget.classList.remove('is-resizing');
      };
      handle.onkeydown = event => {
        if (event.key !== backward && event.key !== forward) return;
        event.preventDefault();
        const step = event.shiftKey ? 10 : 1;
        resizeEdge(side, event.key === backward ? -step : step, resizeBounds());
      };
    }
  }

  function update() {
    const width = modes.width === 'fill' ? '100%' : modes.width === 'auto' ? 'max-content' :
      (fields.width.value || defaults.width) + (modes.width === 'percent' ? '%' : 'px');
    if (embedded?.setWidth) embedded.setWidth(width);
    else widget.style.width = width;
    content.style.height = modes.height === 'auto' ? 'auto' : fields.height.value + 'px';
    for (const button of spacing) {
      const prop = button.dataset.spacing;
      const target = prop === 'padding' ? content : widget;
      for (const side of ['Top','Right','Bottom','Left']) {
        const axis = /Top|Bottom/.test(side) ? 'Block' : 'Inline';
        const input = fields[prop + (button.ariaExpanded === 'true' ? side : axis)];
        target.style[prop + side] = Math.max(0, Number(input.value) || 0) + 'px';
      }
    }
    if (canResize && widget.style.left && widget.offsetWidth) {
      const {available, width, left} = resizeBounds();
      widget.style.left = Math.max(0, Math.min(left, available - width)) + 'px';
    }
    instance.update();
    for (const axis of ['width','height']) {
      const mode = modes[axis];
      for (const option of form.querySelectorAll(`.units[data-axis-name="${axis}"] button`)) {
        option.ariaPressed = String(option.dataset.mode === mode);
      }
      const input = fields[axis];
      input.dataset.mode = mode;
      input.readOnly = !form.classList.contains('sizing') || mode === 'auto' || mode === 'fill';
      input.nextElementSibling.querySelector(".btn__caption").textContent = {auto:'по контенту',fill:'заполнить',percent:'%',px:'px'}[mode];
      if (mode === 'auto' || mode === 'fill') input.value = axis === 'height' ? content.offsetHeight : widget.offsetWidth;
    }
  }
  function sizeEditor(open) {
    sizeButton.setAttribute('aria-expanded', String(open));
    form.classList.toggle('sizing', open);
    $('.pe__name').textContent = open ? 'Размер' : config.title;
    $('.pe__back').onclick = () => openSettings(false);
    update();
  }
  $('.pe__arrow').onclick = () => sizeEditor(!form.classList.contains('sizing'));
  for (const trigger of form.querySelectorAll('[data-axis]')) {
    const axis = trigger.dataset.axis;
    const menu = document.createElement('div');
    menu.className = 'units';
    menu.dataset.axisName = axis;
    menu.popover = 'auto';
    form.append(menu);
    trigger.popoverTargetElement = menu;
    menu.onbeforetoggle = () => {
      const rect = trigger.getBoundingClientRect();
      menu.style.left = rect.left + 'px';
      menu.style.top = rect.bottom + 'px';
    };
    const options = {px:'фиксированная (px)', auto:'по контенту (auto)'};
    if (axis === 'width') Object.assign(options,{percent:'относительная (%)',fill:'заполнить'});
    for (const [mode, title] of Object.entries(options)) {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'option';
      option.dataset.mode = mode;
      option.textContent = title;
      option.onclick = () => {
        const input = fields[axis];
        modes[axis] = mode;
        if (axis === 'width') {
          input.min = mode === 'percent' ? 1 : minWidth;
          input.max = mode === 'percent' ? 100 : widthMax;
          input.value = mode === 'percent' ? Math.round(widget.offsetWidth / (widget.parentElement.clientWidth - 80) * 100) : widget.offsetWidth;
        }
        menu.hidePopover();
        update();
      };
      menu.append(option);
    }
  }
  if (defaults.maxHeight) {
    for (const axis of ['width', 'height']) {
      const field = fields[axis];
      field.addEventListener('change', () => {
        if (modes[axis] !== 'px') return;
        const upper = field.max ? Number(field.max) : Infinity;
        field.value = Math.max(Number(field.min), Math.min(upper, Number(field.value)));
        update();
      });
    }
  }
  form.oninput = update;
  form.onsubmit = event => event.preventDefault();
  form.onreset = () => queueMicrotask(() => {
    restorePadding();
    modes.width = initialWidth;
    modes.height = initialHeight;
    if (canResize) widget.style.removeProperty('left');
    fields.width.min = minWidth;
    fields.width.max = widthMax;
    update();
  });
  $('.kb-tools [aria-label="Назад"]').onclick = back;
  const gear = $('.kb-tools [aria-label="Настройки"]');
  const sizeButton = $('.kb-tools [aria-label="Размер"]');
  const settings = $('.settings');
  function closeSettings() {
    form.removeAttribute('popover');
    form.style.removeProperty('--panel-scale');
    form.style.removeProperty('--panel-x');
    form.style.removeProperty('--panel-y');
    settings.hidden = true;
    gear.setAttribute('aria-expanded', 'false');
    sizeButton.setAttribute('aria-expanded', 'false');
    root.querySelectorAll(':popover-open').forEach(menu => menu.hidePopover());
  }
  if (embedded) {
    closeSettings();
    for (const button of form.querySelectorAll('.pe__done, .pe__close')) {
      button.disabled = false;
      button.onclick = closeSettings;
    }
    $('.tb__btn--delete').disabled = true;
  }
  function openSettings(directSize) {
    if (embedded) {
      settings.hidden = false;
      gear.setAttribute('aria-expanded', String(!directSize));
      settings.classList.toggle('direct-size', directSize);
      if (directSize) {
        const toolbar = sizeButton.closest('.kb-tools');
        settings.style.setProperty('--size-left', toolbar.offsetLeft + sizeButton.offsetLeft + 'px');
        settings.style.setProperty('--size-top', toolbar.offsetTop + toolbar.offsetHeight + 4 + 'px');
      }
    }
    sizeEditor(directSize);
    const page = embedded?.widget.closest('#page[data-phone]');
    if (page && !form.matches(':popover-open')) {
      const rect = form.getBoundingClientRect();
      const canvas = page.parentElement.getBoundingClientRect();
      const anchor = embedded.widget.getBoundingClientRect();
      const left = Math.max(canvas.left, Math.min(anchor.right + 6, canvas.right - rect.width - 8));
      const top = Math.max(canvas.top, Math.min(rect.top, canvas.bottom - rect.height - 8));
      liftSettings(rect, left, top);
    }
  }
  gear.onclick = () => openSettings(false);
  sizeButton.onclick = () => openSettings(true);
  settings.onkeydown = event => {
    if (embedded && event.key === 'Escape' && !root.querySelector(':popover-open:not(.pe)')) closeSettings();
  };
  $('.tb__btn--delete').onclick = () => {
    widget.hidden = true;
    $('#restore').hidden = false;
    form.hidden = true;
  };
  $('#restore').onclick = () => {
    widget.hidden = false;
    $('#restore').hidden = true;
    form.hidden = false;
  };
  $('#widget-action').onclick = () => {
    instance.action();
    $('#more').hidePopover();
  };
  new ResizeObserver(() => {
    if (content.offsetHeight && modes.height === 'auto') fields.height.value = content.offsetHeight;
  }).observe(content);
  update();
  return {closeSettings};
}

function showWidgetScrollShadows(scroller) {
  const frame = scroller.parentElement;
  function update() {
    const scrollable = !scroller.hasAttribute('data-empty');
    frame.classList.toggle('has-content-above', scrollable && scroller.scrollTop > 1);
    frame.classList.toggle('has-content-below',
      scrollable && scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop > 1);
  }
  scroller.addEventListener('scroll', update, {passive: true});
  const observer = new ResizeObserver(update);
  observer.observe(scroller);
  for (const child of scroller.children) observer.observe(child);
  new MutationObserver(update).observe(scroller, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'data-empty']
  });
  update();
}

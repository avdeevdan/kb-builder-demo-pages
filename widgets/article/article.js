const articleDefaults = Object.freeze({width: 960, height: 460, minHeight: 48});

function mountArticle(root, catalog) {
  if (catalog.article) {
    root.innerHTML = catalog.article + '<p hidden role="status">Ничего не найдено</p>';
    const article = root.querySelector('article');
    const text = article.textContent.replace(/\s+/g, ' ').toLowerCase();
    return {
      select(key) {
        if (key === catalog.currentKey) root.scrollTop = 0;
      },
      filter(query) {
        article.hidden = !text.includes(query);
        root.querySelector('[role="status"]').hidden = !article.hidden;
      },
      setView
    };
  }
  root.innerHTML = `<h1></h1>
    <div class="kb-grid kb-groups"></div>
    <div class="kb-grid kb-bases"></div>
    <p hidden role="status">Ничего не найдено</p>`;
  const { title, groups, bases } = catalog;
  root.querySelector('h1').textContent = title;

  function icon({ dark, blue }) {
    return `<svg viewBox="0 0 100 100" fill="none" stroke="#333" stroke-width="4.5" aria-hidden="true">
      <path d="${dark}"/><path d="${blue}" stroke="#078ef1" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>`;
  }

  for (const [index, item] of [...bases, ...groups].entries()) {
    const children = item.children || [];
    const key = `item-${index}`;
    const links = children.map((name, i) =>
      `<button data-key="${key}-${i}">${i ? '•' : '›'}  ${name}</button>`).join('');
    const grid = root.querySelector(item.blue ? '.kb-bases' : '.kb-groups');
    grid.insertAdjacentHTML('beforeend', item.blue
      ? `<button data-key="${key}">${icon(item)}<span>${item.title}</span></button>`
      : `<div style="--tint:${item.tint}"><button data-key="${key}"><span>${item.title}</span></button>${links}</div>`);
  }

  function select(key) {
    root.querySelector('.active')?.classList.remove('active');
    if (key) root.querySelector(`[data-key="${key}"]`)?.classList.add('active');
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (button) select(button.dataset.key);
  });
  function filter(query) {
    const cards = [...root.querySelectorAll('.kb-grid > *')];
    cards.forEach(card => card.hidden = !card.textContent.toLowerCase().includes(query));
    root.querySelector('p').hidden = cards.some(card => !card.hidden);
  }
  function setView(view) {
    root.dataset.view = view;
  }
  return {filter, select, setView};
}

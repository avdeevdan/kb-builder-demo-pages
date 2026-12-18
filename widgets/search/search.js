const searchDefaults = Object.freeze({
  minWidth: 140,
  placeholder: 'Поиск по базе знаний',
  width: 460,
  height: 46,
  minHeight: 46
});

function mountSearch(host, onQuery = () => {}, onSubmit) {
  host.innerHTML = '<label><i aria-hidden="true"></i><input type="search" aria-label="Поиск по базе знаний"></label>';
  const input = host.querySelector('input');
  function configure({placeholder}) {
    input.placeholder = placeholder;
  }
  configure(searchDefaults);
  input.oninput = () => onQuery(input.value.trim().toLowerCase());
  if (onSubmit) {
    host.querySelector('i').remove();
    host.insertAdjacentHTML('beforeend', '<button type="button" class="search-submit" aria-label="Найти"></button>');
    host.querySelector('.search-submit').onclick = () => onSubmit(input.value);
    input.onkeydown = event => {
      if (event.key !== 'Enter' || event.isComposing) return;
      event.preventDefault();
      onSubmit(input.value);
    };
  }
  return {
    configure,
    clear() {
      input.value = '';
      onQuery('');
    }
  };
}

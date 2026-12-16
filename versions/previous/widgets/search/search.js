const searchDefaults = Object.freeze({
  placeholder: 'Поиск по базе знаний',
  width: 480,
  height: 48,
  minHeight: 48
});

function mountSearch(host, onQuery = () => {}) {
  host.innerHTML = '<label><i class="g g--20" aria-hidden="true">&#xEAA7;</i><input type="search" aria-label="Поиск по базе знаний"></label>';
  const input = host.querySelector('input');
  function configure({placeholder}) {
    input.placeholder = placeholder;
  }
  configure(searchDefaults);
  input.oninput = () => onQuery(input.value.trim().toLowerCase());
  return {
    configure,
    clear() {
      input.value = '';
      onQuery('');
    }
  };
}

// Filters the list of works by the URL (?linguagem=). Without it, the whole list stays visible.
(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('.work'));
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var status = document.getElementById('status');
  var requested = new URLSearchParams(location.search).get('linguagem') || '';
  var exists = items.some(function (item) { return item.dataset.language === requested; });
  var active = exists ? requested : '';
  var visible = 0;

  items.forEach(function (item) {
    item.hidden = active !== '' && item.dataset.language !== active;
    if (!item.hidden) visible += 1;
  });
  links.forEach(function (link) {
    if (link.dataset.filter === active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });

  if (active !== '') {
    status.textContent = 'Mostrando ' + visible + ' de ' + items.length + ' trabalhos em ' + active + '.';
  } else if (requested !== '') {
    status.textContent = 'Nenhum trabalho em ' + requested + '; mostrando todos.';
  }
})();

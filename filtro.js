// Filtro da lista de trabalhos pela URL (?linguagem=). Sem ele, a lista inteira continua visível.
(function () {
  'use strict';

  var itens = Array.prototype.slice.call(document.querySelectorAll('.trabalho'));
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-filtro]'));
  var situacao = document.getElementById('situacao');
  var pedida = new URLSearchParams(location.search).get('linguagem') || '';
  var existe = itens.some(function (item) { return item.dataset.linguagem === pedida; });
  var ativa = existe ? pedida : '';
  var visiveis = 0;

  itens.forEach(function (item) {
    item.hidden = ativa !== '' && item.dataset.linguagem !== ativa;
    if (!item.hidden) visiveis += 1;
  });
  links.forEach(function (link) {
    if (link.dataset.filtro === ativa) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });

  if (ativa !== '') {
    situacao.textContent = 'Mostrando ' + visiveis + ' de ' + itens.length + ' trabalhos em ' + ativa + '.';
  } else if (pedida !== '') {
    situacao.textContent = 'Nenhum trabalho em ' + pedida + '; mostrando todos.';
  }
})();

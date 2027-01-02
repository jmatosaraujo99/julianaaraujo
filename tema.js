/* Fundo claro ou escuro (02/01/2027). Carregado no <head>, sem defer, para a
   página já abrir com o fundo escolhido. O escuro é o de origem; a escolha fica
   neste navegador (localStorage "ja-tema", a mesma chave da página inicial).
   O botão é qualquer elemento com data-tema-bt; as cores estão em tokens.css. */
(function () {
  var h = document.documentElement, CHAVE = 'ja-tema';
  function aplicar(tema) {
    if (tema === 'claro') h.setAttribute('data-tema', 'claro'); else h.removeAttribute('data-tema');
    var rotulo = tema === 'claro' ? 'Mudar para fundo escuro' : 'Mudar para fundo claro';
    document.querySelectorAll('[data-tema-bt]').forEach(function (b) { b.setAttribute('aria-label', rotulo); b.title = rotulo; });
  }
  try { aplicar(localStorage.getItem(CHAVE)); } catch (e) {}
  document.addEventListener('DOMContentLoaded', function () { aplicar(h.getAttribute('data-tema')); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tema-bt]');
    if (!b) return;
    var novo = h.getAttribute('data-tema') === 'claro' ? 'escuro' : 'claro';
    aplicar(novo);
    try { localStorage.setItem(CHAVE, novo); } catch (e2) {}
  });
})();

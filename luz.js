/* Luz que segue o cursor, igual à da página inicial (30/12/2026).
   Só com rato ou touchpad; ao mudar de página continua acesa onde o rato ficou. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var luz = document.createElement('div');
  luz.className = 'ja-luz';
  luz.setAttribute('aria-hidden', 'true');
  document.body.appendChild(luz);
  var x = 0, y = 0, lx = 0, ly = 0, anda = 0;
  function poe() { luz.style.transform = 'translate3d(' + lx + 'px,' + ly + 'px,0)'; }
  function passo() {
    lx += (x - lx) * 0.08; ly += (y - ly) * 0.08; poe();
    anda = Math.abs(x - lx) + Math.abs(y - ly) > 0.5 ? requestAnimationFrame(passo) : 0;
  }
  try {
    var g = (sessionStorage.getItem('ja-luz') || '').split(',');
    if (g.length === 2) {
      x = lx = +g[0]; y = ly = +g[1];
      luz.style.transition = 'none'; poe(); luz.setAttribute('data-acesa', '');
      requestAnimationFrame(function () { requestAnimationFrame(function () { luz.style.transition = ''; }); });
    }
  } catch (e) {}
  window.addEventListener('pointermove', function (e) {
    x = e.clientX; y = e.clientY;
    if (!luz.hasAttribute('data-acesa')) { lx = x; ly = y; luz.setAttribute('data-acesa', ''); }
    if (!anda) anda = requestAnimationFrame(passo);
  }, { passive: true });
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) luz.removeAttribute('data-acesa'); });
  window.addEventListener('pagehide', function () {
    try {
      if (luz.hasAttribute('data-acesa')) sessionStorage.setItem('ja-luz', Math.round(x) + ',' + Math.round(y));
      else sessionStorage.removeItem('ja-luz');
    } catch (e) {}
  });
})();

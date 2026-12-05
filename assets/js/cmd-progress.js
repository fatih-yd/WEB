/* CMD: sayfa kaydirma ilerleme cubugu (header altinda, soldan saga dolar) */
(function () {
  var header = document.querySelector('.cmd-header');
  if (!header) { return; }
  var bar = document.createElement('div');
  bar.className = 'cmd-progress';
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', 'Sayfa okuma ilerlemesi');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  var fill = document.createElement('span');
  bar.appendChild(fill);
  header.appendChild(bar);

  var wrap = header.parentNode;
  var holder = header.offsetHeight;
  var ticking = false;
  function update() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
    fill.style.transform = 'scaleX(' + ratio + ')';
    bar.setAttribute('aria-valuenow', Math.round(ratio * 100));
    /* header sabitlenince icerik yukari sicramasin */
    if (wrap) { wrap.style.paddingTop = header.classList.contains('navbar-fixed') ? holder + 'px' : ''; }
    ticking = false;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { if (!header.classList.contains('navbar-fixed')) { holder = header.offsetHeight; } onScroll(); });
  update();
})();

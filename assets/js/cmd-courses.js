/* CMD: kurs listesini kategoriye gore filtreler */
(function () {
  var buttons = document.querySelectorAll('.cmd-filter button');
  var cards = document.querySelectorAll('.cmd-course');
  if (!buttons.length) { return; }
  function apply(cat) {
    cards.forEach(function (c) { c.style.display = (cat === 'all' || c.getAttribute('data-cat') === cat) ? '' : 'none'; });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-filter') === cat;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on);
    });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
  var m = location.hash.match(/^#(web|python|mobil|diller|gomulu)$/);
  apply(m ? m[1] : 'all');
})();

/* CMD: duyuru modalini butonun data-* bilgileriyle doldurur */
(function () {
  var modal = document.getElementById('cmdAnnModal');
  if (!modal) { return; }
  var names = { pdf: 'PDF belgesi', word: 'Word belgesi', image: 'Resim dosyası' };
  var icons = { pdf: 'fa-file-pdf', word: 'fa-file-word', image: 'fa-file-image' };
  modal.addEventListener('show.bs.modal', function (e) {
    var b = e.relatedTarget; if (!b) { return; }
    document.getElementById('cmdAnnTitle').textContent = b.getAttribute('data-title');
    document.getElementById('cmdAnnDate').textContent = b.getAttribute('data-date');
    document.getElementById('cmdAnnCat').textContent = b.getAttribute('data-cat');
    document.getElementById('cmdAnnBody').textContent = b.getAttribute('data-body');
    var img = document.getElementById('cmdAnnImg');
    img.src = b.getAttribute('data-img'); img.alt = b.getAttribute('data-title') + ' görseli';
    var ul = document.getElementById('cmdAnnFiles'); ul.innerHTML = '';
    (b.getAttribute('data-files') || '').split(';').forEach(function (f) {
      if (!f) { return; }
      var p = f.split('|'), li = document.createElement('li');
      li.innerHTML = '<a href="#" onclick="return false"><i class="fa-solid ' + (icons[p[0]] || 'fa-file') + '" aria-hidden="true"></i> ' + p[1] + ' <small>(' + (names[p[0]] || 'Dosya') + ')</small></a>';
      ul.appendChild(li);
    });
  });
})();

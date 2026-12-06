/* CMD Yonetim Paneli: veriler yalnizca tarayicida (localStorage) tutulur, sunucuya gonderilmez */
(function () {
  var page = document.body.getAttribute('data-page');
  var ANN = 'cmd_announcements', CRS = 'cmd_courses';
  var seedAnn = [
    { t: 'Yeni Kurslar Yayında: STM32 ve Raspberry Pi', c: 'Yeni Kurs', d: '2026-12-05', files: ['Kurs-Mufredati.pdf', 'Kayit-Rehberi.docx'] },
    { t: 'CMD Kodlama Maratonu Kayıtları Başladı', c: 'Etkinlik', d: '2026-11-28', files: ['Maraton-Kurallari.pdf', 'Maraton-Afisi.png'] },
    { t: 'Kasım Ayına Özel %30 İndirim Fırsatı', c: 'Kampanya', d: '2026-11-20', files: ['Kampanya-Sartlari.pdf'] },
    { t: 'Yeni Eğitmenlerimiz Kadromuza Katıldı', c: 'Eğitmen', d: '2026-11-12', files: ['Egitmen-Tanitim.docx'] },
    { t: 'Platformumuzda Yeni Arayüz ve Mobil Uyumluluk', c: 'Güncelleme', d: '2026-11-03', files: ['Yeni-Arayuz.png', 'Surum-Notlari.pdf'] }
  ];
  var seedCrs = [
    { t: 'Modern JavaScript: Temelden İleriye', c: 'Web Geliştirme', p: 1890, e: 'Burak Demir' },
    { t: 'Python ile Programlamaya Giriş', c: 'Python ve Veri', p: 1290, e: 'Elif Kaya' },
    { t: 'Flutter ile Mobil Uygulama Geliştirme', c: 'Mobil Uygulama', p: 2390, e: 'Zeynep Arslan' },
    { t: 'ESP32 ile IoT Projeleri', c: 'Gömülü Sistemler', p: 1990, e: 'Arjun Mehta' }
  ];
  function load(k, seed) { try { var v = JSON.parse(localStorage.getItem(k)); if (Array.isArray(v)) { return v; } } catch (e) {} localStorage.setItem(k, JSON.stringify(seed)); return seed.slice(); }
  function save(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function fmt(d) { var p = d.split('-'); var m = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']; return p.length === 3 ? parseInt(p[2], 10) + ' ' + m[parseInt(p[1], 10) - 1] + ' ' + p[0] : d; }
  function toast(msg) { var t = document.getElementById('adToast'); if (!t) { return; } t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2600); }

  var anns = load(ANN, seedAnn), crs = load(CRS, seedCrs);
  anns.sort(function (a, b) { return b.d.localeCompare(a.d); });

  function annRows(del) {
    return anns.map(function (a, i) {
      var f = (a.files || []).map(function (x) { return '<span class="ad-chip">' + esc(x) + '</span>'; }).join('');
      return '<tr><td>' + esc(a.t) + '<small>' + esc(a.c) + '</small></td><td>' + fmt(a.d) + '</td><td>' + (f || '-') + '</td>' + (del ? '<td><button class="ad-btn del" data-i="' + i + '" aria-label="' + esc(a.t) + ' duyurusunu sil">Sil</button></td>' : '') + '</tr>';
    }).join('') || '<tr><td colspan="4">Henüz duyuru yok.</td></tr>';
  }
  function crsRows(del) {
    return crs.map(function (c, i) {
      return '<tr><td>' + esc(c.t) + '<small>' + esc(c.c) + '</small></td><td>' + esc(c.e) + '</td><td>₺' + Number(c.p).toLocaleString('tr-TR') + '</td>' + (del ? '<td><button class="ad-btn del" data-i="' + i + '" aria-label="' + esc(c.t) + ' kursunu sil">Sil</button></td>' : '') + '</tr>';
    }).join('') || '<tr><td colspan="4">Henüz kurs yok.</td></tr>';
  }
  function $(s) { return document.querySelector(s); }

  if (page === 'dash') {
    $('#stAnn').textContent = anns.length; $('#stCrs').textContent = crs.length;
    $('#annBody').innerHTML = annRows(false);
  }

  if (page === 'ann') {
    var render = function () { $('#annBody').innerHTML = annRows(true); };
    render();
    $('#annBody').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) { return; } anns.splice(+b.getAttribute('data-i'), 1); save(ANN, anns); render(); toast('Duyuru silindi.'); });
    var rules = { pdf: [/\.pdf$/i, 'Yalnızca PDF dosyası seçin.'], word: [/\.docx?$/i, 'Yalnızca Word (.doc, .docx) dosyası seçin.'], img: [/\.(png|jpe?g|gif|webp)$/i, 'Yalnızca resim dosyası seçin.'] };
    var ok = function (id) { var inp = $('#f_' + id), er = $('#e_' + id); er.textContent = ''; var f = inp.files[0]; if (!f) { return true; } if (!rules[id][0].test(f.name)) { er.textContent = rules[id][1]; return false; } if (f.size > 5 * 1024 * 1024) { er.textContent = 'Dosya 5 MB\'tan büyük olamaz.'; return false; } return true; };
    ['pdf', 'word', 'img'].forEach(function (id) { $('#f_' + id).addEventListener('change', function () { ok(id); }); });
    $('#annForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target; if (!f.checkValidity()) { f.reportValidity(); return; }
      if (!(ok('pdf') & ok('word') & ok('img'))) { return; }
      var files = []; ['pdf', 'word', 'img'].forEach(function (id) { var x = $('#f_' + id).files[0]; if (x) { files.push(x.name); } });
      anns.push({ t: f.title.value.trim(), c: f.cat.value, d: f.date.value, body: f.body.value.trim(), files: files });
      anns.sort(function (a, b) { return b.d.localeCompare(a.d); });
      save(ANN, anns); render(); f.reset(); f.date.value = new Date().toISOString().slice(0, 10);
      toast('Duyuru yayınlandı (demo: yalnızca bu tarayıcıda saklanır).');
    });
    $('#annForm').date.value = new Date().toISOString().slice(0, 10);
  }

  if (page === 'crs') {
    var renderC = function () { $('#crsBody').innerHTML = crsRows(true); };
    renderC();
    $('#crsBody').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) { return; } crs.splice(+b.getAttribute('data-i'), 1); save(CRS, crs); renderC(); toast('Kurs silindi.'); });
    $('#crsForm').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target; if (!f.checkValidity()) { f.reportValidity(); return; }
      crs.push({ t: f.title.value.trim(), c: f.cat.value, p: +f.price.value, e: f.teacher.value.trim() });
      save(CRS, crs); renderC(); f.reset(); toast('Kurs eklendi (demo: yalnızca bu tarayıcıda saklanır).');
    });
  }

  if (page === 'login') {
    $('#loginForm').addEventListener('submit', function (e) { e.preventDefault(); var f = e.target; if (!f.checkValidity()) { f.reportValidity(); return; } location.href = 'admin.html'; });
  }
})();

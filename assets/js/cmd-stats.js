/* CMD: Rakamlarla CMD sayfasi - sayaclar ve Chart.js grafikleri */
(function () {
  /* Sayac animasyonu */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el) {
    var end = +el.getAttribute('data-count'), dur = 1400, t0 = null;
    if (reduce) { el.textContent = end.toLocaleString('tr-TR'); return; }
    function step(t) { if (!t0) { t0 = t; } var p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('tr-TR'); if (p < 1) { requestAnimationFrame(step); } }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { count(e.target); io.unobserve(e.target); } }); }, { threshold: .4 });
    counters.forEach(function (c) { io.observe(c); });
  } else { counters.forEach(count); }

  if (!window.Chart) { return; }
  var C = ['#7c3aed', '#a78bfa', '#6366f1', '#38bdf8', '#f472b6', '#fbbf24'];
  Chart.defaults.color = '#c5cde6';
  Chart.defaults.font.family = "'Lexend', sans-serif";
  Chart.defaults.borderColor = 'rgba(167,139,250,.15)';
  if (reduce) { Chart.defaults.animation = false; }
  function mk(id, cfg) { var el = document.getElementById(id); if (el) { return new Chart(el, cfg); } }

  mk('chYillar', { type: 'line', data: { labels: ['2021', '2022', '2023', '2024', '2025', '2026'], datasets: [{ label: 'Kayıtlı öğrenci', data: [850, 2100, 4300, 7200, 10100, 12480], borderColor: C[1], backgroundColor: 'rgba(124,58,237,.25)', fill: true, tension: .35, pointRadius: 5, pointBackgroundColor: '#fff' }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });

  mk('chKategori', { type: 'doughnut', data: { labels: ['Web Geliştirme', 'Python ve Veri', 'Mobil Uygulama', 'Programlama Dilleri', 'Gömülü Sistemler'], datasets: [{ data: [32, 24, 18, 14, 12], backgroundColor: C.slice(0, 5), borderColor: '#0d1530', borderWidth: 3 }] }, options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return ' ' + c.label + ': %' + c.parsed; } } } } } });

  mk('chAylik', { type: 'bar', data: { labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], datasets: [{ label: 'Yeni kayıt', data: [610, 540, 720, 690, 760, 810, 880, 930, 1240, 1390, 1180, 730], backgroundColor: C[0], borderRadius: 8 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });

  mk('chPuan', { type: 'bar', data: { labels: ['Web', 'Python', 'Mobil', 'Diller', 'Gömülü'], datasets: [{ label: 'Ortalama puan (5 üzerinden)', data: [4.8, 4.9, 4.8, 4.8, 4.8], backgroundColor: [C[0], C[1], C[2], C[3], C[4]], borderRadius: 8 }] }, options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { min: 4, max: 5 } } } });

  mk('chSeviye', { type: 'pie', data: { labels: ['Başlangıç', 'Orta', 'İleri'], datasets: [{ data: [55, 33, 12], backgroundColor: [C[0], C[3], C[4]], borderColor: '#0d1530', borderWidth: 3 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return ' ' + c.label + ': %' + c.parsed; } } } } } });

  mk('chTamamlama', { type: 'radar', data: { labels: ['Memnuniyet', 'Tamamlama', 'Tavsiye', 'Proje teslimi', 'Destek hızı'], datasets: [{ label: 'CMD', data: [92, 96, 89, 84, 90], borderColor: C[1], backgroundColor: 'rgba(167,139,250,.25)', pointBackgroundColor: '#fff' }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { min: 50, max: 100, angleLines: { color: 'rgba(167,139,250,.15)' }, pointLabels: { color: '#c5cde6' }, ticks: { backdropColor: 'transparent', color: '#8f9bc4' } } } } });
})();

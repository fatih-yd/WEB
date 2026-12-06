/* CMD: kurs detay sayfasi - ?kurs=js|python|flutter|esp32 */
(function () {
  var K = {
    js: {
      cat: 'Web Geliştirme', title: 'Modern JavaScript: Temelden İleriye', price: '1.890', old: '2.490',
      lessons: 40, hours: 18, level: 'Başlangıç - Orta', rating: '4.8', reviews: 276, seats: 120,
      images: ['2.jpg', '1.jpg', '4.jpg'],
      desc: 'Bu kursta JavaScript\'i değişkenlerden asenkron programlamaya kadar gerçek projelerle öğrenirsin. Her bölümün sonunda küçük bir uygulama geliştirir, kursun sonunda portfolyonda kullanabileceğin bir proje ortaya çıkarırsın.',
      learn: ['Değişkenler, fonksiyonlar ve veri yapıları', 'DOM ile sayfaları dinamik hale getirme', 'ES6+ özellikleri ve modüller', 'Promise, async/await ve API kullanımı', 'Hata ayıklama ve temiz kod yazma', 'Final projesi: görev yönetim uygulaması'],
      modules: [['Giriş ve Temeller', 'Kurulum, değişkenler, koşullar ve döngüler.'], ['Fonksiyonlar ve Nesneler', 'Fonksiyonlar, diziler, nesneler ve ES6 özellikleri.'], ['DOM ve Olaylar', 'Sayfa elemanlarını seçme, olay dinleme ve form işlemleri.'], ['Asenkron JavaScript', 'Promise, async/await ve fetch ile API kullanımı.'], ['Final Projesi', 'Öğrendiklerini birleştirip yayınlanabilir bir uygulama geliştir.']],
      ins: ['Burak Demir', 'Kıdemli Web Geliştirici', '3.jpg', 'Burak Demir, 10 yılı aşkın süredir web uygulamaları geliştiriyor ve modern JavaScript eğitimleri veriyor.']
    },
    python: {
      cat: 'Python ve Veri', title: 'Python ile Programlamaya Giriş', price: '1.290', old: '1.790',
      lessons: 30, hours: 14, level: 'Başlangıç', rating: '4.9', reviews: 402, seats: 200,
      images: ['3.jpg', '5.jpg', '2.jpg'],
      desc: 'Hiç kod yazmadıysan bile sorun değil. Python\'ın temellerini adım adım, küçük projelerle öğrenir; fonksiyonlar, dosya işlemleri ve modüllerle kendi programlarını yazmaya başlarsın.',
      learn: ['Değişkenler, veri türleri ve operatörler', 'Koşullar, döngüler ve fonksiyonlar', 'Liste, sözlük ve küme yapıları', 'Dosya okuma/yazma ve hata yönetimi', 'Modüller ve paketler', 'Final projesi: kişisel harcama takip uygulaması'],
      modules: [['Python\'a Giriş', 'Kurulum, ilk program ve temel veri türleri.'], ['Kontrol Akışı', 'Koşullar ve döngülerle karar verme.'], ['Fonksiyonlar ve Veri Yapıları', 'Fonksiyon yazma, liste ve sözlükler.'], ['Dosyalar ve Modüller', 'Dosya işlemleri, hata yakalama ve paket kullanımı.'], ['Final Projesi', 'Küçük bir uygulama geliştir ve paylaş.']],
      ins: ['Elif Kaya', 'Veri Bilimci ve Eğitmen', '2.jpg', 'Elif Kaya, veri analizi ve Python alanında çalışıyor; başlangıç seviyesinde yüzlerce öğrenciye eğitim verdi.']
    },
    flutter: {
      cat: 'Mobil Uygulama', title: 'Flutter ile Mobil Uygulama Geliştirme', price: '2.390', old: '2.990',
      lessons: 38, hours: 21, level: 'Orta', rating: '4.9', reviews: 221, seats: 100,
      images: ['5.jpg', '6.jpg', '3.jpg'],
      desc: 'Flutter ve Dart ile tek bir kod tabanından hem Android hem iOS için modern uygulamalar geliştirmeyi öğrenirsin. Arayüz tasarımından API bağlantısına kadar tüm süreci uygulamalı işlersin.',
      learn: ['Dart dilinin temelleri', 'Widget yapısı ve arayüz tasarımı', 'Durum yönetimi', 'API ile veri alma ve gösterme', 'Yerel veri saklama', 'Final projesi: mağazada yayınlanabilir uygulama'],
      modules: [['Dart ve Flutter Temelleri', 'Dart dili, proje yapısı ve ilk uygulama.'], ['Widget\'lar ve Arayüz', 'Düzenler, listeler ve özel bileşenler.'], ['Durum Yönetimi', 'Uygulama içi veri akışını doğru yönetme.'], ['API ve Veri', 'İnternetten veri çekme ve yerel depolama.'], ['Yayınlama', 'Uygulamayı Google Play ve App Store için hazırlama.']],
      ins: ['Zeynep Arslan', 'Mobil Uygulama Geliştirici', '4.jpg', 'Zeynep Arslan, çok sayıda mobil uygulamayı mağazalarda yayınlamış deneyimli bir geliştirici.']
    },
    esp32: {
      cat: 'Gömülü Sistemler', title: 'ESP32 ile IoT Projeleri', price: '1.990', old: '2.490',
      lessons: 32, hours: 16, level: 'Başlangıç - Orta', rating: '4.9', reviews: 254, seats: 80,
      images: ['6.jpg', '4.jpg', '1.jpg'],
      desc: 'ESP32 ile Wi-Fi ve Bluetooth üzerinden haberleşen akıllı cihazlar geliştirirsin. Sensör okuma, uzaktan kontrol ve veriyi internete gönderme gibi gerçek IoT senaryolarını uygularsın.',
      learn: ['ESP32 mimarisi ve geliştirme ortamı', 'Sensör ve çıkış kontrolü', 'Wi-Fi ile web sunucusu kurma', 'MQTT ile veri gönderme', 'Bluetooth ile telefon bağlantısı', 'Final projesi: akıllı ev kontrol paneli'],
      modules: [['ESP32\'ye Giriş', 'Kart tanıtımı, kurulum ve ilk program.'], ['Sensörler ve Çıkışlar', 'Dijital/analog okuma, LED ve röle kontrolü.'], ['Wi-Fi ve Web Sunucusu', 'Cihazı ağa bağlama ve tarayıcıdan kontrol.'], ['MQTT ve Bulut', 'Veriyi internete gönderme ve izleme.'], ['Final Projesi', 'Akıllı ev kontrol paneli geliştirme.']],
      ins: ['Arjun Mehta', 'Gömülü Sistemler Mühendisi', 'arjun-mehta.jpg', 'Arjun Mehta, IoT ve gömülü sistemler alanında çalışan bir mühendis ve eğitmendir.']
    }
  };
  var id = (location.search.match(/kurs=([a-z0-9]+)/) || [])[1];
  var c = K[id] || K.js; id = K[id] ? id : 'js';
  var $ = function (s) { return document.querySelector(s); };
  document.title = c.title + ' | CodeMasterDers';
  var h = '';
  h += '<div class="cmd-cd-gallery"><img id="cdMain" class="img-fluid" src="assets/images/course/' + c.images[0] + '" alt="' + c.title + ' ana görseli">';
  h += '<div class="cmd-cd-thumbs">';
  c.images.forEach(function (im, i) {
    h += '<button type="button" class="' + (i ? '' : 'active') + '" data-img="' + im + '" aria-label="' + (i + 1) + '. görseli göster"><img src="assets/images/course/' + im + '" alt=""></button>';
  });
  h += '</div></div>';
  h += '<span class="cmd-slide-cat">' + c.cat + '</span><h2 class="cmd-cd-title">' + c.title + '</h2>';
  h += '<p class="cmd-cd-desc">' + c.desc + '</p>';
  h += '<div class="course-details-content section-bg"><ul class="nav nav-tabs" role="tablist">' +
    '<li class="nav-item"><a href="#overview" class="nav-link active" data-bs-toggle="tab">Genel Bakış</a></li>' +
    '<li class="nav-item"><a href="#curriculum" class="nav-link" data-bs-toggle="tab">Müfredat</a></li>' +
    '<li class="nav-item"><a href="#instructor" class="nav-link" data-bs-toggle="tab">Eğitmen</a></li>' +
    '<li class="nav-item"><a href="#reviews" class="nav-link" data-bs-toggle="tab">Yorumlar</a></li></ul><div class="tab-content">';
  h += '<div class="tab-pane show fade active" id="overview"><div class="overview"><h4>Neler Öğreneceksin?</h4><ul class="cmd-cd-learn">';
  c.learn.forEach(function (l) { h += '<li><span class="ti-check" aria-hidden="true"></span>' + l + '</li>'; });
  h += '</ul></div></div>';
  h += '<div class="tab-pane fade" id="curriculum"><div class="overview"><ol class="cmd-cd-modules">';
  c.modules.forEach(function (m) { h += '<li><strong>' + m[0] + '</strong><span>' + m[1] + '</span></li>'; });
  h += '</ol></div></div>';
  h += '<div class="tab-pane fade" id="instructor"><div class="overview text-center"><div class="cmd-cd-ins"><img src="assets/images/team/' + c.ins[2] + '" alt="' + c.ins[0] + '"><h4>' + c.ins[0] + '</h4><span>' + c.ins[1] + '</span></div><p>' + c.ins[3] + '</p></div></div>';
  h += '<div class="tab-pane fade" id="reviews"><div class="overview"><h4>Yorumlar (3)</h4><ul class="cmd-cd-reviews">' +
    '<li><strong>Elif Demir</strong><span class="cmd-stars" aria-label="5 yıldız">★★★★★</span><p>Anlatım çok sade ve projeler gerçekten işe yarıyor. Herkese tavsiye ederim.</p></li>' +
    '<li><strong>Mert Yıldız</strong><span class="cmd-stars" aria-label="4 yıldız">★★★★☆</span><p>Müfredat güzel planlanmış. Soru-cevap bölümünde hızlı yanıt alıyorum.</p></li>' +
    '<li><strong>Zeynep Koç</strong><span class="cmd-stars" aria-label="5 yıldız">★★★★★</span><p>Sıfırdan başladım, kurs sonunda kendi projemi yayınladım. Teşekkürler!</p></li></ul></div></div>';
  h += '</div></div>';
  $('#cmdCourseMain').innerHTML = h;

  var s = '<div class="cmd-cd-card"><div class="cmd-cd-price"><b>₺' + c.price + '</b><s>₺' + c.old + '</s></div>' +
    '<ul class="cmd-cd-facts">' +
    '<li><span><i class="fa-regular fa-file-lines" aria-hidden="true"></i> Ders sayısı</span><b>' + c.lessons + '</b></li>' +
    '<li><span><i class="fa-regular fa-clock" aria-hidden="true"></i> Süre</span><b>' + c.hours + ' Saat</b></li>' +
    '<li><span><i class="fa-solid fa-signal" aria-hidden="true"></i> Seviye</span><b>' + c.level + '</b></li>' +
    '<li><span><i class="fa-solid fa-star" aria-hidden="true"></i> Puan</span><b>' + c.rating + ' (' + c.reviews + ' yorum)</b></li>' +
    '<li><span><i class="fa-solid fa-users" aria-hidden="true"></i> Kontenjan</span><b>' + c.seats + ' kişi</b></li>' +
    '<li><span><i class="fa-solid fa-certificate" aria-hidden="true"></i> Sertifika</span><b>Var</b></li>' +
    '<li><span><i class="fa-solid fa-language" aria-hidden="true"></i> Dil</span><b>Türkçe</b></li></ul>' +
    '<a class="cmd-cd-btn" href="register.html">Hemen Kaydol</a><a class="cmd-cd-btn alt" href="kurslar.html">Tüm Kurslara Dön</a></div>';
  $('#cmdCourseSide').innerHTML = s;

  var main = $('#cdMain');
  document.querySelectorAll('.cmd-cd-thumbs button').forEach(function (b) {
    b.addEventListener('click', function () {
      main.src = 'assets/images/course/' + b.getAttribute('data-img');
      document.querySelectorAll('.cmd-cd-thumbs button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
    });
  });
})();

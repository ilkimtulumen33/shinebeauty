// Shine Beauty | Güzellik Merkezi - JavaScript
// (Tüm etkileşimler: dil, karanlık mod, filtre, hesaplayıcı, test, form doğrulama vb.)

  // 1) FİLTRE BUTONLARI
  const butonlar = document.querySelectorAll('.filtreler button');
  const kartlar = document.querySelectorAll('.kart');

  butonlar.forEach(function (buton) {
    buton.addEventListener('click', function () {
      const secilen = buton.dataset.filtre;

      kartlar.forEach(function (kart) {
        if (secilen === 'hepsi' || kart.dataset.grup === secilen) {
          kart.style.display = '';
        } else {
          kart.style.display = 'none';
        }
      });
    });
  });

  // 2) DETAYLI BİLGİ AÇ / KAPAT
  const detayButonlari = document.querySelectorAll('.detay-btn');

  detayButonlari.forEach(function (buton) {
    buton.addEventListener('click', function (olay) {
      olay.preventDefault();

      const detay = buton.nextElementSibling;

      if (detay.hidden) {
        detay.hidden = false;
        buton.textContent = cevir('Kapat ↑');
      } else {
        detay.hidden = true;
        buton.textContent = cevir('Detaylı Bilgi →');
      }
    });
  });
    // 3) KOYU MOD
  const modButonu = document.getElementById('mod-btn');

  if (localStorage.getItem('tema') === 'koyu') {
    document.body.classList.add('koyu');
    modButonu.textContent = '☀️';
  }

  modButonu.addEventListener('click', function () {
    document.body.classList.toggle('koyu');
    const koyuMu = document.body.classList.contains('koyu');

    modButonu.textContent = koyuMu ? '☀️' : '🌙';
    localStorage.setItem('tema', koyuMu ? 'koyu' : 'acik');
  });
    // 4) HAMBURGER MENÜ
  const hamburger = document.getElementById('hamburger');
  const menu = document.querySelector('.menu');

  hamburger.addEventListener('click', function () {
    const acikMi = menu.classList.toggle('acik');
    hamburger.classList.toggle('acik', acikMi);
    hamburger.setAttribute('aria-expanded', acikMi);
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('acik');
      hamburger.classList.remove('acik');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // 5) KAMPANYA ŞERİDİNİ KAPAT
  const kampanya = document.getElementById('kampanya');
  document.getElementById('kampanya-kapat').addEventListener('click', function () {
    kampanya.style.display = 'none';
  });

  // 6) YUKARI ÇIK DÜĞMESİ
  const yukariButonu = document.getElementById('yukari-btn');

  window.addEventListener('scroll', function () {
    yukariButonu.classList.toggle('goster', window.scrollY > 400);
  });

  yukariButonu.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  

  // 8) KAYDIRINCA BELİRME ANİMASYONU
   const belirecekler = document.querySelectorAll('.kart, .ozellik, .soru, .uzman, .ipucu, h2');

  if ('IntersectionObserver' in window) {
    const gozlemci = new IntersectionObserver(function (girisler) {
      girisler.forEach(function (giris) {
        if (giris.isIntersecting) {
          giris.target.classList.add('gorunur');
          gozlemci.unobserve(giris.target);

          setTimeout(function () {
            giris.target.classList.remove('belir', 'gorunur');
          }, 800);
        }
      });
    }, { threshold: 0.15 });

    belirecekler.forEach(function (oge) {
      oge.classList.add('belir');
      gozlemci.observe(oge);
    });
  }
    // 9) DİL DEĞİŞTİR (TR / ENG)
  const ceviri = {
    "Bu site eğitim amaçlı hazırlanmış bir ödev projesidir. Yorumlar, ekip bilgileri, fiyatlar ve iletişim bilgileri örnektir; gerçek bir işletmeyi temsil etmez.": "This site is a student project made for educational purposes. Reviews, team details, prices and contact information are samples and do not represent a real business.",
     "Ekibimiz": "Our Team",
    "✨ Günün Güzellik İpucu": "✨ Beauty Tip of the Day",
    "Yeni İpucu Göster": "Show New Tip",
     "Tarih Seçin": "Select Date",
    "Saat Seçin": "Select Time",
    "Shine Beauty | Güzellik Merkezi": "Shine Beauty | Beauty Center",

    "🎉 Yeni müşterilere ilk bakımda %20 indirim!": "🎉 20% off your first treatment for new customers!",
    "Hemen Randevu Al": "Book Now",
    "Kapat": "Close",

    "Anasayfa": "Home",
    "Hizmetlerimiz": "Our Services",
    "Yorumlar": "Reviews",
    "Hakkımızda": "About Us",
    "SSS": "FAQ",
    "İletişim": "Contact",
    "Randevu Al": "Book Appointment",

    "Güzelliğinizi ve Zarafetinizi Keşfedin": "Discover Your Beauty and Elegance",
    "Profesyonel dokunuşlar ve lüks bakım deneyimi ile kendinizi yeniden tanıyın.": "Rediscover yourself with professional touches and a luxury care experience.",
    "Cilt bakımından makyaja, vücut bakımından saç tasarıma kadar ihtiyacınız olan her şeyi tek çatı altında, size özel hazırlanan uygulamalarla sunuyoruz.": "From skin care to makeup, body care to hair styling, we offer everything you need under one roof, with treatments prepared just for you.",
    "✔ Uzman ekip": "✔ Expert team",
    "✔ Kişiye özel bakım": "✔ Personalized care",
    "✔ Hijyenik ortam": "✔ Hygienic environment",

    "Neden Shine Beauty?": "Why Shine Beauty?",
    "Uzman Ekip": "Expert Team",
    "Alanında deneyimli ve eğitimli uzmanlarla çalışıyoruz.": "We work with experienced and trained specialists.",
    "Hijyenik Ortam": "Hygienic Environment",
    "Her uygulamada tek kullanımlık ve sterilize ürünler kullanılır.": "Disposable and sterilized products are used in every treatment.",
    "Kişiye Özel Bakım": "Personalized Care",
    "Cilt ve ihtiyaç analizine göre size özel uygulama planlanır.": "A treatment plan is made for you based on your skin and needs.",
    "500+ Mutlu Müşteri": "500+ Happy Customers",
    "5 yılı aşkın deneyimle memnuniyeti ön planda tutuyoruz.": "With over 5 years of experience, we put satisfaction first.",

    "Özel Bakım Hizmetlerimiz": "Our Special Care Services",
    "Tümü": "All",
    "Cilt Bakım": "Skin Care",
    "Vücut Bakım": "Body Care",
    "Makyaj": "Makeup",
    "Saç Tasarım": "Hair Design",

    "Cilt Bakımı": "Skin Care",
    "Cildinize özel profesyonel bakım uygulamaları.": "Professional care treatments made for your skin.",
    "Vücut Bakımı": "Body Care",
    "Yenilenmek ve kendinizi iyi hissetmek için özel bakımlar.": "Special treatments to renew yourself and feel good.",
    "Profesyonel Makyaj": "Professional Makeup",
    "Özel günleriniz için profesyonel makyaj hizmeti.": "Professional makeup service for your special days.",
    "Tarzınıza uygun profesyonel saç şekillendirme hizmeti.": "Professional hair styling that suits your style.",
    "Detaylı Bilgi →": "More Info →",
    "Kapat ↑": "Close ↑",

    "Süre:": "Duration:",
    "Yaklaşık 60 dakika": "About 60 minutes",
    "Yaklaşık 45-90 dakika": "About 45-90 minutes",
    "Yaklaşık 45-120 dakika": "About 45-120 minutes",
    "Uzman ekibimiz önce cilt tipinizi analiz eder. Ardından temizleme, peeling, maske ve nemlendirme adımlarıyla cildinize uygun bir bakım uygular.": "Our expert team first analyzes your skin type. Then they apply a suitable treatment with cleansing, peeling, mask and moisturizing steps.",
    "Vücut peelingi, masaj ve nemlendirici bakım adımlarını içerir. Hem rahatlamanıza hem de cildinizin yenilenmesine yardımcı olur.": "Includes body peeling, massage and moisturizing steps. It helps you relax and renews your skin.",
    "Düğün, nişan, mezuniyet ve davet gibi özel günler için yüz hatlarınıza ve kıyafetinize uygun makyaj yapılır.": "For special days such as weddings, engagements, graduations and parties, makeup is done to suit your features and outfit.",
    "Saç kesimi, fön, topuz ve özel gün saç tasarımları sunulur. Yüz şeklinize ve tarzınıza uygun model birlikte seçilir.": "We offer haircuts, blow-dry, updos and special occasion styles. The style is chosen together to suit your face shape.",
    "Kimler için uygun:": "Suitable for:",
    "Kuru, yağlı, karma ve hassas cilt tipleri.": "Dry, oily, combination and sensitive skin types.",
    "Yorgunluktan kurtulmak ve cildini yenilemek isteyen herkes.": "Anyone who wants to relieve tiredness and renew their skin.",
    "Saçına yeni bir görünüm vermek isteyen herkes.": "Anyone who wants a new look for their hair.",
    "İpucu:": "Tip:",
    "Özel günlerde en az 1 hafta önceden randevu almanızı öneririz.": "For special occasions, we recommend booking at least 1 week in advance.",

    "Klasik Cilt Bakımı": "Classic Skin Care",
    "Leke Bakımı": "Spot Treatment",
    "Rahatlatıcı Masaj (45 dk)": "Relaxing Massage (45 min)",
    "Vücut Peelingi": "Body Peeling",
    "Bölgesel İnceltme": "Targeted Slimming",
    "Günlük Makyaj": "Daily Makeup",
    "Gelin Makyajı": "Bridal Makeup",
    "Nişan / Davet Makyajı": "Engagement / Party Makeup",
    "Fön": "Blow-dry",
    "Saç Kesimi": "Haircut",
    "Topuz / Özel Gün Saçı": "Updo / Special Occasion Hair",
    "Fiyatlar:": "Prices:",

    "Müşterilerimiz Ne Diyor?": "What Our Customers Say",
    "* Bu yorumlar örnek amaçlıdır.": "* These reviews are samples.",
    "Cilt bakımından çok memnun kaldım. Ekip hem ilgili hem de çok profesyonel. Kesinlikle tekrar geleceğim.": "I was very happy with the skin care. The team is both caring and very professional. I will definitely come again.",
    "Düğünüm için makyaj yaptırdım, tam istediğim gibi oldu. Gün boyu hiç bozulmadı.": "I had my makeup done for my wedding and it was exactly what I wanted. It did not fade all day.",
    "Ortam çok temiz ve rahat. Vücut bakımından sonra kendimi çok yenilenmiş hissettim.": "The place is very clean and comfortable. I felt so refreshed after the body care.",
    "5 üzerinden 5 yıldız": "5 out of 5 stars",
    "5 üzerinden 4 yıldız": "4 out of 5 stars",

    "Shine Beauty, güzellik ve bakım alanında profesyonel hizmetler sunarak kendinizi özel ve iyi hissetmenizi amaçlayan bir güzellik merkezidir.": "Shine Beauty is a beauty center that offers professional beauty and care services so that you feel special and good.",
    "Güzelliğinizi ön plana çıkarmak için kaliteli ve profesyonel hizmet sunuyoruz.": "We provide quality and professional service to bring out your beauty.",
    "Daha Fazla Bilgi": "Learn More",

    "Sık Sorulan Sorular": "Frequently Asked Questions",
    "Hangi cilt tiplerine uygun bakımlar yapıyorsunuz?": "Which skin types do you offer treatments for?",
    "Farklı cilt tiplerine uygun profesyonel bakım uygulamalarımız bulunmaktadır.": "We have professional treatments suitable for different skin types.",
    "Randevu almadan hizmet alabilir miyim?": "Can I get a service without an appointment?",
    "Daha iyi hizmet verebilmek için önceden randevu almanızı öneriyoruz.": "To serve you better, we recommend booking an appointment in advance.",
    "Uygulamalarınız her cilt tipine uygun mudur?": "Are your treatments suitable for every skin type?",
    "Uygulamalar cilt ihtiyaçlarına göre belirlenmektedir.": "Treatments are chosen according to your skin needs.",

    "Online Randevu Formu": "Online Appointment Form",
    "Adınız Soyadınız": "Your Full Name",
    "Telefon Numaranız": "Your Phone Number",
    "E-posta Adresiniz": "Your E-mail Address",
    "Hizmet Seçin": "Select a Service",
    "Tarih ve Saat Seçin": "Select Date and Time",
    "Randevu Oluştur": "Book Appointment",
    "✅ Randevu talebiniz alındı! En kısa sürede sizinle iletişime geçeceğiz.": "✅ Your appointment request has been received! We will contact you shortly.",

    "Shine Beauty Güzellik Merkezi": "Shine Beauty Beauty Center",
    "E-posta:": "E-mail:",
    "Telefon:": "Phone:",
    "Çalışma Saatleri": "Opening Hours",
    "Pazartesi - Cuma": "Monday - Friday",
    "Cumartesi": "Saturday",
    "Pazar": "Sunday",
    "Kapalı": "Closed",

    "© 2026 Shine Beauty. Tüm hakları saklıdır.": "© 2026 Shine Beauty. All rights reserved.",

    "Koyu modu aç veya kapat": "Toggle dark mode",
    "Menüyü aç veya kapat": "Toggle menu",
    "Dil seçimi": "Language",
    "Shine Beauty logosu": "Shine Beauty logo",
    "Profesyonel cilt bakımı uygulaması": "Professional skin care treatment",
    "Shine Beauty konum haritası": "Shine Beauty location map",
    "WhatsApp ile yaz": "Message us on WhatsApp",
    "Sayfanın başına dön": "Back to top",
        "Uzman Ekibimiz": "Our Expert Team",
    "Cilt Bakım Uzmanı": "Skin Care Specialist",
    "Makyaj Sanatçısı": "Makeup Artist",
    "Saç Tasarım Uzmanı": "Hair Design Specialist",
    "Vücut Bakım Terapisti": "Body Care Therapist",
    "8 yıllık deneyim": "8 years of experience",
    "6 yıllık deneyim": "6 years of experience",
    "10 yıllık deneyim": "10 years of experience",
    "5 yıllık deneyim": "5 years of experience",

    "Saç tasarımı harikaydı, tam hayal ettiğim modeli yaptılar. Çok memnun kaldım.": "The hair styling was wonderful, they made exactly the style I imagined. I'm very happy.",
    "Randevu almak çok kolay, ekip güler yüzlü ve işini titizlikle yapıyor.": "Booking is very easy, the team is friendly and works carefully.",
    "Önceki yorum": "Previous review",
    "Sonraki yorum": "Next review",

    "Bakım İpuçları": "Care Tips",
    "Devamını Oku": "Read More",
    "Cilt Bakımında 5 Altın Kural": "5 Golden Rules of Skin Care",
    "Sağlıklı bir cilt için günlük alışkanlıklar, bakımlar kadar önemlidir.": "For healthy skin, daily habits matter as much as treatments.",
    "Yüzünüzü sabah ve akşam nazikçe temizleyin.": "Gently cleanse your face morning and evening.",
    "Cilt tipinize uygun nemlendirici kullanın.": "Use a moisturizer that suits your skin type.",
    "Her gün güneş kremi sürün.": "Apply sunscreen every day.",
    "Bol su için ve düzenli uyuyun.": "Drink plenty of water and sleep regularly.",
    "Makyajla yatmayın.": "Do not go to bed with makeup on.",
    "Gelin Makyajı İçin 4 Hazırlık": "4 Preparations for Bridal Makeup",
    "Özel gününüzde kusursuz görünmek için önceden yapabileceğiniz şeyler.": "Things you can do beforehand to look flawless on your special day.",
    "Düğünden önce deneme makyajı yaptırın.": "Have a trial makeup before the wedding.",
    "Son bir hafta yeni ürün denemeyin.": "Do not try new products in the last week.",
    "Bir gün önce cildinizi nemlendirin.": "Moisturize your skin the day before.",
    "Önceki gece iyi uyumaya özen gösterin.": "Make sure to sleep well the night before.",
    "Saç Bakımında 4 Yaygın Hata": "4 Common Hair Care Mistakes",
    "Saçınızın yıpranmasına sebep olan alışkanlıklardan uzak durun.": "Avoid habits that damage your hair.",
    "Saçı çok sıcak suyla yıkamak.": "Washing hair with very hot water.",
    "Isıtıcı aletleri koruyucu sürmeden kullanmak.": "Using heat tools without a protectant.",
    "Islak saçı sert taramak.": "Brushing wet hair roughly.",
    "Uçları uzun süre kestirmemek.": "Not trimming the ends for a long time.",
        "Cilt Tipini Keşfet": "Discover Your Skin Type",
    "Birkaç soruyu yanıtlayın, size uygun bakımı önerelim.": "Answer a few questions and we will recommend the right treatment for you.",
    "Fiyat Hesaplayıcı": "Price Calculator",
    "İstediğiniz hizmetleri seçin, toplam tutarı anında görün. 2 hizmette %10, 3 ve üzeri hizmette %15 paket indirimi!": "Choose the services you want and see the total instantly. 10% package discount for 2 services, 15% for 3 or more!",
    "🍪 Bu site, deneyiminizi iyileştirmek için çerez kullanır.": "🍪 This site uses cookies to improve your experience.",
    "Kabul Et": "Accept",
    "Reddet": "Decline",
      
  };

  let aktifDil = 'tr';
  try { aktifDil = localStorage.getItem('dil') || 'tr'; } catch (e) {}

  const orijinaller = new Map();
  const baslikTR = document.title;
  const nitelikler = ['placeholder', 'aria-label', 'title', 'alt'];

  function cevir(metin) {
    return (aktifDil === 'en' && ceviri[metin]) ? ceviri[metin] : metin;
  }

  function dilUygula(dil) {
    aktifDil = dil;

    // Sayfadaki yazılar
    const yuru = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let dugum;
    while ((dugum = yuru.nextNode())) {
      const ust = dugum.parentNode;
      if (ust.nodeName === 'SCRIPT' || ust.nodeName === 'STYLE') continue;
            if (ust.closest && ust.closest('[data-dinamik]')) continue;
      if (ust.classList && ust.classList.contains('detay-btn')) continue;

      if (!orijinaller.has(dugum)) orijinaller.set(dugum, dugum.nodeValue);
      const orijinal = orijinaller.get(dugum);

      if (dil === 'tr') {
        dugum.nodeValue = orijinal;
        continue;
      }

      const anahtar = orijinal.replace(/\s+/g, ' ').trim();
      if (ceviri[anahtar]) {
        const bas = /^\s/.test(orijinal) ? ' ' : '';
        const son = /\s$/.test(orijinal) ? ' ' : '';
        dugum.nodeValue = bas + ceviri[anahtar] + son;
      }
    }

    // Detaylı Bilgi düğmeleri (açık mı kapalı mı diye bakıyoruz)
    document.querySelectorAll('.detay-btn').forEach(function (b) {
      const detay = b.nextElementSibling;
      const acik = detay && !detay.hidden;
      b.textContent = cevir(acik ? 'Kapat ↑' : 'Detaylı Bilgi →');
    });

    // placeholder, aria-label, title, alt
    document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(function (el) {
      nitelikler.forEach(function (n) {
        if (!el.hasAttribute(n)) return;
        const kayit = 'data-orj-' + n;
        if (!el.hasAttribute(kayit)) el.setAttribute(kayit, el.getAttribute(n));
        const orj = el.getAttribute(kayit);
        el.setAttribute(n, (dil === 'en' && ceviri[orj]) ? ceviri[orj] : orj);
      });
    });

    document.title = (dil === 'en' && ceviri[baslikTR]) ? ceviri[baslikTR] : baslikTR;
    document.documentElement.lang = dil;

    document.querySelectorAll('.dil-btn').forEach(function (b) {
      b.classList.toggle('aktif', b.dataset.dil === dil);
    });
    (window.dilKancalari || []).forEach(function (f) { f(dil); });
    try { localStorage.setItem('dil', dil); } catch (e) {}
  }

  document.querySelectorAll('.dil-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      dilUygula(b.dataset.dil);
    });
  });

  dilUygula(aktifDil);
    // 10) AÇILIŞ ANİMASYONU
  const acilis = document.getElementById('acilis');

  function acilisKapat() {
    if (!acilis) return;
    acilis.classList.add('bitti');
    setTimeout(function () { acilis.remove(); }, 700);
  }

  window.addEventListener('load', function () {
    setTimeout(acilisKapat, 1200);
  });
  setTimeout(acilisKapat, 4000); // yedek: yükleme takılırsa yine de kapat

  // 11) YORUM KAYDIRICISI
  const yorumKutu = document.getElementById('yorum-kartlari');

  function yorumKaydir(yon) {
    const kart = yorumKutu.querySelector('.yorum');
    const adim = kart.offsetWidth + 25;
    const son = yorumKutu.scrollWidth - yorumKutu.clientWidth;
    let hedef = yorumKutu.scrollLeft + yon * adim;

    if (hedef > son + 5) hedef = 0;
    if (hedef < 0) hedef = son;

    yorumKutu.scrollTo({ left: hedef, behavior: 'smooth' });
  }

  document.getElementById('yorum-ileri').addEventListener('click', function () { yorumKaydir(1); });
  document.getElementById('yorum-geri').addEventListener('click', function () { yorumKaydir(-1); });

  let yorumZamanlayici = setInterval(function () { yorumKaydir(1); }, 4000);

  yorumKutu.addEventListener('mouseenter', function () { clearInterval(yorumZamanlayici); });
  yorumKutu.addEventListener('mouseleave', function () {
    yorumZamanlayici = setInterval(function () { yorumKaydir(1); }, 4000);
  });
    window.dilKancalari = window.dilKancalari || [];

  // 12) CİLT TİPİ TESTİ
  const testSorulari = [
    {
      tr: 'Yüzünüzü yıkadıktan 1-2 saat sonra cildiniz nasıl hissettiriyor?',
      en: 'How does your skin feel 1-2 hours after washing your face?',
      secenekler: [
        { tr: 'Gergin ve kuru', en: 'Tight and dry', tip: 'kuru' },
        { tr: 'Her yer parlak ve yağlı', en: 'Shiny and oily all over', tip: 'yagli' },
        { tr: 'Sadece alın ve burnum yağlı', en: 'Only my forehead and nose are oily', tip: 'karma' },
        { tr: 'Kızarıklık veya yanma olur', en: 'Redness or stinging', tip: 'hassas' }
      ]
    },
    {
      tr: 'Gözenekleriniz nasıl görünüyor?',
      en: 'How do your pores look?',
      secenekler: [
        { tr: 'Neredeyse hiç görünmüyor', en: 'Almost invisible', tip: 'kuru' },
        { tr: 'Geniş ve belirgin', en: 'Large and visible', tip: 'yagli' },
        { tr: 'Burun ve çenede belirgin', en: 'Visible on nose and chin', tip: 'karma' },
        { tr: 'İnce ama cildim kolay kızarır', en: 'Fine, but my skin reddens easily', tip: 'hassas' }
      ]
    },
    {
      tr: 'Gün içinde cildiniz ne kadar parlıyor?',
      en: 'How shiny does your skin get during the day?',
      secenekler: [
        { tr: 'Hiç parlamaz, hatta pullanır', en: 'Never shiny, may even flake', tip: 'kuru' },
        { tr: 'Öğleye kadar çok parlar', en: 'Very shiny by noon', tip: 'yagli' },
        { tr: 'Sadece T bölgesi parlar', en: 'Only the T-zone gets shiny', tip: 'karma' },
        { tr: 'Parlamaz ama kolay tahriş olur', en: 'Not shiny but irritates easily', tip: 'hassas' }
      ]
    },
    {
      tr: 'Yeni bir ürün denediğinizde ne olur?',
      en: 'What happens when you try a new product?',
      secenekler: [
        { tr: 'Cildim çekilir ve pullanır', en: 'My skin tightens and flakes', tip: 'kuru' },
        { tr: 'Sivilce çıkabilir', en: 'I may break out', tip: 'yagli' },
        { tr: 'Bazı bölgeler yağlanır, bazıları kurur', en: 'Some areas get oily, others dry', tip: 'karma' },
        { tr: 'Hemen kızarır veya yanar', en: 'It reddens or burns right away', tip: 'hassas' }
      ]
    }
  ];

  const testSonuclari = {
    kuru: {
      emoji: '🌵',
      ad: { tr: 'Kuru Cilt', en: 'Dry Skin' },
      acik: { tr: 'Cildiniz nem ve yağ desteğine ihtiyaç duyuyor. Gerginlik ve pullanma görülebilir.', en: 'Your skin needs moisture and oil. Tightness and flaking may occur.' },
      oneri: { tr: 'Hydrafacial (1.500 ₺): yoğun nem desteği', en: 'Hydrafacial (1,500 ₺): deep hydration' }
    },
    yagli: {
      emoji: '💧',
      ad: { tr: 'Yağlı Cilt', en: 'Oily Skin' },
      acik: { tr: 'Cildiniz fazla yağ üretiyor. Gözenek temizliği ve denge önemli.', en: 'Your skin produces extra oil. Pore cleansing and balance are important.' },
      oneri: { tr: 'Klasik Cilt Bakımı (800 ₺): derin temizlik ve gözenek bakımı', en: 'Classic Skin Care (800 ₺): deep cleansing and pore care' }
    },
    karma: {
      emoji: '⚖️',
      ad: { tr: 'Karma Cilt', en: 'Combination Skin' },
      acik: { tr: 'T bölgeniz yağlı, yanaklarınız normal ya da kuru. Dengeli bakım gerekiyor.', en: 'Your T-zone is oily while your cheeks are normal or dry. Balanced care is needed.' },
      oneri: { tr: 'Klasik Cilt Bakımı (800 ₺): bölgeye göre dengeli bakım', en: 'Classic Skin Care (800 ₺): balanced care by zone' }
    },
    hassas: {
      emoji: '🌸',
      ad: { tr: 'Hassas Cilt', en: 'Sensitive Skin' },
      acik: { tr: 'Cildiniz çabuk tepki veriyor. Nazik ürünler ve yumuşak uygulamalar en iyisi.', en: 'Your skin reacts quickly. Gentle products and soft treatments are best.' },
      oneri: { tr: 'Hydrafacial (1.500 ₺): nazik temizlik ve nemlendirme', en: 'Hydrafacial (1,500 ₺): gentle cleansing and hydration' }
    }
  };

  const testIcerik = document.getElementById('test-icerik');
  const testCubuk = document.getElementById('test-cubuk');
  let testAdim = 0;
  let testBitti = false;
  let testPuan = { kuru: 0, yagli: 0, karma: 0, hassas: 0 };

  function testCiz() {
    const d = aktifDil === 'en' ? 'en' : 'tr';

    if (!testBitti) {
      const s = testSorulari[testAdim];
      testCubuk.style.width = (testAdim / testSorulari.length * 100) + '%';

      const butonlar = s.secenekler.map(function (sec, i) {
        return '<button type="button" class="test-secenek" data-i="' + i + '">' + sec[d] + '</button>';
      }).join('');

      testIcerik.innerHTML =
        '<p class="test-sayac">' + (d === 'en' ? 'Question ' : 'Soru ') + (testAdim + 1) + ' / ' + testSorulari.length + '</p>' +
        '<h3>' + s[d] + '</h3>' +
        '<div class="test-secenekler">' + butonlar + '</div>';
      return;
    }

    testCubuk.style.width = '100%';
    let kazanan = 'kuru';
    Object.keys(testPuan).forEach(function (k) {
      if (testPuan[k] > testPuan[kazanan]) kazanan = k;
    });
    const r = testSonuclari[kazanan];

    testIcerik.innerHTML =
      '<span class="test-emoji">' + r.emoji + '</span>' +
      '<p class="test-etiket">' + (d === 'en' ? 'Your skin type:' : 'Cilt tipiniz:') + '</p>' +
      '<h3>' + r.ad[d] + '</h3>' +
      '<p>' + r.acik[d] + '</p>' +
      '<p class="test-oneri"><strong>' + (d === 'en' ? 'Our suggestion: ' : 'Önerimiz: ') + '</strong>' + r.oneri[d] + '</p>' +
      '<div class="test-butonlar">' +
        '<a href="#randevu" class="buton test-randevu">' + (d === 'en' ? 'Book Appointment' : 'Randevu Al') + '</a>' +
        '<button type="button" class="buton buton-acik test-tekrar">' + (d === 'en' ? 'Retake the Test' : 'Testi Tekrarla') + '</button>' +
      '</div>' +
      '<p class="test-not">' + (d === 'en' ? 'This test is for information only. Ask our expert for a precise analysis.' : 'Bu test bilgilendirme amaçlıdır. Kesin analiz için uzmanımıza danışın.') + '</p>';
  }

  testIcerik.addEventListener('click', function (o) {
    const sec = o.target.closest('.test-secenek');
    if (sec) {
      const tip = testSorulari[testAdim].secenekler[Number(sec.dataset.i)].tip;
      testPuan[tip]++;
      testAdim++;
      if (testAdim >= testSorulari.length) testBitti = true;
      testCiz();
      return;
    }
    if (o.target.closest('.test-tekrar')) {
      testAdim = 0;
      testBitti = false;
      testPuan = { kuru: 0, yagli: 0, karma: 0, hassas: 0 };
      testCiz();
      return;
    }
    if (o.target.closest('.test-randevu')) {
      const s = document.getElementById('hizmet');
      if (s) s.value = 'Cilt Bakımı';
    }
  });

  window.dilKancalari.push(testCiz);
  testCiz();

  // 13) FİYAT HESAPLAYICI
  const hesKutular = document.querySelectorAll('.hes-oge input');
  const hesOzet = document.getElementById('hes-ozet');

  function para(n) {
    return n.toLocaleString('tr-TR') + ' ₺';
  }

  function hesapCiz() {
    const en = aktifDil === 'en';
    let adet = 0;
    let toplam = 0;

    hesKutular.forEach(function (k) {
      if (k.checked) {
        adet++;
        toplam += Number(k.dataset.fiyat);
      }
    });

    if (adet === 0) {
      hesOzet.innerHTML = '<p class="hes-bos">' + (en ? 'Select at least one service.' : 'En az bir hizmet seçin.') + '</p>';
      return;
    }

    const oran = adet >= 3 ? 0.15 : (adet === 2 ? 0.10 : 0);
    const indirim = Math.round(toplam * oran);
    const net = toplam - indirim;

    let html =
      '<div class="hes-satir"><span>' + (en ? 'Selected services' : 'Seçilen hizmet') + '</span><span>' + adet + '</span></div>' +
      '<div class="hes-satir"><span>' + (en ? 'Subtotal' : 'Ara toplam') + '</span><span>' + para(toplam) + '</span></div>';

    if (oran > 0) {
      html += '<div class="hes-satir hes-indirim"><span>' + (en ? 'Package discount' : 'Paket indirimi') + ' (%' + (oran * 100) + ')</span><span>-' + para(indirim) + '</span></div>';
    } else {
      html += '<div class="hes-satir"><span>' + (en ? 'Add 1 more service for 10% off!' : '1 hizmet daha ekleyin, %10 indirim!') + '</span></div>';
    }

    html += '<div class="hes-satir hes-toplam"><span>' + (en ? 'Total' : 'Toplam') + '</span><span>' + para(net) + '</span></div>' +
            '<a href="#randevu" class="buton">' + (en ? 'Book Appointment' : 'Randevu Al') + '</a>';

    hesOzet.innerHTML = html;
  }

  hesKutular.forEach(function (k) { k.addEventListener('change', hesapCiz); });
  window.dilKancalari.push(hesapCiz);
  hesapCiz();

  // 15) ÇEREZ BİLDİRİMİ
  const cerezKutu = document.getElementById('cerez');
  let cerezKayit = null;
  try { cerezKayit = localStorage.getItem('cerez'); } catch (e) {}

  if (!cerezKayit) {
    setTimeout(function () { cerezKutu.classList.add('goster'); }, 2500);
  }

  ['cerez-kabul', 'cerez-red'].forEach(function (id) {
    document.getElementById(id).addEventListener('click', function () {
      try { localStorage.setItem('cerez', id === 'cerez-kabul' ? 'kabul' : 'red'); } catch (e) {}
      cerezKutu.classList.remove('goster');
    });
  });

  // 16) FARE PARILTISI
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const parıltıRenkleri = ['#e39be3', '#b45db4', '#f3c6f0', '#ffd27a'];
    let sonParilti = 0;

    document.addEventListener('mousemove', function (o) {
      const simdi = Date.now();
      if (simdi - sonParilti < 45) return;
      sonParilti = simdi;

      const p = document.createElement('span');
      p.className = 'parilti';
      p.setAttribute('data-dinamik', '');
      p.textContent = '✦';
      p.style.left = o.clientX + 'px';
      p.style.top = o.clientY + 'px';
      p.style.color = parıltıRenkleri[Math.floor(Math.random() * parıltıRenkleri.length)];
      p.style.fontSize = (10 + Math.random() * 10) + 'px';
      p.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px');
      document.body.appendChild(p);

      setTimeout(function () { p.remove(); }, 800);
    });
  }
  // 18) RANDEVU: SADECE ÇALIŞMA SAATLERİ
  const gunKutusu = document.getElementById('gun');
  const saatKutusu = document.getElementById('saat');
  const tarihGizli = document.getElementById('tarih');

  // Pazar kapalı. Son randevu, kapanıştan 1 saat önce.
  const calismaSaatleri = {
    1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], // Pzt-Cuma
    6: [10, 17]                                                  // Cumartesi
  };

  function yerelTarih(d) {
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  gunKutusu.min = yerelTarih(new Date());

  function saatListesiYap() {
    const en = aktifDil === 'en';
    const eskiSaat = saatKutusu.value;
    saatKutusu.innerHTML = '';
    tarihGizli.value = '';

    if (!gunKutusu.value) {
      saatKutusu.disabled = true;
      saatKutusu.innerHTML = '<option value="">' + (en ? 'Select a date first' : 'Önce tarih seçin') + '</option>';
      return;
    }

    const p = gunKutusu.value.split('-');
    const secilen = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    const aralik = calismaSaatleri[secilen.getDay()];

    if (!aralik) {
      saatKutusu.disabled = true;
      saatKutusu.innerHTML = '<option value="">' + (en ? 'Closed on this day' : 'Bu gün kapalıyız') + '</option>';
      return;
    }

    const simdi = new Date();
    const bugunMu = gunKutusu.value === yerelTarih(simdi);
    let secenek = '<option value="">' + (en ? 'Select a time' : 'Saat seçin') + '</option>';
    let adet = 0;

    for (let s = aralik[0]; s <= aralik[1]; s++) {
      if (bugunMu && s <= simdi.getHours()) continue; // geçmiş saatleri koyma
      const metin = String(s).padStart(2, '0') + ':00';
      secenek += '<option value="' + metin + '">' + metin + '</option>';
      adet++;
    }

    if (adet === 0) {
      saatKutusu.disabled = true;
      saatKutusu.innerHTML = '<option value="">' + (en ? 'No times left today' : 'Bugün için saat kalmadı') + '</option>';
      return;
    }

    saatKutusu.disabled = false;
    saatKutusu.innerHTML = secenek;

    // Dil değişince önceki seçim geri gelsin
    if (eskiSaat && saatKutusu.querySelector('option[value="' + eskiSaat + '"]')) {
      saatKutusu.value = eskiSaat;
      tarihBirlestir();
    }
  }

  function tarihBirlestir() {
    tarihGizli.value = (gunKutusu.value && saatKutusu.value) ? gunKutusu.value + 'T' + saatKutusu.value : '';
  }

  gunKutusu.addEventListener('change', saatListesiYap);
  saatKutusu.addEventListener('change', tarihBirlestir);
  window.dilKancalari.push(saatListesiYap);

    // 19) GÜNÜN GÜZELLİK İPUCU
  const gunIpuclari = [
    { tr: 'Güneş kremini sadece yazın değil, her mevsim ve her gün sürün.', en: 'Wear sunscreen every day, not just in summer.' },
    { tr: 'Yüzünüzü çok sıcak suyla yıkamayın, ılık su cildi daha az kurutur.', en: 'Do not wash your face with very hot water, lukewarm water dries skin less.' },
    { tr: 'Makyajla uyumak gözenekleri tıkar. Yatmadan önce mutlaka temizleyin.', en: 'Sleeping in makeup clogs pores. Always cleanse before bed.' },
    { tr: 'Bol su içmek cildin nem dengesini korumaya yardımcı olur.', en: 'Drinking plenty of water helps keep your skin hydrated.' },
    { tr: 'Haftada 1-2 kez nazik bir peeling cildin yenilenmesine yardımcı olur.', en: 'A gentle peel once or twice a week helps skin renew itself.' },
    { tr: 'Islak saçı havluyla ovmak yerine nazikçe sıkarak kurulayın.', en: 'Pat wet hair dry with a towel instead of rubbing it.' },
    { tr: 'Saç uçlarını 8-10 haftada bir aldırmak kırılmayı azaltır.', en: 'Trimming hair ends every 8-10 weeks reduces breakage.' },
    { tr: 'Isıtıcı aletlerden önce mutlaka ısı koruyucu sprey kullanın.', en: 'Always use a heat protectant before hot styling tools.' },
    { tr: 'Düzenli uyku, cildin gece onarımı için en doğal bakımdır.', en: 'Regular sleep is the most natural skin repair at night.' },
    { tr: 'Yeni bir ürünü yüzünüze sürmeden önce kolunuzda deneyin.', en: 'Patch-test a new product on your arm before using it on your face.' },
    { tr: 'Gözaltı için yüzük parmağınızla hafifçe dokunun, cilt orada çok ince.', en: 'Use your ring finger lightly around the eyes, the skin there is very thin.' },
    { tr: 'Makyaj fırçalarınızı haftada bir yıkayın.', en: 'Wash your makeup brushes once a week.' }
  ];

  const ipucuMetin = document.getElementById('ipucu-metin');
  const ipucuBtn = document.getElementById('ipucu-btn');
  let ipucuNo = -1;

  function ipucuCiz() {
    const en = aktifDil === 'en';
    if (ipucuNo < 0) {
      ipucuMetin.textContent = en ? 'Press the button for a tip!' : 'Bir ipucu için düğmeye basın!';
    } else {
      ipucuMetin.textContent = gunIpuclari[ipucuNo][en ? 'en' : 'tr'];
    }
  }

  ipucuBtn.addEventListener('click', function () {
    let yeni;
    do {
      yeni = Math.floor(Math.random() * gunIpuclari.length);
    } while (yeni === ipucuNo);
    ipucuNo = yeni;

    ipucuCiz();
    ipucuMetin.classList.remove('yeni');
    void ipucuMetin.offsetWidth;
    ipucuMetin.classList.add('yeni');
  });

  window.dilKancalari.push(ipucuCiz);
  ipucuCiz();
    // 20) AÇIK / KAPALI ROZETİ
  const calismaSaati = {
    1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], // Pzt-Cuma
    6: [10, 18]                                                  // Cumartesi (Pazar kapalı)
  };

  const gunIsimleri = {
    tr: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  function istanbulZamani() {
    const parcalar = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(new Date());

    const al = function (tip) {
      return parcalar.find(function (p) { return p.type === tip; }).value;
    };

    const gunKodlari = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      gun: gunKodlari[al('weekday')],
      dakika: (Number(al('hour')) % 24) * 60 + Number(al('minute'))
    };
  }

  function saatYaz(s) {
    return String(s).padStart(2, '0') + ':00';
  }

  function durumMetni() {
    const en = aktifDil === 'en';
    const d = en ? 'en' : 'tr';
    const z = istanbulZamani();
    const bugun = calismaSaati[z.gun];

    // Şu an açık mı?
    if (bugun && z.dakika >= bugun[0] * 60 && z.dakika < bugun[1] * 60) {
      return {
        acik: true,
        metin: en
          ? 'We are open now · until ' + saatYaz(bugun[1])
          : 'Şu an açığız · bugün ' + saatYaz(bugun[1]) + "'a kadar"
      };
    }

    // Kapalıysa bir sonraki açılış zamanını bul
    for (let i = 0; i < 8; i++) {
      const g = (z.gun + i) % 7;
      const saat = calismaSaati[g];
      if (!saat) continue;
      if (i === 0 && z.dakika >= saat[0] * 60) continue; // bugün zaten açıldı ve kapandı

      let ne;
      if (i === 0) ne = en ? 'today' : 'bugün';
      else if (i === 1) ne = en ? 'tomorrow' : 'yarın';
      else ne = gunIsimleri[d][g];

      return {
        acik: false,
        metin: en
          ? 'We are closed now · opening ' + ne + ' at ' + saatYaz(saat[0])
          : 'Şu an kapalıyız · ' + ne + ' ' + saatYaz(saat[0]) + "'da açılıyoruz"
      };
    }
  }

  function rozetCiz() {
    const durum = durumMetni();
    document.querySelectorAll('.acik-rozet').forEach(function (r) {
      r.className = 'acik-rozet ' + (durum.acik ? 'acik' : 'kapali');
      r.innerHTML = '<span class="durum-nokta"></span><span>' + durum.metin + '</span>';
    });
  }

  window.dilKancalari.push(rozetCiz);
  rozetCiz();
  setInterval(rozetCiz, 60000);
  
  // 21) FORM DOĞRULAMA (JavaScript - sayfa yenilenmeden hata mesajları)
  (function () {
    const form = document.querySelector('#randevu form');
    if (!form) return;

    const metinler = {
      tr: {
        bos: 'Bu alan boş bırakılamaz.',
        ad: 'Lütfen adınızı ve soyadınızı yazın (en az 3 harf).',
        telefon: 'Geçerli bir telefon numarası girin (en az 10 rakam).',
        email: 'Geçerli bir e-posta adresi girin. Örnek: ad@site.com',
        hizmet: 'Lütfen bir hizmet seçin.',
        gun: 'Lütfen bir tarih seçin.',
        saat: 'Lütfen bir saat seçin.'
      },
      en: {
        bos: 'This field cannot be empty.',
        ad: 'Please enter your full name (at least 3 letters).',
        telefon: 'Enter a valid phone number (at least 10 digits).',
        email: 'Enter a valid e-mail address. Example: name@site.com',
        hizmet: 'Please choose a service.',
        gun: 'Please choose a date.',
        saat: 'Please choose a time.'
      }
    };

    function mesaj(anahtar) {
      return metinler[aktifDil === 'en' ? 'en' : 'tr'][anahtar];
    }

    const kurallar = [
      { id: 'ad',      kontrol: function (v) { return v.length === 0 ? 'bos' : (v.length < 3 ? 'ad' : ''); } },
      { id: 'telefon', kontrol: function (v) { return v.length === 0 ? 'bos' : (v.replace(/\D/g, '').length < 10 ? 'telefon' : ''); } },
      { id: 'email',   kontrol: function (v) { return v.length === 0 ? 'bos' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'email'); } },
      { id: 'hizmet',  kontrol: function (v) { return v === '' ? 'hizmet' : ''; } },
      { id: 'gun',     kontrol: function (v) { return v === '' ? 'gun' : ''; } },
      { id: 'saat',    kontrol: function (v) { return v === '' ? 'saat' : ''; } }
    ];

    function hataGoster(alan, anahtar) {
      let kutu = alan.parentNode.querySelector('.hata-mesaji[data-for="' + alan.id + '"]');
      if (!anahtar) {
        alan.classList.remove('hatali');
        alan.removeAttribute('aria-invalid');
        if (kutu) kutu.remove();
        return true;
      }
      if (!kutu) {
        kutu = document.createElement('small');
        kutu.className = 'hata-mesaji';
        kutu.setAttribute('data-for', alan.id);
        kutu.setAttribute('data-dinamik', '');
        kutu.setAttribute('role', 'alert');
        alan.insertAdjacentElement('afterend', kutu);
      }
      kutu.setAttribute('data-anahtar', anahtar);
      kutu.textContent = mesaj(anahtar);
      alan.classList.add('hatali');
      alan.setAttribute('aria-invalid', 'true');
      return false;
    }

    function alanKontrol(kural) {
      const alan = document.getElementById(kural.id);
      if (!alan) return true;
      const deger = alan.value.trim();
      return hataGoster(alan, kural.kontrol(deger));
    }

    form.addEventListener('submit', function (e) {
      let hepsiDogru = true;
      let ilkHatali = null;
      kurallar.forEach(function (k) {
        const tamam = alanKontrol(k);
        if (!tamam && !ilkHatali) ilkHatali = document.getElementById(k.id);
        if (!tamam) hepsiDogru = false;
      });
      if (!hepsiDogru) {
        e.preventDefault();          // hata varsa PHP'ye GÖNDERME
        if (ilkHatali) ilkHatali.focus();
      }
      // hata yoksa form normal şekilde POST ile islem.php'ye gider
    });

    // Yazdıkça / seçtikçe hata mesajı kendiliğinden kaybolsun
    kurallar.forEach(function (k) {
      const alan = document.getElementById(k.id);
      if (!alan) return;
      alan.addEventListener('input', function () { if (alan.classList.contains('hatali')) alanKontrol(k); });
      alan.addEventListener('change', function () { if (alan.classList.contains('hatali')) alanKontrol(k); });
    });

    // Dil değişince açık hata mesajları da çevrilsin
    window.dilKancalari.push(function () {
      document.querySelectorAll('.hata-mesaji').forEach(function (kutu) {
        kutu.textContent = mesaj(kutu.getAttribute('data-anahtar'));
      });
    });
  })();

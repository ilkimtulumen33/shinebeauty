# 💅 Shine Beauty | Güzellik Merkezi

HTML, CSS, JavaScript ve PHP ile hazırlanmış tek sayfalık güzellik merkezi web sitesi.

> Bu site eğitim amaçlı hazırlanmış bir ödev projesidir. Yorumlar, ekip bilgileri, fiyatlar ve iletişim bilgileri örnektir; gerçek bir işletmeyi temsil etmez.

🔗 **Canlı demo:** https://nehirakgul35.github.io/shinebeauty/
(Not: GitHub Pages PHP çalıştırmaz, bu yüzden canlı demoda randevu formu gönderilemez. PHP kısmı için aşağıdaki "Nasıl çalıştırılır" bölümüne bakın.)
🔗 **PHP'li canlı site (form çalışır):** https://shinebeauty.rf.gd

🎨 **Figma wireframe (masaüstü + mobil):** [Figma tasarımını görüntüle](https://www.figma.com/design/3eEsV8nHWwJi7YrEg08Pni/Shine-Beauty-Wireframe)

- randevular.txt: Randevular islem.php tarafından bu dosyaya kaydedilir (log). Kişisel veri içerdiği için GitHub'a yüklenmez.

## 🎯 Projenin amacı
Bir güzellik merkezi için, kullanıcı deneyimi planlaması (Figma), semantik HTML5, duyarlı (responsive) CSS, JavaScript ile istemci tarafı etkileşim, PHP ile sunucu tarafı veri işleme ve Git/GitHub ile versiyon kontrolü becerilerini gerçekçi bir web projesinde birleştirmek.

## 🎨 Görsel kimlik
- **Ana renk:** `#f8d9f5`
- **İkincil renk:** `#edc5ed`
- **Koyu renk:** `#4b304b`
- **Açık arka plan:** `#fff7f0`
- **Yazı tipleri (Google Fonts):** Poppins (gövde), Playfair Display (başlıklar), Dancing Script (logo)

## ✨ Özellikler

**Arayüz**
- Hizmet kartları, filtre butonları ve "Detaylı Bilgi" ile açılan fiyat listeleri
- 🌙 Karanlık mod (tercih hatırlanır)
- 🇹🇷 / 🇬🇧 Türkçe - İngilizce dil değiştirme
- Mobil uyumlu tasarım ve hamburger menü
- Açılış animasyonu, kaydırınca beliren bölümler, fare ile parıltı efekti
- Kampanya şeridi, WhatsApp butonu, yukarı çık butonu, sosyal medya ikonları
- Müşteri yorumları kaydırıcısı, ekibimiz bölümü, bakım ipuçları, sık sorulan sorular
- Çerez bilgilendirme bandı

**Etkileşimli araçlar**
- 💰 Fiyat hesaplayıcı (2 hizmette %10, 3 ve üzeri hizmette %15 paket indirimi)
- 🧴 Cilt tipi testi
- ✨ "Günün Güzellik İpucu" butonu
- 🟢 Şu an açık / kapalı rozeti
- Çalışma saatleri tablosu ve Google Harita

**JavaScript form doğrulaması (istemci tarafı)**
- Boş alan, en az 3 harfli ad, en az 10 rakamlı telefon ve geçerli e-posta formatı kontrolü
- Hatalar sayfa yenilenmeden, alanın altında kırmızı mesajlarla gösterilir (Türkçe/İngilizce)
- Hata varsa form PHP'ye gönderilmez

**PHP Backend (`islem.php`)**
- Form verileri **POST** ile güvenli şekilde gönderilir
- Sunucu tarafında boş alan, e-posta ve telefon doğrulaması
- XSS koruması (`htmlspecialchars`, `trim`)
- Çalışma saatleri kontrolü (Hafta içi 09:00-18:00, Cumartesi 10:00-17:00, Pazar kapalı)
- Aynı saate çift randevu engelleme (dosya kilitleme ile)
- Kullanıcıya onay sayfası ve konfeti animasyonu
- `.htaccess` ile randevu kayıt dosyasının dışarıdan erişimi engellenir

## 🛠️ Kullanılan teknolojiler
Figma · Semantik HTML5 · CSS3 (Flexbox, Grid, Media Queries) · JavaScript (DOM) · PHP · Git / GitHub · Apache (XAMPP)

## ▶️ Nasıl çalıştırılır (PHP dahil)
1. [XAMPP](https://www.apachefriends.org) kurun ve **Apache**'yi başlatın.
2. Proje klasörünü `C:\xampp\htdocs\shinebeauty` içine kopyalayın.
3. Tarayıcıda `http://localhost/shinebeauty/index.html` adresini açın.
4. Randevu formunu doldurun; kayıtlar `randevular.txt` dosyasında tutulur (otomatik oluşur).

## 📁 Dosya yapısı

- `index.html` → Ana sayfa
- `style.css` → Tasarım
- `script.js` → JavaScript (etkileşimler, form doğrulama)
- `islem.php` → Randevu formunu işleyen PHP
- `.htaccess` → Kayıt dosyasını koruma
- `images/` → Görseller
- `goruntuler/` → README ekran görüntüleri

## 📸 Ekran Görüntüleri

### Anasayfa
![Anasayfa](goruntuler/anasayfa.png)

### Hizmetler
![Hizmetler](goruntuler/hizmet.png)

### Randevu formu
![Randevu formu](goruntuler/randevu-formu.png)

### Mobil görünüm
![Mobil görünüm](goruntuler/mobil.png)

# 💅 Shine Beauty | Güzellik Merkezi

HTML, CSS, JavaScript ve PHP ile hazırlanmış tek sayfalık güzellik merkezi web sitesi.

> Bu site eğitim amaçlı hazırlanmış bir ödev projesidir. Yorumlar, ekip bilgileri, fiyatlar ve iletişim bilgileri örnektir; gerçek bir işletmeyi temsil etmez.

🔗 **Canlı demo:** https://nehirakgl3553-afk.github.io/shinebeauty/
(Not: GitHub Pages PHP çalıştırmaz, bu yüzden demoda randevu formu çalışmaz. PHP kısmı için aşağıdaki "Nasıl çalıştırılır" bölümüne bakın.)

## ✨ Özellikler

**Arayüz**
- Hizmet kartları, filtre butonları ve "Detaylı Bilgi" ile açılan fiyat listeleri
- 🌙 Karanlık mod (tercih hatırlanır)
- 🇹🇷 / 🇬🇧 Türkçe - İngilizce dil değiştirme
- Mobil uyumlu tasarım ve hamburger menü
- Açılış animasyonu, kaydırınca beliren bölümler, fare ile parıltı efekti
- Kampanya şeridi, WhatsApp butonu, yukarı çık butonu, sosyal medya ikonları
- Müşteri yorumları kaydırıcısı, ekibimiz bölümü, bakım ipuçları
- Çerez bilgilendirme bandı

**Etkileşimli araçlar**
- 💰 Fiyat hesaplayıcı (2 hizmette %10, 3 ve üzeri hizmette %15 paket indirimi)
- 🧴 Cilt tipi testi
- ✨ "Günün Güzellik İpucu" butonu
- 🟢 Şu an açık / kapalı rozeti
- Çalışma saatleri tablosu ve Google Harita

**PHP Backend (`randevu.php`)**
- Form verileri **POST** ile güvenli şekilde gönderilir
- Boş alan, e-posta ve telefon doğrulaması
- XSS koruması (`htmlspecialchars`)
- Çalışma saatleri kontrolü (Hafta içi 09:00-18:00, Cumartesi 10:00-17:00, Pazar kapalı)
- Aynı saate çift randevu engelleme (dosya kilitleme ile)
- Kullanıcıya onay sayfası ve konfeti animasyonu
- `.htaccess` ile randevu kayıt dosyasının dışarıdan erişimi engellenir

## 🛠️ Kullanılan teknolojiler
HTML5 · CSS3 · JavaScript · PHP · Apache (XAMPP)

## ▶️ Nasıl çalıştırılır (PHP dahil)
1. [XAMPP](https://www.apachefriends.org) kurun ve **Apache**'yi başlatın.
2. Proje klasörünü `C:\xampp\htdocs\shinebeauty` içine kopyalayın.
3. Tarayıcıda `http://localhost/shinebeauty/index.html` adresini açın.
4. Randevu formunu doldurun; kayıtlar `randevular.txt` dosyasında tutulur (otomatik oluşur).

## 📁 Dosya yapısı

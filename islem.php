<?php
date_default_timezone_set('Europe/Istanbul');

// 1) Sadece POST ile gelen istekleri kabul et
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html#randevu');
    exit;
}

// 2) Verileri al ve baştaki/sondaki boşlukları temizle
$ad       = trim($_POST['ad'] ?? '');
$telefon  = trim($_POST['telefon'] ?? '');
$email    = trim($_POST['email'] ?? '');
$hizmet   = trim($_POST['hizmet'] ?? '');
$tarih    = trim($_POST['tarih'] ?? '');


$izinliHizmetler = ['Cilt Bakımı', 'Vücut Bakımı', 'Profesyonel Makyaj', 'Saç Tasarım'];
$hatalar = [];

// 3) Doğrulama (validasyon)
if (mb_strlen($ad) < 3 || mb_strlen($ad) > 60 || !preg_match('/^[\p{L}\s.\'-]+$/u', $ad)) {
    $hatalar[] = 'Ad Soyad en az 3 karakter olmalı ve sadece harf içermelidir.';
}

if (!preg_match('/^[0-9+\s()-]{10,18}$/', $telefon)) {
    $hatalar[] = 'Geçerli bir telefon numarası girin.';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $hatalar[] = 'Geçerli bir e-posta adresi girin.';
}

if (!in_array($hizmet, $izinliHizmetler, true)) {
    $hatalar[] = 'Lütfen listeden geçerli bir hizmet seçin.';
}

$tarihNesnesi = DateTime::createFromFormat('Y-m-d\TH:i', $tarih);
if (!$tarihNesnesi || $tarihNesnesi->format('Y-m-d\TH:i') !== $tarih) {
    $hatalar[] = 'Geçerli bir tarih ve saat seçin.';
} elseif ($tarihNesnesi < new DateTime()) {
    $hatalar[] = 'Geçmiş bir tarih için randevu alınamaz.';
} else {
    $gun = (int) $tarihNesnesi->format('N');   // 1=Pzt ... 7=Pazar
    $dakika = (int) $tarihNesnesi->format('G') * 60 + (int) $tarihNesnesi->format('i');

    if ($gun === 7) {
        $hatalar[] = 'Pazar günü kapalıyız. Lütfen başka bir gün seçin.';
    } elseif ($gun === 6) {
        if ($dakika < 10 * 60 || $dakika > 17 * 60) {
            $hatalar[] = 'Cumartesi günleri randevu saatleri 10:00 - 17:00 arasındadır.';
        }
    } else {
        if ($dakika < 9 * 60 || $dakika > 18 * 60) {
            $hatalar[] = 'Hafta içi randevu saatleri 09:00 - 18:00 arasındadır.';
        }
    }
}

// 4) Hata yoksa çakışma kontrolü yap ve kaydet
$dolu = false;

if (empty($hatalar)) {
    $temiz = function ($metin) {
        return str_replace(["\r", "\n", '|'], ' ', $metin);
    };

        $yeniSatir = date('d.m.Y H:i:s') . ' | '
               . $temiz($ad) . ' | '
               . $temiz($telefon) . ' | '
               . $temiz($email) . ' | '
               . $temiz($hizmet) . ' | '
               . $tarihNesnesi->format('d.m.Y H:i') . PHP_EOL;
    $dosya = fopen(__DIR__ . '/randevular.txt', 'c+');

    if ($dosya && flock($dosya, LOCK_EX)) {
        // Kayıtlı randevulara bak: 60 dakikadan yakın biri var mı?
        while (($okunan = fgets($dosya)) !== false) {
            $alanlar = explode(' | ', trim($okunan));
            $eski = DateTime::createFromFormat('d.m.Y H:i', end($alanlar));

            if ($eski && abs($eski->getTimestamp() - $tarihNesnesi->getTimestamp()) < 3600) {
                $dolu = true;
                break;
            }
        }

        if (!$dolu) {
            fseek($dosya, 0, SEEK_END);
            fwrite($dosya, $yeniSatir);
        }

        flock($dosya, LOCK_UN);
        fclose($dosya);
    } else {
        $hatalar[] = 'Kayıt dosyasına erişilemedi, lütfen tekrar deneyin.';
    }

    if ($dolu) {
        $hatalar[] = 'Seçtiğiniz saat dolu. Lütfen en az 1 saat farklı bir saat seçin.';
    }
}

$basarili = empty($hatalar);
// 5) Ekrana yazarken zararlı kodları etkisiz hale getir
function guvenli($metin) {
    return htmlspecialchars($metin, ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Randevu Sonucu | Shine Beauty</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        .sonuc-sayfa { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 30px 15px; }
        .sonuc-kutu { max-width: 520px; width: 100%; background: #f9e1f8; border: 1px solid #c99bc9; border-radius: 14px; padding: 30px 25px; box-shadow: 0 3px 10px rgba(0,0,0,0.12); }
        .sonuc-kutu h1 { color: #4b304b; font-size: 24px; margin-bottom: 15px; text-align: center; }
        .sonuc-kutu ul { list-style: none; margin: 15px 0 22px; }
        .sonuc-kutu li { padding: 8px 0; border-bottom: 1px dotted #c99bc9; }
        .sonuc-kutu .hata li { color: #a02020; }
        .sonuc-kutu .buton { display: block; text-align: center; }
        body.koyu .sonuc-kutu { background: #2d252d; border-color: #5a405a; }
        body.koyu .sonuc-kutu h1 { color: #f3d6f0; }
                .konfeti {
            position: fixed;
            top: -20px;
            z-index: 9999;
            pointer-events: none;
            animation-name: konfetiDus;
            animation-timing-function: linear;
            animation-fill-mode: forwards;
        }

        @keyframes konfetiDus {
            to {
                transform: translate(var(--yan), 105vh) rotate(var(--don));
                opacity: 0.9;
            }
        }
    </style>
</head>
<body>
<script>if (localStorage.getItem('tema') === 'koyu') document.body.classList.add('koyu');</script>

<main class="sonuc-sayfa">
    <div class="sonuc-kutu">

    <?php if ($basarili): ?>

        <h1>✅ Randevunuz Alındı!</h1>
        <p>Teşekkürler <strong><?= guvenli($ad) ?></strong>, randevu talebiniz başarıyla kaydedildi.</p>
        <ul>
            <li><strong>Telefon:</strong> <?= guvenli($telefon) ?></li>
            <li><strong>E-posta:</strong> <?= guvenli($email) ?></li>
            <li><strong>Hizmet:</strong> <?= guvenli($hizmet) ?></li>
            <li><strong>Tarih:</strong> <?= guvenli($tarihNesnesi->format('d.m.Y H:i')) ?></li>

        </ul>
        <p>En kısa sürede sizinle iletişime geçeceğiz.</p>

    <?php else: ?>

        <h1>⚠️ <?= $dolu ? 'Saat Dolu' : 'Form Hatalı' ?></h1>
        <p>Lütfen aşağıdaki hataları düzeltip tekrar deneyin:</p>
        <ul class="hata">
            <?php foreach ($hatalar as $hata): ?>
                <li><?= guvenli($hata) ?></li>
            <?php endforeach; ?>
        </ul>

    <?php endif; ?>

        <a href="index.html#randevu" class="buton">← Siteye Dön</a>
    </div>
</main>
<?php if ($basarili): ?>
<script>
(function () {

    var renkler = ['#b45db4', '#e39be3', '#f3c6f0', '#ffd27a', '#8e4a8e', '#ff8fb8'];
    var adet = 110;

    for (var i = 0; i < adet; i++) {
        var p = document.createElement('span');
        p.className = 'konfeti';

        var boyut = 6 + Math.random() * 8;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.width = boyut + 'px';
        p.style.height = (boyut * (Math.random() > 0.5 ? 1 : 0.5)) + 'px';
        p.style.backgroundColor = renkler[Math.floor(Math.random() * renkler.length)];
        p.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
        p.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
        p.style.animationDelay = (Math.random() * 1.2) + 's';
        p.style.setProperty('--yan', (Math.random() * 160 - 80) + 'px');
        p.style.setProperty('--don', (Math.random() * 900 - 450) + 'deg');

        document.body.appendChild(p);
    }

    // 7 saniye sonra hepsini temizle
    setTimeout(function () {
        document.querySelectorAll('.konfeti').forEach(function (k) { k.remove(); });
    }, 7000);
})();
</script>
<?php endif; ?>
</body>
</html>
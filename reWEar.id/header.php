<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $judul ?> | rewear.id</title>
  <link rel="icon" href="assets/favicon.ico">
  <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Space+Grotesk:wght@400;600&display=swap" rel="stylesheet">
  <link href="css/styles.css" rel="stylesheet">
  <link href="css/custom.css" rel="stylesheet">
</head>
<body>
<?php
$menu = $admin
  ? ['admin.php' => 'Dashboard', 'pesanan.php' => 'Pesanan', 'katalog.php' => 'Produk', 'kelola.php' => 'Kelola Produk', 'titipan.php' => 'Titipan']
  : ['index.php' => 'Beranda', 'katalog.php' => 'Katalog', 'mixmatch.php' => 'Mix &amp; Match', 'titipjual.php' => 'Titip Jual', 'checkout.php' => 'Checkout'];
?>
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand" href="<?= $admin ? 'admin.php' : 'index.php' ?>">rewear.id<?= $admin ? ' Admin' : '' ?></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Buka menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto">
          <?php foreach ($menu as $link => $teks): ?>
            <li class="nav-item"><a class="nav-link <?= $hal === $link ? 'active' : '' ?>" href="<?= $link ?>"><?= $teks ?></a></li>
          <?php endforeach; ?>
        </ul>
        <?php if ($sesi): ?>
          <a class="btn text-light me-2" href="logout.php">Keluar (<?= htmlspecialchars($sesi['nama']) ?>)</a>
        <?php else: ?>
          <a class="btn text-light me-2" href="masuk.php">Masuk</a>
        <?php endif; ?>
        <?php if (!$admin): ?><a class="btn btn-utama" href="checkout.php">Keranjang (<span id="jumlah">0</span>)</a><?php endif; ?>
      </div>
    </div>
  </nav>

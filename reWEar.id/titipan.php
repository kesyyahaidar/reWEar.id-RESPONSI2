<?php
require 'config.php';
if (!$admin) { header('Location: masuk.php'); exit; }
$judul = 'Titipan';
require 'header.php';
?>
  <main class="container py-5">
    <h1>Pengajuan titip jual</h1>
    <p id="info" role="status">Memuat...</p>
    <div class="table-responsive"><table class="table" id="titipan"></table></div>
  </main>
<?php require 'footer.php'; ?>

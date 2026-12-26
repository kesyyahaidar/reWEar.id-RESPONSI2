<?php
require 'config.php';
$judul = 'Dashboard';
require 'header.php';
?>


  <main class="container py-5">
    <div class="panel">
      <h1 class="h2">Penghasilan 6 bulan terakhir</h1>
      <p id="info" role="status">Memuat...</p>
      <div id="legenda" class="d-flex flex-wrap gap-3 mb-3"></div>
      <div id="grafik" class="grafik"></div>
      <div id="ringkas" class="row g-3 mt-1"></div>
    </div>
  </main>
<?php require 'footer.php'; ?>

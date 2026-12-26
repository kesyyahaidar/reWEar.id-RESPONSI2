<?php
require 'config.php';
$judul = 'Pesanan';
require 'header.php';
?>


  <main class="container py-5">
    <h1>Daftar pesanan</h1>
    <p id="info" role="status">Memuat...</p>
    <div class="table-responsive"><table class="table" id="tabel"></table></div>
  </main>
<?php require 'footer.php'; ?>

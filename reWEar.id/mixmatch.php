<?php
require 'config.php';
$judul = 'Mix & Match';
require 'header.php';
?>


  <main class="container py-5">
    <h1>Mix &amp; match sesuai budget</h1>
    <p>Kami acak satu atasan dan satu bawahan yang masih tersedia.</p>
    <form id="mix" class="row g-2 my-3">
      <div class="col-md-5"><input class="form-control" id="budget" type="number" min="0" step="5000" value="200000" aria-label="Budget" required></div>
      <div class="col-md-4"><select class="form-select" id="gaya" aria-label="Gaya"><option value="">Gaya bebas</option><option>Kasual</option><option>Vintage</option></select></div>
      <div class="col-md-3"><button class="btn btn-utama w-100">Acak</button></div>
    </form>
    <p id="info" role="status"></p>
    <div id="hasil" class="row g-4"></div>
  </main>
<?php require 'footer.php'; ?>

<?php
require 'config.php';
$judul = 'Beranda';
require 'header.php';
?>


  <header class="hero">
    <div class="container">
      <h1>Baju lama, cerita baru</h1>
      <p>Thrift pilihan, layak pakai, dan tiap model cuma ada satu.</p>
      <a class="btn btn-utama btn-lg" href="katalog.php">Lihat koleksi</a>
    </div>
  </header>
  <section class="container py-5">
    <h2>Kenapa thrift?</h2>
    <p class="teks">Memakai ulang pakaian memperpanjang umurnya dan mengurangi limbah tekstil. Kami memilih, mencuci, dan memeriksa tiap baju sebelum dijual.</p>
    <h2 class="mt-5">Cara pesan</h2>
    <ol class="teks"><li>Pilih baju di Katalog.</li><li>Masukkan ke keranjang.</li><li>Isi data di Checkout, lalu kirim pesanan.</li></ol>
  </section>
<?php require 'footer.php'; ?>

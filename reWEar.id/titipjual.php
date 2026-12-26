<?php
require 'config.php';
if ($admin) { header('Location: titipan.php'); exit; }
if (!$sesi) { header('Location: masuk.php'); exit; }
$judul = 'Titip Jual';
require 'header.php';
?>
  <main class="container py-5" style="max-width:560px">
    <h1>Titip Jual</h1>
    <p>Isi data bajumu. Kalau diterima, kami hubungi lewat WhatsApp untuk minta foto dan detail lainnya.</p>
    <form id="titip" class="vstack gap-3">
      <input class="form-control" name="nama" placeholder="Nama kamu" required>
      <input class="form-control" name="wa" type="tel" pattern="[0-9+]{9,15}" placeholder="Nomor WhatsApp" required>
      <input class="form-control" name="barang" placeholder="Nama baju" required>
      <select class="form-select" name="kategori" aria-label="Kategori"><option>Atasan</option><option>Bawahan</option><option>Outer</option></select>
      <input class="form-control" name="ukuran" placeholder="Ukuran" required>
      <input class="form-control" name="harga" type="number" min="1000" placeholder="Harga yang diinginkan (Rp)" required>
      <textarea class="form-control" name="catatan" placeholder="Kondisi, bahan, atau catatan lain"></textarea>
      <button class="btn btn-utama">Kirim pengajuan</button>
      <p id="info" role="status"></p>
    </form>
  </main>
<?php require 'footer.php'; ?>

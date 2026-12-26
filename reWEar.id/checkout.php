<?php
require 'config.php';
$judul = 'Checkout';
require 'header.php';
?>


  <main class="container py-5">
    <h1>Checkout</h1>
    <div class="row g-5 mt-1">
      <div class="col-lg-6">
        <ul id="keranjang" class="list-group mb-3"></ul>
        <p class="fs-4">Jumlah: <span id="item">0</span> item<br>Total: <strong id="total">Rp0</strong></p>
      </div>
      <form id="form" class="col-lg-6 vstack gap-3">
        <input class="form-control" name="nama" placeholder="Nama lengkap" aria-label="Nama lengkap" required>
        <input class="form-control" name="wa" type="tel" pattern="[0-9+]{9,15}" placeholder="Nomor WhatsApp" aria-label="Nomor WhatsApp" required>
        <textarea class="form-control" name="alamat" placeholder="Alamat pengiriman" aria-label="Alamat pengiriman" required></textarea>
        <select class="form-select" name="bayar" aria-label="Metode bayar" required><option value="">Pilih metode bayar</option><option>Transfer bank</option><option>QRIS</option><option>COD</option></select>
        <button class="btn btn-utama btn-lg" id="kirim">Kirim pesanan</button>
        <p id="pesan" role="status"></p>
      </form>
    </div>
  </main>
<?php require 'footer.php'; ?>

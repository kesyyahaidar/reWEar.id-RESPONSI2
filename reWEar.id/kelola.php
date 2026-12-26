<?php
require 'config.php';
if (!$admin) { header('Location: masuk.php'); exit; }
$_SESSION['csrf'] ??= bin2hex(random_bytes(16));
$produk = require 'data.php';
$info = '';

function simpan(array $produk): bool {
    if (!is_dir(__DIR__ . '/data')) mkdir(__DIR__ . '/data');
    return file_put_contents(__DIR__ . '/data/produk.json', json_encode(array_values($produk), JSON_PRETTY_PRINT), LOCK_EX) !== false;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '')) {
    if (isset($_POST['hapus'])) {
        $produk = array_filter($produk, fn($p) => $p['id'] !== $_POST['hapus']);
        $info = simpan($produk) ? 'Produk dihapus.' : 'Gagal menyimpan.';
    } else {
        // Mengecek yang diunggah adalah gambar
        $f = $_FILES['foto'] ?? null;
        $cek = ($f && $f['error'] === 0 && $f['size'] <= 2000000) ? getimagesize($f['tmp_name']) : false;
        $ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$cek['mime'] ?? ''] ?? null;
        $id = 'P' . time();
        if ($ext && (is_dir(__DIR__ . '/data') || mkdir(__DIR__ . '/data')) && move_uploaded_file($f['tmp_name'], __DIR__ . "/data/$id.$ext")) {
            $baru = ['id' => $id];
            foreach (['nama', 'kategori', 'ukuran', 'kondisi', 'gaya'] as $k) $baru[$k] = htmlspecialchars(trim($_POST[$k] ?? ''));
            $baru['harga'] = max(0, (int) ($_POST['harga'] ?? 0));
            $baru['foto'] = "data/$id.$ext";
            $produk[] = $baru;
            $info = simpan($produk) ? 'Produk ditambahkan.' : 'Gagal menyimpan.';
        } else {
            $info = 'Foto harus JPG, PNG, atau WEBP, maksimal 2 MB.';
        }
    }
}
$judul = 'Kelola Produk';
require 'header.php';
?>
  <main class="container py-5">
    <h1>Kelola produk</h1>
    <p role="status"><?= $info ?></p>
    <form method="post" enctype="multipart/form-data" class="row g-2 mb-4">
      <input type="hidden" name="csrf" value="<?= $_SESSION['csrf'] ?>">
      <div class="col-md-4"><input class="form-control" name="nama" placeholder="Nama baju" required></div>
      <div class="col-md-2"><select class="form-select" name="kategori" aria-label="Kategori"><option>Atasan</option><option>Bawahan</option><option>Outer</option></select></div>
      <div class="col-md-2"><select class="form-select" name="gaya" aria-label="Gaya"><option>Kasual</option><option>Vintage</option></select></div>
      <div class="col-md-2"><input class="form-control" name="ukuran" placeholder="Ukuran" required></div>
      <div class="col-md-2"><input class="form-control" name="kondisi" placeholder="Kondisi 9/10" required></div>
      <div class="col-md-3"><input class="form-control" name="harga" type="number" min="1000" placeholder="Harga" required></div>
      <div class="col-md-6"><input class="form-control" name="foto" type="file" accept="image/jpeg,image/png,image/webp" required></div>
      <div class="col-md-3"><button class="btn btn-utama w-100">Tambah produk</button></div>
    </form>
    <form method="post" onsubmit="return confirm('Hapus produk ini?')">
      <input type="hidden" name="csrf" value="<?= $_SESSION['csrf'] ?>">
      <table class="table align-middle">
        <?php foreach (array_reverse($produk) as $p): ?>
          <tr><td><img src="<?= $p['foto'] ?>" width="48" alt=""></td><td><?= $p['nama'] ?></td><td>Rp<?= number_format($p['harga'], 0, ',', '.') ?></td>
          <td class="text-end"><button class="btn btn-sm btn-outline-danger" name="hapus" value="<?= $p['id'] ?>">Hapus</button></td></tr>
        <?php endforeach; ?>
      </table>
    </form>
  </main>
<?php require 'footer.php'; ?>

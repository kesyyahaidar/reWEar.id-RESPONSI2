<?php
require 'config.php';
$info = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // PHP mengirim data login ke spreadsheets
    $ch = curl_init(URL_API);
    curl_setopt_array($ch, [CURLOPT_POSTFIELDS => json_encode($_POST), CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 30]);
    $hasil = json_decode((string) curl_exec($ch), true);
    if (!empty($hasil['ok'])) {
        session_regenerate_id(true);
        $_SESSION['sesi'] = $hasil;
        header('Location: ' . ($hasil['role'] === 'admin' ? 'admin.php' : 'katalog.php'));
        exit;
    }
    $info = $hasil === null ? 'Gagal terhubung ke spreadsheet.' : 'Email/kata sandi salah, atau email sudah terdaftar.';
}
$judul = 'Masuk';
require 'header.php';
?>
  <main class="container py-5" style="max-width:420px">
    <h1>Masuk</h1>
    <form method="post" class="vstack gap-3">
      <input class="form-control" name="nama" placeholder="Nama (untuk daftar)" aria-label="Nama">
      <input class="form-control" name="user" type="email" placeholder="Email" aria-label="Email" required>
      <input class="form-control" name="pass" type="password" minlength="6" placeholder="Kata sandi" aria-label="Kata sandi" required>
      <button class="btn btn-utama" name="aksi" value="masuk">Masuk</button>
      <button class="btn filter" name="aksi" value="daftar">Daftar akun baru</button>
      <p><?= $info ?></p>
    </form>
  </main>
<?php require 'footer.php'; ?>

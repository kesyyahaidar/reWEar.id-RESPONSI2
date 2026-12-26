<?php
session_start();
const URL_API = 'https://script.google.com/macros/s/AKfycbxHkVYRz8mulInRYQEg8enYpT_WQSZF2U2W9SbJhC5hXIeYEoCCmQ6uuR2h7g5Y7RRI/exec';
$sesi = $_SESSION['sesi'] ?? null;
$admin = ($sesi['role'] ?? '') === 'admin';
$hal = basename($_SERVER['PHP_SELF']);
// Hak akses diatur di server
if ($admin && in_array($hal, ['index.php', 'mixmatch.php', 'checkout.php'])) { header('Location: admin.php'); exit; }
if (!$admin && in_array($hal, ['admin.php', 'pesanan.php'])) { header('Location: masuk.php'); exit; }

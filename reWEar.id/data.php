<?php
$file = __DIR__ . '/data/produk.json';
return is_file($file) ? json_decode(file_get_contents($file), true) : require __DIR__ . '/produk.php';

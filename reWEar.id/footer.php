  <footer class="py-4 text-center">rewear.id &copy; <?= date('Y') ?>, thrift pilihan dari Yogyakarta</footer>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    const PRODUK = <?= json_encode(require 'data.php') ?>;
    const URL_API = <?= json_encode(URL_API) ?>;
    const SESI = <?= json_encode($sesi, JSON_HEX_TAG) ?>;
  </script>
  <script src="js/scripts.js"></script>
  <script src="js/fitur.js"></script>
  <?php if (in_array($hal, ['admin.php', 'pesanan.php'])): ?><script src="js/admin.js"></script><?php endif; ?>
  <?php if (in_array($hal, ['titipjual.php', 'titipan.php'])): ?><script src="js/titip.js"></script><?php endif; ?>
</body>
</html>

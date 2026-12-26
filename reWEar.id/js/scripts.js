const $ = id => document.getElementById(id);
const rp = n => 'Rp' + n.toLocaleString('id-ID');
let keranjang = JSON.parse(localStorage.getItem('keranjang') || '[]');
const sesi = SESI;
const admin = sesi?.role === 'admin';
let terjual = [], kategori = 'Semua';

function tampil() {
  keranjang = keranjang.filter(id => !terjual.includes(id) && PRODUK.some(p => p.id === id));
  localStorage.setItem('keranjang', JSON.stringify(keranjang));
  if ($('jumlah')) $('jumlah').textContent = keranjang.length;

  if ($('katalog')) {
    $('filter').innerHTML = ['Semua', ...new Set(PRODUK.map(p => p.kategori))]
      .map(k => `<button class="btn filter ${k === kategori ? 'aktif' : ''}" data-kategori="${k}">${k}</button>`).join('');
    $('katalog').innerHTML = PRODUK.filter(p => kategori === 'Semua' || p.kategori === kategori).map(p => {
      const sold = terjual.includes(p.id), ada = keranjang.includes(p.id);
      return `<div class="col-6 col-lg-3"><div class="card kartu">
        <img src="${p.foto}" alt="${p.nama}">
        <div class="card-body d-flex flex-column">
          <h2 class="h4">${p.nama}</h2>
          <p class="small mb-1">Ukuran ${p.ukuran}, kondisi ${p.kondisi}</p>
          <p class="harga">${rp(p.harga)}</p>
          ${admin
            ? `<p class="mt-auto mb-0"><span class="badge ${sold ? 'bg-danger' : 'bg-success'}">${sold ? 'Terjual' : 'Tersedia'}</span> <small>ID ${p.id}</small></p>`
            : `<button class="btn btn-utama mt-auto" data-tambah="${p.id}" ${sold || ada ? 'disabled' : ''}>${sold ? 'Sold' : ada ? 'Di keranjang' : 'Tambah ke keranjang'}</button>`}
        </div></div></div>`;
    }).join('');
  }

  if (admin && $('katalog')) {
    const n = PRODUK.filter(p => terjual.includes(p.id)).length;
    document.querySelector('main h1').textContent = `Stok produk: ${PRODUK.length - n} tersedia, ${n} terjual`;
  }

  if ($('keranjang')) {
    const isi = PRODUK.filter(p => keranjang.includes(p.id));
    $('keranjang').innerHTML = isi.map(p => `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${p.nama}<br><small>${rp(p.harga)}</small></span>
      <button class="btn btn-sm btn-outline-danger" data-hapus="${p.id}">Hapus</button></li>`).join('')
      || '<li class="list-group-item">Keranjang kosong. <a href="katalog.php">Pilih baju</a></li>';
    $('item').textContent = isi.length;
    $('total').textContent = rp(isi.reduce((t, p) => t + p.harga, 0));
    $('kirim').disabled = !isi.length;
  }
}

document.addEventListener('click', e => {
  const d = e.target.dataset;
  if (d.kategori) kategori = d.kategori;
  else if (d.tambah) keranjang.push(d.tambah);
  else if (d.hapus) keranjang = keranjang.filter(id => id !== d.hapus);
  else return;
  tampil();
});

$('form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const pesan = $('pesan');
  if (!URL_API) { pesan.textContent = 'Spreadsheet belum terhubung. Isi URL_API di js/produk.js.'; return; }
  const isi = PRODUK.filter(p => keranjang.includes(p.id));
  if (!sesi) { location.href = 'masuk.php'; return; }
  const data = { token: sesi.token, ...Object.fromEntries(new FormData(e.target)),
    ids: isi.map(p => p.id), produk: isi.map(p => p.nama).join(', '),
    total: isi.reduce((t, p) => t + p.harga, 0) };
  $('kirim').disabled = true;
  pesan.textContent = 'Mengirim pesanan...';
  try {
    const hasil = await (await fetch(URL_API, { method: 'POST', body: JSON.stringify(data) })).json();
    if (hasil.login) { location.href = 'logout.php'; return; }
    terjual = hasil.terjual;
    if (hasil.ok) { keranjang = []; e.target.reset(); pesan.textContent = 'Pesanan terkirim. Kami akan menghubungimu lewat WhatsApp.'; }
    else pesan.textContent = 'Ada baju yang baru saja terjual. Cek lagi keranjangmu.';
  } catch {
    pesan.textContent = 'Pesanan gagal terkirim. Cek internet, lalu coba lagi.';
  }
  tampil();
});

tampil();
if (URL_API) fetch(URL_API).then(r => r.json()).then(h => { terjual = h.terjual; tampil(); }).catch(() => {});

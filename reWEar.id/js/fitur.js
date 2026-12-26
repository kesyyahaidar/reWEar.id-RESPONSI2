const kirimApi = data => fetch(URL_API, { method: 'POST', body: JSON.stringify(data) }).then(r => r.json());

// Mix & match
let pasangan = [];
$('mix')?.addEventListener('submit', e => {
  e.preventDefault();
  const budget = Number($('budget').value), gaya = $('gaya').value;
  const ada = k => PRODUK.filter(p => p.kategori === k && !terjual.includes(p.id) && (!gaya || p.gaya === gaya));
  const semua = ada('Atasan').flatMap(a => ada('Bawahan').map(b => [a, b])).filter(([a, b]) => a.harga + b.harga <= budget);
  if (!semua.length) { $('hasil').innerHTML = ''; $('info').textContent = 'Belum ada padanan. Naikkan budget atau ganti gaya.'; return; }
  pasangan = semua[Math.floor(Math.random() * semua.length)];
  $('hasil').innerHTML = pasangan.map(p => `<div class="col-6 col-md-4"><div class="card kartu">
    <img src="${p.foto}" alt="${p.nama}"><div class="card-body"><h2 class="h4">${p.nama}</h2><p class="harga">${rp(p.harga)}</p></div></div></div>`).join('')
    + '<div class="col-12"><button class="btn btn-utama" id="ambil">Tambah keduanya ke keranjang</button></div>';
  $('info').textContent = 'Total ' + rp(pasangan[0].harga + pasangan[1].harga);
});
document.addEventListener('click', e => {
  if (e.target.id !== 'ambil') return;
  keranjang = [...new Set([...keranjang, ...pasangan.map(p => p.id)])];
  tampil();
  e.target.textContent = 'Sudah di keranjang';
});


$('titip')?.addEventListener('submit', async e => {
  e.preventDefault();
  const tombol = e.target.querySelector('button');
  tombol.disabled = true;
  $('info').textContent = 'Mengirim...';
  const h = await kirimApi({ ...Object.fromEntries(new FormData(e.target)), aksi: 'titip', token: sesi.token }).catch(() => ({}));
  if (h.login) location.href = 'logout.php';
  if (h.ok) e.target.reset();
  $('info').textContent = h.ok ? 'Pengajuan terkirim. Tunggu kabar dari kami lewat WhatsApp.' : 'Gagal mengirim. Coba lagi.';
  tombol.disabled = false;
});

async function muat() {
  const h = await kirimApi({ aksi: 'titipan', token: sesi.token }).catch(() => ({}));
  if (!h.ok) { $('info').textContent = 'Gagal memuat. Keluar lalu masuk lagi, dan pastikan Code.gs sudah di-deploy ulang.'; return; }
  $('info').textContent = h.data.length + ' pengajuan';
  $('titipan').innerHTML = '';
  const kepala = $('titipan').insertRow();
  ['Tanggal', 'Nama', 'WhatsApp', 'Barang', 'Kategori', 'Ukuran', 'Harga', 'Catatan', 'Status', 'Aksi'].forEach(t => kepala.insertCell().textContent = t);
  h.data.forEach(([tgl, id, nama, wa, barang, ...sisa]) => {
    const tr = $('titipan').insertRow();
    [tgl, nama, wa, barang, ...sisa].forEach(v => tr.insertCell().textContent = v);
    const sel = tr.insertCell(), status = sisa[sisa.length - 1];
    if (status === 'Menunggu') {
      [['Terima', 'Diterima', 'btn-success'], ['Tolak', 'Ditolak', 'btn-outline-danger']].forEach(([teks, baru, gaya]) => {
        const b = document.createElement('button');
        b.className = 'btn btn-sm me-1 ' + gaya;
        b.textContent = teks;
        b.onclick = async () => { b.disabled = true; await kirimApi({ aksi: 'putus', token: sesi.token, id, status: baru }).catch(() => {}); muat(); };
        sel.append(b);
      });
    } else if (status === 'Diterima') {
      const a = document.createElement('a');
      a.className = 'btn btn-sm btn-utama';
      a.textContent = 'Chat WhatsApp';
      a.target = '_blank';
      const pesan = `Halo ${nama}, pengajuan titip jual "${barang}" kamu diterima rewear.id. Boleh kirim foto dan detail lengkapnya?`;
      a.href = `https://wa.me/${wa.replace(/\D/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(pesan)}`;
      sel.append(a);
    }
  });
}
if ($('titipan')) muat();

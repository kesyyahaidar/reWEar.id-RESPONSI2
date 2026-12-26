const METODE = [['Transfer bank', '#2f5d8a'], ['QRIS', '#b5492d'], ['COD', '#d9a530']];
const jumlahkan = list => list.reduce((t, x) => t + x.total, 0);
const kotak = warna => `<span class="kotak" style="background:${warna}"></span>`;

function dashboard(rekap) {
  const kini = new Date();
  const bulan = [5, 4, 3, 2, 1, 0].map(i => {
    const b = new Date(kini.getFullYear(), kini.getMonth() - i, 1);
    const isi = rekap.filter(x => { const t = new Date(x.waktu); return t.getMonth() === b.getMonth() && t.getFullYear() === b.getFullYear(); });
    return { nama: b.toLocaleString('id-ID', { month: 'short' }), isi };
  });
  const maks = Math.max(1, ...bulan.map(b => jumlahkan(b.isi)));
  const semua = bulan.flatMap(b => b.isi), total = jumlahkan(semua);
  $('legenda').innerHTML = METODE.map(([m, w]) => `<span>${kotak(w)} ${m}</span>`).join('');
  $('grafik').innerHTML = bulan.map(b => `<div class="kolom">
    <div class="batang"><b>${jumlahkan(b.isi) ? 'Rp' + (jumlahkan(b.isi) / 1000).toLocaleString('id-ID') + ' rb' : ''}</b>
    ${[...METODE].reverse().map(([m, w]) => {
      const n = jumlahkan(b.isi.filter(x => x.bayar === m));
      return n ? `<i style="height:${n / maks * 240}px;background:${w}" title="${m}: ${rp(n)}"></i>` : '';
    }).join('')}</div><span>${b.nama}</span></div>`).join('');
  $('ringkas').innerHTML = METODE.map(([m, w]) => {
    const n = jumlahkan(semua.filter(x => x.bayar === m));
    return `<div class="col-md-4"><div class="ringkas">${kotak(w)} ${m}<strong>${rp(n)}</strong><small>${total ? Math.round(n / total * 100) : 0}%</small></div></div>`;
  }).join('');
  $('info').textContent = `Total ${rp(total)} dari ${semua.length} pesanan`;
}

function daftar(data) {
  $('tabel').innerHTML = '';
  data.forEach((baris, n) => {
    const tr = $('tabel').insertRow();
    baris.forEach(v => tr.insertCell().textContent = v);
    if (!n) return;
    const b = document.createElement('button');
    b.className = 'btn btn-sm btn-outline-danger';
    b.textContent = 'Hapus';
    b.onclick = async () => {
      if (!confirm('Hapus pesanan ini?')) return;
      b.disabled = true;
      const r = await kirimApi({ aksi: 'hapus', token: sesi.token, ids: baris[5] }).catch(() => ({}));
      if (r.ok) location.reload();
      else { b.disabled = false; $('info').textContent = 'Gagal menghapus. Coba masuk ulang.'; }
    };
    tr.insertCell().append(b);
  });
  $('info').textContent = (data.length - 1) + ' pesanan';
}

if (!admin) location.replace('masuk.php');
else kirimApi({ aksi: 'pesanan', token: sesi.token }).then(h => {
  if (!h.ok) { $('info').textContent = 'Sesi habis. Klik Keluar, lalu masuk lagi.'; return; }
  if ($('grafik')) h.rekap ? dashboard(h.rekap) : $('info').textContent = 'Apps Script belum versi baru. Deploy ulang dulu.';
  else daftar(h.data);
}).catch(() => $('info').textContent = 'Gagal memuat. Coba muat ulang.');

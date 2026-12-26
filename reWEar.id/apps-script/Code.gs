function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName('Pesanan');
  if (!s) {
    s = ss.insertSheet('Pesanan');
    s.appendRow(['Tanggal', 'Nama', 'WhatsApp', 'Alamat', 'Bayar', 'ID Produk', 'Produk', 'Jumlah', 'Total']);
  }
  return s;
}
function terjual_() {
  return sheet_().getDataRange().getValues().slice(1)
    .flatMap(r => String(r[5]).split(',').map(x => x.trim()).filter(String));
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return json_({ terjual: terjual_() }); }
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.aksi === 'daftar' || d.aksi === 'masuk') return json_(akun_(d));
    const role = CacheService.getScriptCache().get(String(d.token));
    if (d.aksi === 'pesanan') {
      if (role !== 'admin') return json_({ ok: false });
      const r = sheet_().getDataRange();
      const rekap = r.getValues().slice(1).map(x => ({ waktu: new Date(x[0]).getTime(), bayar: x[4], total: Number(x[8]) }));
      return json_({ ok: true, data: r.getDisplayValues(), rekap: rekap });
    }
    if (d.aksi === 'hapus') {
      if (role !== 'admin') return json_({ ok: false });
      const s = sheet_();
      const i = s.getDataRange().getValues().findIndex((r, n) => n > 0 && String(r[5]) === d.ids);
      if (i > 0) s.deleteRow(i + 1);
      return json_({ ok: i > 0 });
    }
    if (!role) return json_({ ok: false, login: true });
    if (['titip', 'titipan', 'putus'].includes(d.aksi)) return json_(titip_(d, role));
    const sudah = terjual_();
    if (d.ids.some(id => sudah.includes(id))) return json_({ ok: false, terjual: sudah });
    const t = v => "'" + v; // simpan sebagai teks (angka 0 di depan tidak hilang)
    sheet_().appendRow([new Date(), t(d.nama), t(d.wa), t(d.alamat), t(d.bayar), t(d.ids.join(', ')), t(d.produk), d.ids.length, Number(d.total)]);
    SpreadsheetApp.flush();
    return json_({ ok: true, terjual: sudah.concat(d.ids) });
  } finally { lock.releaseLock(); }
}

// Kata sandi admin: Project Settings > Script Properties > ADMIN_PASS
function sesi_(role, nama) {
  const token = Utilities.getUuid();
  CacheService.getScriptCache().put(token, role, 21600); // 6 jam
  return { ok: true, token: token, role: role, nama: nama };
}
function hash_(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s));
}
function akun_(d) {
  d.user = String(d.user).trim().toLowerCase();
  if (d.user === 'cust@gmail.com') { // akun demo
    return d.aksi === 'masuk' && d.pass === 'masuk123' ? sesi_('cust', 'Customer') : { ok: false };
  }
  if (d.user === 'admin@gmail.com') {
    const p = PropertiesService.getScriptProperties().getProperty('ADMIN_PASS');
    return d.aksi === 'masuk' && p && d.pass === p ? sesi_('admin', 'Admin') : { ok: false };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName('Akun');
  if (!s) { s = ss.insertSheet('Akun'); s.appendRow(['Email', 'Nama', 'Salt', 'Hash']); }
  const r = s.getDataRange().getValues().slice(1).find(x => String(x[0]) === d.user);
  if (d.aksi === 'masuk') return r && hash_(r[2] + d.pass) === r[3] ? sesi_('cust', r[1]) : { ok: false };
  if (r || !d.nama) return { ok: false };
  const salt = Utilities.getUuid();
  s.appendRow(["'" + d.user, "'" + d.nama, salt, hash_(salt + d.pass)]);
  SpreadsheetApp.flush();
  return sesi_('cust', d.nama);
}

function titip_(d, role) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName('Titip');
  if (!s) { s = ss.insertSheet('Titip'); s.appendRow(['Tanggal', 'ID', 'Nama', 'WhatsApp', 'Barang', 'Kategori', 'Ukuran', 'Harga', 'Catatan', 'Status']); }
  const t = v => "'" + v;
  if (d.aksi === 'titip') {
    s.appendRow([new Date(), Utilities.getUuid(), t(d.nama), t(d.wa), t(d.barang), t(d.kategori), t(d.ukuran), Number(d.harga), t(d.catatan), 'Menunggu']);
    return { ok: true };
  }
  if (role !== 'admin') return { ok: false };
  const data = s.getDataRange().getDisplayValues();
  if (d.aksi === 'titipan') return { ok: true, data: data.slice(1) };
  const i = data.findIndex(r => r[1] === d.id);
  if (i < 1 || !['Diterima', 'Ditolak'].includes(d.status)) return { ok: false };
  s.getRange(i + 1, 10).setValue(d.status);
  return { ok: true };
}

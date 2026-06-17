/* ================================================================
   WARKOPPOS — api.js v3.0
   Semua action names PERSIS sama dengan Code.gs v3.0
   Tidak ada typo, tidak ada perbedaan nama
   ================================================================ */

window.WarkopAPI = (() => {

  let _url = localStorage.getItem('warkop_api_url') || '';
  const _cache = {};
  const CACHE_TTL = 30000; // 30 detik
  let _online = false;

  // ── REQUEST GET ─────────────────────────────────────────────────
  async function _get(action, params = {}) {
    if (!_url) throw new Error('URL Apps Script belum diisi. Buka Pengaturan.');
    const key = action + JSON.stringify(params);
    const hit = _cache[key];
    if (hit && Date.now() - hit.ts < CACHE_TTL) return hit.data;

    const qs  = new URLSearchParams({ action, ...params }).toString();
    const res = await fetch(`${_url}?${qs}`, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Error dari Apps Script');

    _cache[key] = { data: json.data, ts: Date.now() };
    _online = true;
    _updateUI(true);
    return json.data;
  }

  // ── REQUEST POST ─────────────────────────────────────────────────
  // Apps Script butuh Content-Type: text/plain untuk CORS
  async function _post(action, data = {}) {
    if (!_url) throw new Error('URL Apps Script belum diisi. Buka Pengaturan.');
    const res = await fetch(_url, {
      method:   'POST',
      redirect: 'follow',
      headers:  { 'Content-Type': 'text/plain' },
      body:     JSON.stringify({ action, data }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Error dari Apps Script');

    // Invalidate cache setelah tulis
    Object.keys(_cache).forEach(k => delete _cache[k]);
    _online = true;
    _updateUI(true);
    return json.data;
  }

  function _updateUI(online) {
    _online = online;
    const el = document.getElementById('syncStatus');
    if (!el) return;
    el.textContent = online ? '● Sheets' : '○ Lokal';
    el.style.color  = online ? 'var(--hijau, #1D9E75)' : 'var(--kuning, #D97706)';
    el.title = online
      ? 'Terhubung ke Google Sheets — data real-time'
      : 'Mode offline — pakai data lokal browser';
  }

  // ════════════════════════════════════════════════════════════════
  // PUBLIC API — nama action 100% sama dengan Code.gs
  // ════════════════════════════════════════════════════════════════

  // Cek koneksi
  const ping     = () => _get('ping');
  const pingAuth = () => _get('pingAuth');

  // ── BACA DATA ────────────────────────────────────────────────────
  const getBarang    = ()               => _get('getBarang');
  const getBOM       = (menuId = null)  => _get('getBOM',       menuId ? { menuId } : {});
  const getStok      = ()               => _get('getStok');        // STOK_HARIAN
  const getOpname    = (tanggal = null) => _get('getOpname',    tanggal ? { tanggal } : {});
  const getTransaksi = (tanggal = null) => _get('getTransaksi', tanggal ? { tanggal } : {});
  const getReorder   = ()               => _get('getReorder');
  const getSummary   = ()               => _get('getSummary');
  const getLaporan   = (tanggal = null) => _get('getLaporan',   tanggal ? { tanggal } : {});
  const getUsers     = ()               => _get('getUsers');

  // ── TULIS DATA ────────────────────────────────────────────────────
  const saveOpname    = (data)             => _post('saveOpname',   data);
  const saveTransaksi = (items)            => _post('saveTransaksi', Array.isArray(items) ? items : [items]);
  const updateStok    = (barcode, stokBaru)=> _post('updateStok',   { barcode, stokBaru });
  const saveBarang    = (data)             => _post('saveBarang',   data);
  const updateBarang  = (data)             => _post('updateBarang', data);
  const deleteBarang  = (id)               => _post('deleteBarang', { id });
  const sendLaporan   = ()                 => _post('sendLaporan',  {});

  // ── SCAN PDT ──────────────────────────────────────────────────────
  // Mendukung kode WK-xxx DAN barcode asli produk (otomatis di Code.gs)
  const scanPDT = (barcode) =>
    _post('scanPDT', { barcode: String(barcode).trim().toUpperCase() });

  // Fallback lokal jika offline
  function scanLokal(barcode) {
    barcode = String(barcode).trim().toUpperCase();
    const b = window.App?.state?.barang?.find(x =>
      x.id === barcode || (x.barcodeAsli && x.barcodeAsli === barcode)
    );
    if (!b) return null;
    const rop = (b.avg * b.lead) + b.safety;
    return {
      found: true, id: b.id, barcodeAsli: b.barcodeAsli,
      nama: b.nama, sat: b.sat, stok: b.stok,
      min: b.min, safety: b.safety, rop,
      status: b.stok <= rop ? 'Reorder!' : b.stok <= b.min ? 'Hampir Habis' : 'Aman',
    };
  }

  // Scan dengan fallback otomatis
  async function scanDenganFallback(barcode) {
    if (_url) {
      try { return await scanPDT(barcode); }
      catch(e) { console.warn('[API] scan Sheets gagal, fallback lokal:', e.message); }
    }
    const hasil = scanLokal(barcode);
    return hasil || { found: false, barcode, error: 'Barcode tidak ditemukan.' };
  }

  // ── AUTH ──────────────────────────────────────────────────────────
  const authLogin          = (d) => _post('authLogin',          d);
  const authAddUser        = (d) => _post('authAddUser',        d);
  const authChangePassword = (d) => _post('authChangePassword', d);
  const authResetPassword  = (d) => _post('authResetPassword',  d);
  const authToggleUser     = (d) => _post('authToggleUser',     d);
  const authUpdateUser     = (d) => _post('authUpdateUser',     d);

  // ── KONFIGURASI URL ───────────────────────────────────────────────
  function setUrl(url) {
    _url = (url || '').trim();
    localStorage.setItem('warkop_api_url', _url);
    Object.keys(_cache).forEach(k => delete _cache[k]);
    if (!_url) _updateUI(false);
  }

  function getUrl()       { return _url; }
  function isConfigured() { return !!_url; }
  function isOnline()     { return _online; }

  // Ambil data barang + update state lokal
  async function refreshBarang() {
    const barang = await getBarang();
    if (Array.isArray(barang) && barang.length > 0 && window.App) {
      window.App.state.barang = barang.map(b => ({
        id:          String(b.id || ''),
        nama:        b.nama || '',
        kat:         b.kat || 'Bahan Baku',
        supplier:    b.supplier || '',
        satBesar:    b.satBesar || b.sat || '',
        sat:         b.sat || '',
        konversi:    Number(b.konversi) || 1,
        hBeli:       Number(b.hBeli) || 0,
        hJual:       Number(b.hJual) || 0,
        stok:        Number(b.stok) || 0,
        min:         Number(b.min) || 0,
        safety:      Number(b.safety) || 0,
        lead:        Number(b.lead) || 1,
        avg:         Number(b.avg) || 0,
        barcodeAsli: String(b.barcodeAsli || ''),
        rop:         Number(b.rop) || 0,
        status:      b.status || '',
      }));
      window.App.saveBarang();
    }
    return barang;
  }

  return {
    ping, pingAuth, isConfigured, isOnline, getUrl, setUrl,
    // Baca
    getBarang, getBOM, getStok, getOpname, getTransaksi,
    getReorder, getSummary, getLaporan, getUsers,
    // Tulis
    saveOpname, saveTransaksi, updateStok,
    saveBarang, updateBarang, deleteBarang, sendLaporan,
    // Scan
    scanPDT, scanLokal, scanDenganFallback,
    // Auth
    authLogin, authAddUser, authChangePassword,
    authResetPassword, authToggleUser, authUpdateUser,
    // Utility
    refreshBarang,
  };
})();

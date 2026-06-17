# 🚀 Cara Pasang WarkopPOS di GitHub Pages

Panduan ini untuk kamu yang **sudah punya akun GitHub** tapi **belum punya repository**.
Ikuti urut dari atas — total waktu sekitar 10-15 menit.

---

## Langkah 1 — Buat Repository Baru

1. Login ke **github.com**
2. Klik tombol **hijau "New"** (atau ikon **+** di pojok kanan atas → "New repository")
3. Isi form:
   ```
   Repository name : warkop-dashboard
   Description      : (boleh kosong)
   Visibility        : Public   ← WAJIB Public agar GitHub Pages gratis bisa jalan
   ```
4. **JANGAN** centang "Add a README file" (biar tidak konflik nanti)
5. Klik **"Create repository"**

Kamu akan diarahkan ke halaman repository kosong dengan instruksi "Quick setup".

---

## Langkah 2 — Upload Semua File

### Cara termudah: Upload lewat browser (tanpa command line)

1. Di halaman repository kosong, klik link **"uploading an existing file"**
   (atau klik **"Add file" → "Upload files"** di pojok kanan)

2. **Ekstrak ZIP** yang sudah saya berikan ke folder di komputer kamu

3. **Buka folder hasil ekstrak** → kamu akan lihat isinya seperti ini:
   ```
   warkop-v2/
   ├── index.html
   ├── login.html
   ├── 404.html
   ├── .nojekyll
   ├── css/
   ├── js/
   ├── pages/
   └── apps-script/
   ```

4. **PENTING**: Select SEMUA isi folder `warkop-v2` (bukan folder `warkop-v2` itu sendiri)
   - Klik salah satu file → tekan `Ctrl+A` (Windows) atau `Cmd+A` (Mac) untuk pilih semua
   - Drag semua yang terpilih ke area upload GitHub

5. Tunggu proses upload selesai (progress bar di bagian bawah)

6. Scroll ke bawah, di kolom **"Commit changes"** ketik:
   ```
   Upload WarkopPOS pertama kali
   ```

7. Klik tombol hijau **"Commit changes"**

---

## Langkah 3 — Aktifkan GitHub Pages

1. Di halaman repository → klik tab **"Settings"** (ikon ⚙️ di menu atas)
2. Di sidebar kiri, klik **"Pages"**
3. Di bagian **"Build and deployment"**:
   ```
   Source : Deploy from a branch
   Branch : main   /   (root)
   ```
4. Klik **"Save"**
5. Tunggu 1-2 menit, lalu **refresh halaman** ini
6. Akan muncul kotak hijau:
   ```
   ✅ Your site is live at https://USERNAME.github.io/warkop-dashboard/
   ```

**Itu link dashboard kamu!** Simpan link ini.

---

## Langkah 4 — Test Buka Website

1. Klik link `https://USERNAME.github.io/warkop-dashboard/`
2. Harus muncul halaman **login** WarkopPOS
3. Login pakai akun default:
   ```
   Owner    → username: owner      password: owner123
   Karyawan → username: karyawan1  password: karyawan123
   ```
4. Harus berhasil masuk ke Dashboard

> ⏳ **Jika muncul halaman 404 atau blank**: tunggu 2-3 menit lagi, GitHub Pages butuh waktu build pertama kali. Refresh browser.

---

## Langkah 5 — Hubungkan ke Google Sheets (Opsional tapi Direkomendasikan)

Setelah dashboard bisa diakses, hubungkan ke Google Sheets agar data tersimpan permanen dan bisa multi-device. Caranya ada di file **`PANDUAN_INTEGRASI_SHEETS.md`** yang juga ada di dalam ZIP ini.

Ringkasannya:
1. Upload spreadsheet Excel ke Google Drive → buka sebagai Google Sheets
2. Buka **Extensions → Apps Script** → paste isi file `apps-script/Code.gs`
3. Ganti email & nama warkop di bagian atas kode
4. **Deploy → New deployment → Web app** → copy URL
5. Jalankan fungsi `setupAwal()` sekali
6. Paste URL itu di dashboard → menu **Pengaturan**

---

## Cara Update File di Kemudian Hari

Kalau nanti ada perbaikan atau file baru yang perlu diganti:

1. Buka repository di GitHub
2. Navigasi ke folder file yang mau diganti (misal `js/`)
3. Klik nama file yang mau diganti
4. Klik ikon **✏️ pensil** (Edit this file) di pojok kanan atas, ATAU
   Klik **"Add file" → "Upload files"** untuk timpa langsung
5. Upload file baru → **Commit changes**
6. Tunggu 1-2 menit, GitHub Pages otomatis update

---

## Troubleshooting

| Masalah | Solusi |
|---|---|
| Halaman 404 setelah aktifkan Pages | Tunggu 2-3 menit, lalu refresh. Build pertama butuh waktu |
| CSS tidak muncul (tampilan polos) | Cek folder `css/main.css` benar-benar terupload, bukan di subfolder salah |
| Login tidak bisa masuk | Pastikan file `js/auth.js` versi terbaru sudah terupload (cek ukuran file ~9-10KB) |
| Sidebar kosong / menu hilang | Pastikan semua file di folder `pages/` lengkap terupload |
| Link rusak (404 saat klik menu) | Pastikan struktur folder PERSIS seperti contoh di Langkah 2 — jangan ada folder tambahan di dalamnya |
| Mau ganti nama repository | Settings → General → Repository name → ganti, lalu URL Pages juga berubah otomatis |

---

## Struktur Final yang Benar di GitHub

Setelah upload, repository kamu harus terlihat seperti ini (root level):

```
warkop-dashboard/  (nama repository)
├── 📄 index.html
├── 📄 login.html
├── 📄 404.html
├── 📄 .nojekyll
├── 📁 css/
│   └── main.css
├── 📁 js/
│   ├── app.js
│   ├── auth.js
│   ├── api.js
│   └── sync.js
├── 📁 pages/
│   ├── pos.html
│   ├── opname.html
│   ├── barang.html
│   ├── bom.html
│   ├── supplier.html
│   ├── reorder.html
│   ├── pareto.html
│   ├── laporan.html
│   ├── menu-manager.html
│   ├── users.html
│   └── settings.html
└── 📁 apps-script/
    ├── Code.gs
    └── appsscript.json
```

Kalau strukturmu sudah seperti ini, dashboard akan jalan sempurna! ✅

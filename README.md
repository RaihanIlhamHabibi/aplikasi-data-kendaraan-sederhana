# Aplikasi Data Kendaraan

Aplikasi sederhana untuk manajemen data kendaraan dengan frontend HTML/CSS/JavaScript (Bootstrap + jQuery) dan backend Node.js + Express.

## Fitur Utama

- Monitoring daftar kendaraan
- Pencarian berdasarkan No Registrasi, Nama Pemilik, atau Merk
- Tambah data kendaraan baru
- Edit data kendaraan
- Detail kendaraan (mode read-only)
- Hapus data dengan konfirmasi
- Validasi field wajib di backend

## Field Kendaraan

- `No Registrasi` (Primary Key, wajib)
- `Nama Pemilik` (wajib)
- `Alamat` (textarea)
- `Merk Kendaraan`
- `Tahun Pembuatan` (numeric, max 4 digit)
- `Kapasitas Silinder` (numeric)
- `Warna Kendaraan` (dropdown: Merah, Hitam, Biru, Abu-Abu)
- `Bahan Bakar`

## Struktur Project

- `server.js` — backend Express API
- `db.json` — penyimpanan data kendaraan sederhana
- `public/index.html` — tampilan utama aplikasi
- `public/app.js` — logika frontend untuk CRUD dan interaksi API
- `public/styles.css` — styling tambahan

## Cara Menjalankan

```powershell
npm install
npm start
```

Lalu buka browser:

```text
http://localhost:3000
```

## API Endpoints

- `GET /api/vehicles` — ambil semua kendaraan
- `GET /api/vehicles?q=keyword` — cari kendaraan
- `GET /api/vehicles/:id` — ambil detail kendaraan
- `POST /api/vehicles` — tambah kendaraan baru
- `PUT /api/vehicles/:id` — update kendaraan
- `DELETE /api/vehicles/:id` — hapus kendaraan

## Catatan

- Data disimpan di file `db.json`
- `noRegistrasi` tidak boleh duplikat
- `noRegistrasi` tidak bisa diubah saat edit
- Jika ingin reset data, hapus isi `vehicles` di `db.json`

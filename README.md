# Aldo & Mona — Cinta Kita ❤️

Website romantis sederhana untuk menyimpan cerita dan kenangan bersama pasangan.

## Cara upload ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `cinta-kita`.
2. Upload `index.html`, `style.css`, dan `script.js`.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu beberapa saat sampai website mendapatkan alamat GitHub Pages.

## Yang perlu kamu ubah

### 1. Nama dan cerita
Edit teks langsung di `index.html`.

### 2. Tanggal jadian
Tanggal jadian Aldo & Mona sudah diatur ke **1 Juli 2026** di `script.js`:
```js
const startDate = new Date(2026, 6, 1, 0, 0, 0);
```
> Catatan: JavaScript memakai bulan `0` untuk Januari, jadi `6` berarti Juli.

### 3. Foto
Kamu bisa mengganti URL gambar pada bagian `<img src="...">`.
Untuk foto yang benar-benar tersimpan di GitHub, buat folder `images`, masukkan foto, lalu gunakan:
```html
<img src="images/foto1.jpg" alt="Kenangan kita">
```

### 4. Musik
Tambahkan file `music.mp3` milikmu sendiri. Jangan gunakan musik berhak cipta tanpa izin.


## Foto kalian

Foto yang kamu kirim sudah dimasukkan ke folder `images/` dan otomatis dipakai oleh galeri:
- `momen-01.jpeg`
- `momen-02.jpeg`
- `momen-03.jpeg`
- `momen-04.jpeg`
- `momen-05.jpeg`


## Musik romantis

Website ini sudah dilengkapi musik instrumental romantis original (`music.mp3`) yang dibuat khusus untuk halaman Aldo & Mona. Tekan tombol **Musik romantis** di bagian atas untuk memutarnya.

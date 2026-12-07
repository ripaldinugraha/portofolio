# Website Portofolio Ripaldi Nugraha

## File
- `index.html` : isi dan struktur website.
- `style.css` : desain website.
- `script.js` : fungsi website dan konfigurasi kontak.
- `foto-ripaldi.jpg` : tambahkan foto pribadi Anda dengan nama ini.

## Cara menambahkan foto
1. Pilih foto pribadi format JPG/JPEG.
2. Ubah nama file menjadi `foto-ripaldi.jpg`.
3. Simpan di folder yang sama dengan `index.html`.
4. Upload foto itu ke GitHub bersama file website.

## Cara mengisi Gmail dan nomor telepon
Buka `script.js`, ubah:
```js
const EMAIL_RIPALDI = "emailanda@gmail.com";
const NOMOR_WHATSAPP = "628xxxxxxxxxx";
```
Isi Gmail asli dan nomor WhatsApp. Format nomor gunakan 62 di depan, tanpa tanda plus, spasi, atau angka 0 awal. Contoh 081234567890 menjadi 6281234567890.

Gmail membuka aplikasi email melalui `mailto:`, nomor telepon menggunakan `tel:`, dan tombol WhatsApp membuka chat.

## Menjalankan
Buka `index.html` di browser.

## Upload GitHub Pages
1. Buat repository Public, misalnya `web-profil-ripaldi`.
2. Upload semua file termasuk foto.
3. Buka Settings > Pages.
4. Pilih Deploy from a branch, branch `main`, folder `/(root)`.
5. Klik Save. Alamat website: `https://USERNAME.github.io/web-profil-ripaldi/`.

Ganti nama kampus, program studi, keahlian, dan proyek sesuai data sebenarnya di `index.html`.

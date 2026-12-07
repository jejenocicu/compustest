# COMPUS TECHNOLOGY — Website Toko

Website statis untuk toko laptop, PC, monitor, dan aksesoris second **COMPUS TECHNOLOGY**.
Dibuat tanpa framework agar ringan, cepat, dan mudah di-hosting di mana saja.

## Fitur

- Desain responsif (desktop, tablet, HP) dengan tema gelap teknologi.
- Hero section, keunggulan toko, dan laporan QC.
- Katalog produk dengan **pencarian**, **filter kategori**, dan **urutkan harga/rating**.
- Modal detail produk berisi spesifikasi, kondisi, garansi, dan tombol WhatsApp.
- Tombol WhatsApp otomatis dengan pesan yang sudah terisi (per produk & umum).
- Form kontak yang mengarah ke WhatsApp tanpa perlu server/backend.
- Tukar tambah, testimoni, FAQ accordion, dan info toko.
- Animasi halus, dukungan `prefers-reduced-motion`, dan navigasi keyboard.
- Ilustrasi produk SVG bawaan — tanpa perlu file foto.

## Cara membuka

Langsung klik dua kali `index.html`, atau jalankan server lokal:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080`.

> Font Google (Sora & Plus Jakarta Sans) dimuat dari internet.
> Tanpa internet, situs tetap berjalan dengan font sistem.

## Struktur file

```
compus-technology/
├─ index.html
├─ assets/
│  ├─ css/styles.css
│  ├─ img/favicon.svg
│  └─ js/
│     ├─ data.js      ← data toko & produk (paling sering diedit)
│     └─ main.js      ← logika katalog, modal, WhatsApp, animasi
└─ README.md
```

## Wajib diganti sebelum online

Semua data contoh di bawah ini **harus** disesuaikan dengan toko Anda:

1. **Nomor WhatsApp** — `assets/js/data.js` → `STORE.whatsapp`
   Gunakan format internasional tanpa `+` atau spasi, contoh `6281234567890`.
2. **Alamat & lokasi Maps** — `STORE.address` dan `STORE.mapsQuery`.
3. **Email & Instagram** — `STORE.email`, `STORE.instagram`, `STORE.instagramUrl`.
4. **Jam operasional** — `STORE.hoursWeekday` dan `STORE.hoursSunday`.
5. **Produk, harga, stok** — array `PRODUCTS` di `data.js`.
6. **Testimoni** — ganti dengan ulasan asli pelanggan (minta izin dulu).
7. **Nomor telepon di SEO** — `index.html`, bagian `<script type="application/ld+json">`.

## Mengubah data toko

Buka `assets/js/data.js`:

```js
const STORE = {
  whatsapp: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  address: "Jl. Contoh No. 88, Kota Anda",
  mapsQuery: "Jl. Contoh No. 88, Kota Anda",
  hoursWeekday: "Senin – Sabtu, 09.00 – 20.00",
  hoursSunday: "Minggu, 10.00 – 17.00",
  // ...
};
```

Pesan WhatsApp otomatis juga ada di `STORE.messages` (`default`, `request`, `tradein`).

## Menambah / mengubah produk

Di `PRODUCTS`, salin satu objek lalu ubah isinya:

```js
{
  id: "thinkpad-t14",              // unik, tanpa spasi
  name: "Lenovo ThinkPad T14 Gen 2",
  category: "Laptop",              // Laptop | Desktop | Monitor | Aksesoris
  type: "laptop",                  // laptop | desktop | monitor | accessory
  condition: "Like New",
  grade: "95%",
  price: 6499000,
  oldPrice: 7299000,               // boleh null / dihapus
  rating: 4.9,
  sold: 42,
  stock: 3,
  badge: "Terlaris",               // boleh null
  note: "Deskripsi kondisi apa adanya.",
  specs: ["Intel Core i5", "RAM 16 GB", "SSD 512 GB"],
  warranty: "Garansi toko 30 hari"
}
```

- `type` menentukan ilustrasi dan warna kartu:
  `laptop`, `desktop`, `monitor`, atau `accessory`.
- `badge` tampil sebagai label di sudut foto (contoh: Terlaris, Promo, Baru masuk).
- `oldPrice` akan tampil dicoret jika diisi.
- Jika menambah kategori baru, tambahkan juga namanya ke `CATEGORIES`.
- `id` dipakai untuk modal, jadi pastikan tidak ada yang sama.

## Mengganti ilustrasi dengan foto asli

Saat ini setiap produk memakai ilustrasi SVG yang dibuat otomatis oleh fungsi
`artFor()` di `main.js`. Untuk memakai foto asli:

1. Simpan foto di `assets/img/produk/` (misalnya `thinkpad-t14.jpg`).
2. Tambahkan properti `image` pada produk, misalnya `image: "assets/img/produk/thinkpad-t14.jpg"`.
3. Di `main.js`, ganti isi `artFor(product)` agar menghasilkan
   `<img src="${product.image}" alt="${product.name}">` bila `product.image` ada,
   dan tetap memakai SVG bila tidak ada.

## Mengubah warna & font

Buka `assets/css/styles.css`, bagian `:root`:

```css
--bg: #060a12;
--accent: #38d9ff;
--blue: #4f8cff;
--green: #34e39b;
--font-head: "Sora", sans-serif;
--font-body: "Plus Jakarta Sans", sans-serif;
```

## Deploy (online)

Karena situs statis, cukup unggah seluruh folder:

- **Netlify Drop** — tarik folder ke [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel** — import folder/repo, framework pilih "Other".
- **GitHub Pages** — unggah ke repo, aktifkan Pages dari branch utama.
- **Hosting cPanel** — unggah isi folder ke `public_html`.

Tidak perlu `npm install` atau proses build.

## Catatan

- Form kontak tidak menyimpan data di server; pesan disusun lalu dibuka di WhatsApp.
- Harga, ulasan, dan nama pelanggan saat ini adalah **contoh**.
- Semua unit disarankan tetap dicek teknisi dan didokumentasikan sebelum dijual.
- Situs diuji di Chromium/Edge modern. JavaScript harus aktif agar katalog muncul.

---

Dibuat untuk **COMPUS TECHNOLOGY** — *Barang second, kualitas bukan second.*

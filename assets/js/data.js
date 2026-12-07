/* =========================================================
   COMPUS TECHNOLOGY — Data toko & katalog
   ---------------------------------------------------------
   Semua konten yang sering diubah ada di file ini.
   Untuk mengganti nomor WhatsApp, alamat, dan produk,
   cukup edit bagian STORE dan PRODUCTS di bawah.
   ========================================================= */

const STORE = {
  name: "COMPUS TECHNOLOGY",
  tagline: "Laptop, PC & aksesoris second berkualitas",
  description:
    "Toko laptop, PC, monitor, dan aksesoris second berkualitas. Setiap unit dicek 32 titik oleh teknisi, bergaransi 30 hari, dan siap pakai.",

  // Gunakan format internasional tanpa tanda "+" atau spasi.
  // Contoh: 6281234567890 (bukan 0812...).
  whatsapp: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  email: "halo@compustech.id",
  instagram: "@compustech.id",
  instagramUrl: "https://instagram.com/compustech.id",

  address: "Jl. Contoh No. 88, Kota Anda",
  mapsQuery: "Jl. Contoh No. 88, Kota Anda",
  hoursWeekday: "Senin – Sabtu, 09.00 – 20.00",
  hoursSunday: "Minggu, 10.00 – 17.00",

  // Pesan otomatis untuk tombol WhatsApp
  messages: {
    default:
      "Halo COMPUS TECHNOLOGY! Saya mau tanya-tanya soal unit yang tersedia. Bisa dibantu?",
    request:
      "Halo COMPUS TECHNOLOGY! Saya sedang cari unit dengan budget tertentu. Bisa bantu carikan?",
    tradein:
      "Halo COMPUS TECHNOLOGY! Saya mau tanya soal tukar tambah perangkat. Bisa minta estimasi harga?",
  },
};

/* Kategori yang tampil di filter.
   Produk otomatis mengikuti kategori yang dipakai. */
const CATEGORIES = ["Laptop", "Desktop", "Monitor", "Aksesoris"];

const PRODUCTS = [
  {
    id: "thinkpad-t14",
    name: "Lenovo ThinkPad T14 Gen 2",
    category: "Laptop",
    type: "laptop",
    condition: "Like New",
    grade: "95%",
    price: 6499000,
    oldPrice: 7299000,
    rating: 4.9,
    sold: 42,
    stock: 3,
    badge: "Terlaris",
    note:
      "Body mulus, keyboard dan engsel normal. Baterai health 92%, sudah terpasang Windows 11 dan Office. Cocok untuk kerja dan kuliah.",
    specs: [
      "Intel Core i5-1135G7",
      "RAM 16 GB DDR4",
      "SSD 512 GB NVMe",
      'Layar 14" FHD IPS',
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "rog-zephyrus-g14",
    name: "ASUS ROG Zephyrus G14",
    category: "Laptop",
    type: "laptop",
    condition: "Mulus",
    grade: "92%",
    price: 12999000,
    oldPrice: 14500000,
    rating: 4.8,
    sold: 18,
    stock: 2,
    badge: "Gaming",
    note:
      "Unit gaming ringkas dengan performa tinggi. Suhu dan fan sudah dicek, layar bebas dead pixel, charger original.",
    specs: [
      "AMD Ryzen 9 5900HS",
      "NVIDIA RTX 3060 6 GB",
      "RAM 16 GB · SSD 1 TB",
      'Layar 14" QHD 120Hz',
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "macbook-air-m1",
    name: "Apple MacBook Air M1 2020",
    category: "Laptop",
    type: "laptop",
    condition: "Like New",
    grade: "97%",
    price: 7899000,
    oldPrice: 8999000,
    rating: 5.0,
    sold: 27,
    stock: 1,
    badge: "Favorit",
    note:
      "Baterai health 91% dengan 120 cycle. Body nyaris tanpa bekas, layar retina sempurna, sudah reset dan siap login iCloud sendiri.",
    specs: [
      "Apple M1 (8-core)",
      "RAM 8 GB Unified",
      "SSD 256 GB",
      'Layar 13,3" Retina',
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "pc-gaming-ryzen5",
    name: "PC Gaming Ryzen 5 + RTX 3060",
    category: "Desktop",
    type: "desktop",
    condition: "Mulus",
    grade: "90%",
    price: 8750000,
    oldPrice: 9800000,
    rating: 4.8,
    sold: 15,
    stock: 2,
    badge: "Rakitan",
    note:
      "Rakitan rapi dengan airflow baik. Sudah ditest stress 1 jam, stabil. Bisa request upgrade RAM/SSD dengan biaya tambahan.",
    specs: [
      "AMD Ryzen 5 5600",
      "NVIDIA RTX 3060 12 GB",
      "RAM 16 GB DDR4",
      "SSD 512 GB NVMe",
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "lg-ultragear-24",
    name: "Monitor LG UltraGear 24GN650",
    category: "Monitor",
    type: "monitor",
    condition: "Like New",
    grade: "96%",
    price: 1650000,
    oldPrice: 2150000,
    rating: 4.9,
    sold: 31,
    stock: 4,
    badge: "Promo",
    note:
      "Panel IPS bebas dead pixel dan shadow. Stand original lengkap, adaptor included. Ideal untuk gaming 144Hz atau desain.",
    specs: [
      '24" Full HD IPS',
      "Refresh rate 144Hz",
      "Response 1ms GtG",
      "HDMI + DisplayPort",
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "dell-latitude-7420",
    name: "Dell Latitude 7420",
    category: "Laptop",
    type: "laptop",
    condition: "Mulus",
    grade: "90%",
    price: 7250000,
    oldPrice: 8200000,
    rating: 4.7,
    sold: 12,
    stock: 2,
    badge: "Baru masuk",
    note:
      "Laptop bisnis premium, ringan dan baterai awet. Ada bekas pemakaian halus di lid, fungsi 100% normal. Windows 11 Pro siap pakai.",
    specs: [
      "Intel Core i7-1185G7",
      "RAM 16 GB DDR4",
      "SSD 512 GB NVMe",
      'Layar 14" FHD',
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "keychron-k2",
    name: "Keyboard Keychron K2 V2",
    category: "Aksesoris",
    type: "accessory",
    condition: "Like New",
    grade: "94%",
    price: 650000,
    oldPrice: 950000,
    rating: 4.8,
    sold: 24,
    stock: 3,
    badge: null,
    note:
      "Mechanical keyboard wireless, hot-swappable, layout 75%. Semua key stabil, baterai normal, box dan kabel original.",
    specs: [
      "Layout 75% (84 key)",
      "Hot-swappable switch",
      "Bluetooth + kabel",
      "Backlight putih",
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "hp-elitedesk-800",
    name: "HP EliteDesk 800 G6 Mini",
    category: "Desktop",
    type: "desktop",
    condition: "Mulus",
    grade: "91%",
    price: 3450000,
    oldPrice: 4200000,
    rating: 4.7,
    sold: 19,
    stock: 5,
    badge: "Hemat",
    note:
      "Mini PC kompak untuk kerja dan kasir. Sudah dibersihkan menyeluruh, Windows 11 Pro terpasang, adaptor original.",
    specs: [
      "Intel Core i5-10500T",
      "RAM 16 GB DDR4",
      "SSD 512 GB NVMe",
      "Wi-Fi + Bluetooth",
    ],
    warranty: "Garansi toko 30 hari",
  },
  {
    id: "dell-p2422h",
    name: "Monitor Dell P2422H",
    category: "Monitor",
    type: "monitor",
    condition: "Like New",
    grade: "93%",
    price: 1250000,
    oldPrice: 1750000,
    rating: 4.8,
    sold: 22,
    stock: 6,
    badge: null,
    note:
      "Monitor kantor premium dengan stand ergonomis (tinggi, tilt, swivel, pivot). Panel bersih tanpa goresan, port lengkap.",
    specs: [
      '23,8" Full HD IPS',
      "Refresh rate 60Hz",
      "Stand ergonomis",
      "HDMI + DisplayPort + VGA",
    ],
    warranty: "Garansi toko 30 hari",
  },
];

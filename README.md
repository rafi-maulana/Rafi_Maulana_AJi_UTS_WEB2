# 76 SHOP – Online Shop

Aplikasi online shop sederhana berbasis Fullstack JavaScript + Tailwind CSS. Dibuat sebagai tugas UTS Pemrograman Web 2.

## Fitur

- Authentication (Login & Register) dengan validasi email unik dan password minimal 6 karakter
- Product listing dengan search, filter kategori, dan sorting harga/rating
- Detail produk dengan pilihan jumlah dan produk serupa
- Cart (keranjang) – tambah, hapus, update qty, total harga otomatis
- Checkout dengan form pengiriman dan generate ID transaksi otomatis
- Order History dengan detail transaksi lengkap
- Wishlist produk
- Dark Mode
- Responsive (mobile + desktop)
- Toast notification

## Teknologi

- HTML5
- JavaScript (ES6+ Vanilla)
- Tailwind CSS (CDN)
- LocalStorage (simulasi database)
- JSON (dummy data produk)

## Cara Menjalankan

Karena menggunakan `fetch()` untuk load JSON, perlu dijalankan via local server:

```bash
# Menggunakan VS Code Live Server (recommended)
# Klik kanan index.html → Open with Live Server

# Atau menggunakan Python
python -m http.server 8080

# Atau menggunakan Node.js
npx serve .
```

Buka browser ke `http://localhost:8080`

## Struktur Project

```
├── index.html           # Halaman utama / product list
├── login.html           # Halaman login
├── register.html        # Halaman register
├── product-detail.html  # Detail produk
├── cart.html            # Keranjang belanja
├── checkout.html        # Halaman checkout
├── order-history.html   # Riwayat pesanan
├── data/
│   └── products.json    # Dummy data produk (10 produk)
├── js/
│   ├── auth.js          # Manajemen autentikasi
│   ├── cart.js          # Manajemen keranjang
│   └── utils.js         # Utility functions (format, toast, navbar, dll)
└── README.md
```

## Link Demo

[GitHub Pages – 76 SHOP](https://rafi-maulana.github.io/Rafi_Maulana_AJi_UTS_WEB2/) 

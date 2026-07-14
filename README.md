# KampusMarket 🛍️

Aplikasi mobile marketplace jual-beli barang bekas mahasiswa, dibangun dengan React Native + Expo. Dibuat sebagai proyek Ujian Akhir Semester (UAS) Praktikum Pemrograman Mobile — Program Studi Teknik Informatika, Fakultas Teknik, Universitas Islam Riau.

## 📱 Tentang Aplikasi

KampusMarket adalah MVP marketplace yang memungkinkan mahasiswa menjelajahi katalog produk, mencari dan memfilter berdasarkan kategori, menyimpan barang ke wishlist, serta melihat detail produk lengkap. Data produk diambil secara real-time dari API publik [DummyJSON](https://dummyjson.com/products).

## ✨ Fitur Utama

- **Autentikasi** — Login & Register dengan validasi form (nama, format email, panjang password) sebelum data dikirim.
- **Katalog Produk** — Daftar produk ditampilkan menggunakan `FlatList` 2 kolom, ringan dan cepat meski datanya banyak.
- **Pencarian & Filter** — Cari produk berdasarkan kata kunci (dengan debounce agar tidak lag) dan filter berdasarkan kategori.
- **Detail Produk** — Halaman detail lengkap dengan gambar, harga, rating, stok, dan deskripsi.
- **Wishlist** — Simpan/hapus produk favorit, tersimpan di state aplikasi.
- **Navigasi Tab** — Bottom tab navigation (Home, Wishlist, Profil) dengan nested stack untuk alur Katalog → Detail Produk.
- **Status Jaringan** — Indikator jelas untuk kondisi loading, sukses, dan gagal saat mengambil data dari API, tanpa membuat aplikasi crash.
- **Sesi Login Persisten** — Status login disimpan di `AsyncStorage` sehingga user tidak perlu login ulang setiap membuka aplikasi.

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
|---|---|
| Framework | React Native (Expo SDK 54) |
| Navigasi | React Navigation (Native Stack + Bottom Tabs) |
| State Management | React Context API (`useState`, `useReducer`) |
| Penyimpanan Lokal | AsyncStorage |
| Networking | Fetch API |
| Icon | @expo/vector-icons |
| Sumber Data | [DummyJSON API](https://dummyjson.com) |

## 📂 Struktur Folder
KampusMarket/
├── App.js
├── app.json
├── src/
│   ├── api/              # Fungsi fetch ke DummyJSON
│   ├── components/        # Komponen reusable (Button, InputField, ProductCard, StatusView)
│   ├── context/            # AuthContext & CartContext
│   ├── navigation/       # RootNavigator, AuthStack, MainTabs, HomeStack
│   ├── screens/           # Halaman: auth, home, cart, profile
│   ├── hooks/               # Custom hooks (useDebounce)
│   ├── utils/                # Fungsi validasi form
│   └── constants/         # Tema warna, spacing, font
└── assets/

## 🚀 Cara Menjalankan Aplikasi

### Prasyarat
- Node.js (LTS terbaru)
- Aplikasi **Expo Go** terpasang di HP (Android/iOS)
- HP dan komputer terhubung ke jaringan Wi-Fi yang sama

### Langkah-langkah

1. **Clone repository**
```bash
   git clone <url-repository-ini>
   cd KampusMarket
```

2. **Install dependencies**
```bash
   npm install
```

3. **Jalankan aplikasi**
```bash
   npx expo start
```

4. **Buka di HP**
   Scan QR code yang muncul di terminal menggunakan aplikasi **Expo Go**.

> Jika muncul masalah cache setelah update dependency, jalankan `npx expo start -c` untuk membersihkan cache.

## 🔑 Akun Demo (Login)

Aplikasi menggunakan simulasi login dari DummyJSON. Gunakan akun berikut untuk demo (sudah terisi otomatis di form Login):

Username : emilys
Password : emilyspass

> Catatan: Fitur **Register** memanggil endpoint mock `/users/add` dari DummyJSON. Endpoint ini tidak benar-benar menyimpan user baru untuk keperluan login, sehingga setelah daftar berhasil, silakan login menggunakan akun demo di atas.

## 🗺️ Alur Navigasi
Login/Register (jika belum login)
↓
Bottom Tabs (Home | Wishlist | Profil)
↓
Home → Katalog Produk → Detail Produk (nested stack)

## 📡 Sumber API

- `GET https://dummyjson.com/products` — daftar produk
- `GET https://dummyjson.com/products/categories` — daftar kategori
- `POST https://dummyjson.com/auth/login` — simulasi login
- `POST https://dummyjson.com/users/add` — simulasi registrasi (mock)

## 👤 Identitas Mahasiswa

| Data | Keterangan |
|---|---|
| Nama | Regi Nurapandi |
| NPM | 233510513 |
| Program Studi | Teknik Informatika |
| Universitas | Universitas Islam Riau |
| Mata Kuliah | Praktikum Pemrograman Mobile |

## 📹 Video Demo

[Tautan video demo aplikasi — isi dengan link YouTube/Google Drive]

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademik (UAS Praktikum Pemrograman Mobile) dan tidak dimaksudkan untuk penggunaan komersial.
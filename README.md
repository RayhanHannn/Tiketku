# Tiketku - Event Ticket Management System 🎟️

Tiketku adalah sebuah platform aplikasi web untuk manajemen dan pemesanan tiket acara (Event). Aplikasi ini memudahkan pengguna untuk mencari acara, membeli tiket, dan memudahkan admin untuk mengelola acara beserta transaksinya.

## ✨ Fitur Utama

### 👤 Untuk Pengguna (User)
- **Autentikasi**: Fitur Login dan Register.
- **Eksplorasi Acara**: Melihat daftar acara yang tersedia beserta detail lengkapnya.
- **Pemesanan Tiket**: Membeli tiket acara melalui halaman pembayaran (Payment).
- **Tiket Saya**: Melihat daftar tiket yang sudah berhasil dibeli.

### 🛠️ Untuk Admin (Dashboard)
- **Kelola Acara (Events)**: Menambahkan, mengedit, dan memantau acara.
- **Kelola Pesanan (Orders)**: Memantau dan mengelola transaksi pemesanan tiket dari pengguna.
- **Kelola Pengguna (Users)**: Memantau daftar pengguna yang terdaftar di aplikasi.

## 💻 Teknologi yang Digunakan (Tech Stack)

- **Frontend Framework**: React.js (menggunakan Vite)
- **Bahasa**: TypeScript
- **Styling**: CSS / Tailwind CSS (berdasarkan `index.css` dan `cn.ts`)
- **State Management**: Zustand / Context API (berdasarkan `useStore.ts`)
- **Routing**: React Router DOM

## 🚀 Cara Menjalankan Proyek Secara Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek di komputer Anda.

### Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di komputer Anda.

### Instalasi dan Menjalankan

1. **Clone repositori ini**
   ```bash
   git clone https://github.com/RayhanHannn/Tiketku.git
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd event-ticket-management-system
   ```

3. **Instal semua dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server pengembangan (development server)**
   ```bash
   npm run dev
   ```

5. **Buka di Browser**
   Buka link yang muncul di terminal (biasanya `http://localhost:5173/`) di browser Anda.


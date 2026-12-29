# CalculatorLife

Aplikasi pencatat kalori, makronutrien, berat badan, dan kebiasaan harian berbasis web (**offline-first**). Dibangun dengan **React + Vite + Tailwind CSS**, tanpa *paywall*, tanpa survei awal yang panjang, dan seluruh data tersimpan lokal di browser menggunakan `localStorage`.

---

## Fitur Utama

- **Dashboard Harian & Maskot Interaktif**
  - Pantau sisa kalori harian dengan progres bar dinamis, animasi angka halus, indikator status (*Below target*, *On target*, *Over target*), dan maskot SVG anak ayam interaktif.
- **About Calorie Goal (Kalkulasi Dinamis)**
  - Target kalori otomatis dihitung berdasarkan berat badan saat ini dan target berat badan menggunakan rumus **Mifflin-St Jeor**, dengan pilihan laju mingguan (`0.25`, `0.5`, atau `0.75` kg/minggu).
  - Dilengkapi bar progres bersegmen (hijau, arsir, kuning), penanda asupan langsung, penjelasan status target, serta rincian *Base calorie goal*, *Burned calories*, dan *Planned cheat meal*.
- **Scan Foto Makanan AI (Opsional)**
  - Memanfaatkan **Gemini API Key** milik sendiri untuk menganalisis foto makanan menjadi estimasi kalori, karbohidrat, protein, lemak, skor kesehatan, serta daftar bahan yang bisa disesuaikan langsung di lembar detail makanan (*Food Detail Sheet*).
- **Pelacak Makronutrien & Detail per Item**
  - Karusel 3 halaman untuk memantau Protein, Karbohidrat, dan Lemak harian.
  - Setiap makanan yang dicatat menampilkan rincian kalori dan makronutrien per item, bukan hanya total akumulasi harian.
- **Weight Progress & Grafik**
  - Catat berat badan secara rutin lengkap dengan bar progres bergaris diagonal, grafik progres SVG harian/bulanan dengan garis target putus-putus, dan riwayat pencatatan.
- **Wellness, Water & Fasting Tracker**
  - Pelacak asupan air harian, langkah kaki, kalori terbakar dari aktivitas fisik (termasuk dukungan *mini stepper*), *intermittent fasting timer*, dan karusel artikel *wellness* singkat.
- **Streak & Statistics**
  - Ringkasan hari pencatatan, *streak* saat ini & terlama, serta 3 grafik statistik (kalori masuk, kalori terbakar, dan asupan air).
- **Kustomisasi & Animasi Halus**
  - Mendukung peralihan bahasa **Indonesia / Inggris**, satuan **Metric / Imperial**, **Dark Mode**, navigasi bawah model *floating pill* beranimasi, serta transisi *bottom sheet* yang mulus.

---

## Teknologi yang Digunakan

- **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Penyimpanan:** Browser `localStorage` (tanpa server / backend eksternal)
- **AI Opsional:** Google Gemini API (endpoint diakses langsung dari browser menggunakan API key pengguna)

---

## Struktur Proyek

```text
calculatorlife/
├── public/
├── src/
│   ├── App.jsx            # Seluruh komponen UI, logika, animasi & state aplikasi
│   ├── index.css          # Konfigurasi Tailwind CSS
│   └── main.jsx           # Entry point React
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

---

## Cara Menjalankan Secara Lokal

1. **Clone repository**
   ```bash
   git clone [https://github.com/ivandayu/calculatorlife.git](https://github.com/ivandayu/calculatorlife.git)
   cd calculatorlife
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   *(Jika membuat proyek Vite baru dari awal, install juga dependensi UI:)*
   ```bash
   npm install lucide-react
   npm install -D tailwindcss@3 postcss autoprefixer
   npx tailwindcss init -p
   ```

3. **Pastikan konfigurasi Tailwind v3 & judul halaman sesuai**
   Pada `tailwind.config.js`:
   ```js
   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]
   ```
   Pada `src/index.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
   Pada `index.html`:
   ```html
   <title>CalculatorLife</title>
   ```

4. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

---

## Cara Memasang Gemini API Key (Scan Foto Makanan)

Aplikasi ini **tidak** menyimpan API key di dalam kode sumber agar aman di repository publik.

1. Buka [Google AI Studio](https://aistudio.google.com/), login dengan akun Google, lalu buat API key baru.
2. Jalankan dan buka **CalculatorLife** di browser.
3. Ketuk **ikon profil** di pojok kiri atas halaman **Home** untuk membuka **Settings**.
4. Tempel API key pada kolom **Gemini API Key**, lalu simpan.

> **Catatan Privasi & Penggunaan:**
> - API key hanya disimpan secara lokal di `localStorage` browser perangkat yang sedang dipakai dan tidak dikirim ke server lain selain langsung ke endpoint Gemini API saat kamu memindai foto.
> - Jangan pernah menempelkan API key langsung ke dalam kode `App.jsx` atau melakukan *commit* ke GitHub.
> - Jika berpindah perangkat/browser atau membersihkan *site data*, tempel ulang API key di menu **Settings**.
> - Estimasi kalori dari foto bersifat perkiraan; periksa dan sesuaikan porsi/bahan secara manual bila memerlukan akurasi ketat.

---

## Build Produksi & Opsi Deployment

1. **Build ke folder `dist/`**
   ```bash
   npm run build
   ```
   Untuk pratinjau hasil build di lokal:
   ```bash
   npm run preview
   ```

2. **Deploy ke GitHub Pages (opsional)**
   - Jika hosting di subpath `https://<username>.github.io/calculatorlife/`, atur opsi `base: '/calculatorlife/'` di `vite.config.js` sebelum menjalankan `npm run build`.
   - Deploy isi folder `dist/` melalui GitHub Actions / GitHub Pages.

3. **Jadikan PWA atau Aplikasi Android (opsional)**
   - Proyek ini dapat dikembangkan menjadi PWA (menambahkan `manifest.json` dan *service worker*) atau dibungkus menjadi APK Android menggunakan **Capacitor** dari hasil build `dist/`.

---

## Alur Update & Push ke GitHub

Pastikan `.gitignore` sudah mengecualikan `node_modules`, `dist`, `.env`, dan `.env.local`.

Push pertama kali:
```bash
git init
git add .
git commit -m "feat: calculatorlife calorie tracker"
git branch -M main
git remote add origin [https://github.com/ivandayu/calculatorlife.git](https://github.com/ivandayu/calculatorlife.git)
git push -u origin main
```

Update selanjutnya:
```bash
git add .
git commit -m "update: deskripsi perubahan"
git push
```

---

## Lisensi & Pembuat

Proyek pribadi oleh [ivandayu](https://github.com/ivandayu).

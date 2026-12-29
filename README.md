# CalculatorLife 🐥🥗

Aplikasi pencatat kalori, makronutrien, berat badan, dan kebiasaan harian berbasis web (**offline-first**) yang terinspirasi dari UI/UX bersih dan modern. Dibangun menggunakan **React + Vite + Tailwind CSS**, tanpa *paywall*, tanpa survei awal yang panjang, dan seluruh data tersimpan lokal di perangkatmu menggunakan `localStorage`.

---

## ✨ Fitur Utama

- **Dashboard Harian & Maskot Interaktif**: Pantau sisa kalori harian dengan progres bar dinamis, animasi halus, serta status target (*Below target*, *On target*, *Over target*).
- **About Calorie Goal**: Rincian kalkulasi target kalori berdasarkan berat badan saat ini dan target berat badan (menggunakan rumus Mifflin-St Jeor), lengkap dengan *burned calories* dan *planned cheat meal*.
- **Scan Foto Makanan AI (Opsional)**: Gunakan **Gemini API Key** milik sendiri untuk mengenali makanan dari foto, lengkap dengan estimasi kalori, protein, karbohidrat, lemak, dan rincian bahan.
- **Pelacak Makronutrien & Detail per Item**: Tampilan karusel 3 halaman untuk memantau Protein, Karbohidrat, dan Lemak secara langsung, termasuk rincian kalori dan makro pada setiap makanan yang dicatat.
- **Weight Progress & Grafik**: Catat progres berat badan harian/bulanan dengan grafik SVG dan garis target.
- **Wellness, Water & Fasting Tracker**: Pantau asupan air harian, langkah/aktivitas fisik (*mini stepper*), *intermittent fasting timer*, serta artikel wellness singkat.
- **Streak & Statistics**: Rekap hari pencatatan, rekor *streak*, serta grafik statistik kalori masuk, kalori terbakar, dan asupan air.
- **Kustomisasi Lengkap**: Mendukung **Bahasa Indonesia / Inggris**, satuan **Metric / Imperial**, serta **Dark Mode**.

---

## 🛠️ Teknologi yang Digunakan

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) (ikon)
- Browser `localStorage` (penyimpanan data 100% lokal)
- Google Gemini API (opsional untuk fitur *scan* foto makanan)

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repository ini**
   ```bash
   git clone [https://github.com/ivandayu/calculatorlife.git](https://github.com/ivandayu/calculatorlife.git)
   cd calculatorlife

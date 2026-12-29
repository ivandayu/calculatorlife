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
  - Setiap makanan yang dicatat menampilkan rincian kalori dan mak

# Portofolio Editorial — Irfan Noval Ibnu Putra

Website portofolio bergaya **clean & editorial** untuk **Software / Web / Mobile Developer**, dibangun dengan **HTML, CSS, dan JavaScript murni** (tanpa build tool atau framework berat) serta dilengkapi toggle **Bahasa Inggris / Indonesia (EN / ID)**.

## Struktur File

```text
portofolio/
├── index.html          # Kerangka HTML semantik & aksesibel
├── css/
│   └── styles.css      # Design system, tipografi, warna, layout responsif
├── js/
│   ├── data.js         # SEMUA konten (nama, bio, proyek, pengalaman, skill, UI EN/ID)
│   └── app.js          # Toggle EN/ID, filter proyek, mode Grid/Indeks, modal studi kasus, jam lokal, form
└── assets/             # Gambar hero & mockup proyek (ganti dengan aset asli lo)
```

## Cara Mengganti Data Placeholder

1. Buka [js/data.js](js/data.js).
2. Ganti bagian `profile` (nama, email, lokasi, URL CV, status ketersediaan).
3. Ganti daftar `projects`, `capabilities`, `experience`, dan `socials` (setiap teks bilingual pakai format `{ en: "...", id: "..." }`).
4. Ganti file gambar di folder `assets/` dengan nama file yang sama (atau sesuaikan path-nya di `js/data.js`).
5. Untuk mengubah warna aksen (`#B84A2D`), edit variabel `--accent` di bagian atas [css/styles.css](css/styles.css).

## Cara Menjalankan Lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Cara Deploy Gratis

- **GitHub Pages**: Push ke repo GitHub → *Settings → Pages → Deploy from branch (`main` / root)*.
- **Vercel / Netlify**: Drag & drop folder ini atau sambungkan repo GitHub (Framework preset: *Other / Static*).

> **Catatan Form Kontak**: Form saat ini bersifat statis (validasi pesan + tombol membuka draf email via `mailto:`). Kalau mau kirim langsung tanpa membuka aplikasi email, tinggal sambungkan `action` form ke layanan gratis seperti Formspree atau Web3Forms.

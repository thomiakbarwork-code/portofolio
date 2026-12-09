# Portofolio Thomi Akbar

Website portofolio pribadi untuk **Thomi Akbar (FullStack Programmer)** yang dibangun dengan React, Vite, CoreUI, dan SCSS.

## Teknologi yang Digunakan

- **React 18** & **Vite 6**
- **CoreUI** (`@coreui/react`, `@coreui/coreui`, `@coreui/icons-react`)
- **Lucide React** (`lucide-react`)
- **Sass** (`sass`)

## Struktur Proyek

```text
portofoliothomi/
├── public/                 # Aset publik statis
├── src/
│   ├── components/         # Komponen UI (SplitLanding, DetailHeader, AboutView, PortfolioView)
│   ├── data/
│   │   └── portfolioData.js # Data profil dan portofolio
│   ├── styles/
│   │   └── main.scss       # Styling utama SCSS
│   ├── App.jsx             # Root component & navigasi tampilan
│   └── main.jsx            # Entry point aplikasi
├── index.html
├── package.json
├── run-frontend.bat        # Shortcut menjalankan dev server di Windows
└── vite.config.js          # Konfigurasi Vite (server port 5175)
```

## Cara Menjalankan

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Atau di Windows dapat langsung menjalankan `run-frontend.bat`. Aplikasi berjalan di `http://localhost:5175`.

3. **Build untuk produksi:**
   ```bash
   npm run build
   ```

4. **Preview hasil build:**
   ```bash
   npm run preview
   ```

# Bagus Abadi Las (BAL)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

Website profil perusahaan (Company Profile) untuk **Bagus Abadi Las**, sebuah bengkel las profesional yang berlokasi di Citeureup, Bogor. Website ini dirancang untuk menampilkan portofolio, layanan, dan informasi kontak secara modern dan mudah diakses oleh calon pelanggan.

**➡️ [Live Demo](https://bal-dusky.vercel.app/)**

## 📸 Tampilan

<p align="center">
  <a href="https://freeimage.host/i/qJafoF4"><img src="https://iili.io/qJafoF4.md.png" alt="Tampilan Website Bagus Abadi Las" border="0"></a>
</p>

## ✨ Fitur Utama

*   **🏠 Beranda Menarik**: Hero section dengan deskripsi singkat dan tombol ajakan bertindak (CTA).
*   **🛠️ Daftar Layanan**: Informasi detail mengenai layanan pembuatan Kanopi, Pagar, Pintu Besi, Teralis, dan Railing.
*   **🖼️ Galeri Pekerjaan**: Portofolio foto dengan filter kategori (Kanopi, Pagar, Railing & Balkon, Lainnya), lightbox modal dengan navigasi panah/keyboard dan caption, serta integrasi sumber gambar Google Maps.
*   **🧮 Form Konsultasi**: Estimasi cepat via WhatsApp — pilih jenis pekerjaan, ukuran, material, dan lokasi proyek.
*   **❓ FAQ**: Accordion pertanyaan umum yang aksesibel (survei, estimasi waktu, material, pemesanan & garansi).
*   **📱 Desain Responsif**: Tampilan optimal di berbagai perangkat (desktop & mobile) menggunakan Tailwind CSS.
*   **🔗 Integrasi Langsung**: Tombol yang terhubung ke WhatsApp untuk pemesanan dan Google Maps untuk navigasi lokasi.

## 🛠️ Teknologi yang Digunakan

*   **HTML5**: Struktur dasar website.
*   **Tailwind CSS**: Framework CSS untuk desain yang cepat dan responsif (di-build statis via `@tailwindcss/cli`).
*   **Font Awesome**: Ikon-ikon modern.
*   **Google Fonts**: Tipografi elegan dengan font "Poppins".
*   **Swiper.js**: Galeri portofolio yang interaktif.

## 🛠️ Build

CSS Tailwind di-build statis ke `css/styles.css`, dan daftar gambar galeri di-generate otomatis dari folder `img/` ke `index.html`. Setelah mengubah class di `index.html` atau menambah/mengurangi gambar, jalankan:

```bash
npm install
npm run build
```

`npm run build` menjalankan `build:css` (Tailwind) dan `generate-gallery` (script). Untuk development, `npm run watch:css` me-rebuild CSS secara otomatis saat file berubah.

### Kategori & caption galeri

Script `scripts/generate-gallery.mjs` membaca semua gambar di `img/` dan menyuntikkan `window.GALLERY_DATA` ke `index.html` (di antara marker `GENERATED:GALLERY_DATA`). Kategori tiap foto ditentukan dari:

1. **`src/gallery.json`** — manifest opsional, format:
   ```json
   {
       "1.jpg": { "category": "kanopi", "title": "Kanopi minimalis selesai" }
   }
   ```
   `category` yang valid: `kanopi`, `pagar`, `railing`, `balkon`, `plafon`, `kitchen`, `aktivitas`, `lainnya`. `title` opsional — dipakai sebagai caption di lightbox.
2. **Prefix nama file** — mis. `kanopi-1.jpg`, `pagar-2.jpg` otomatis masuk kategori terkait.
3. **Default** — `lainnya` jika tidak ada yang cocok.

Filter kategori yang kosong otomatis disembunyikan dari UI.

## 🚀 Cara Menjalankan

Proyek ini tidak memerlukan proses instalasi atau *build* yang rumit.

1.  **Clone repository ini:**
    ```bash
    git clone https://github.com/BotHunting/BAL.git
    ```

2.  **Buka file `index.html`:**
    Cukup buka file `index.html` di browser pilihan Anda.

## 📞 Kontak

*   **Telepon/WA**: +62 813-8768-0776
*   **Alamat**: Tarikolot, Kec. Citeureup, Kab. Bogor, Jawa Barat

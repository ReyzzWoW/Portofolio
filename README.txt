PORTOFOLIO TOBAR RAIHAN
=======================
Portofolio statis (HTML, CSS, JavaScript) tentang jaringan, Linux, dan security lab dasar.
Dibuat sebagai latihan belajar membuat web dengan bantuan AI.

ISI FOLDER
  index.html      halaman utama
  cv.html         CV (bisa dicetak / disimpan PDF)
  style.css       tampilan
  script.js       animasi + kalkulator subnet & VLSM
  assets/         foto profil, favicon
  downloads/      file konfigurasi dan catatan tiap project (+ CV PDF)

MENJALANKAN LOKAL
  Buka index.html di browser, atau jalankan server sederhana:
    python3 -m http.server 8000
  lalu buka http://localhost:8000

PUBLIKASI GRATIS (GitHub Pages)
  1. Upload semua isi folder ini ke repository GitHub.
  2. Settings > Pages > Source: "Deploy from a branch" > branch main, folder / (root).
  3. Tunggu beberapa menit, situs tampil di https://USERNAME.github.io/NAMA-REPO/
  4. Setelah punya alamat final, tambahkan di <head> index.html:
       <meta property="og:url" content="ALAMAT-FINAL">
       <meta property="og:image" content="ALAMAT-FINAL/assets/profile.jpg">
     (og:image harus alamat lengkap supaya pratinjau saat dibagikan muncul).

MENAMBAH SCREENSHOT PROJECT
  1. Simpan gambar di assets/projects/ (lebar maks 1200 px, format .jpg atau .webp).
  2. Di kartu project pada index.html, ganti isi <div class="project-image ...">
     dengan: <img src="assets/projects/nama.jpg" alt="Deskripsi singkat" loading="lazy"
             style="width:100%;height:100%;object-fit:cover">
  Saran isi: topologi Packet Tracer, hasil ping / show ip route, foto praktik kabel.

CATATAN
  - Gambar latar pegunungan masih dimuat dari Unsplash. Untuk situs yang tidak
    bergantung pada pihak lain, unduh gambarnya ke assets/ lalu ganti URL di style.css
    (.mountain-photo). Kredit fotografer tetap dipertahankan di footer.
  - CV PDF dibuat dari cv.html. Jika isi CV berubah, buat ulang PDF-nya
    (Cetak > Simpan sebagai PDF) lalu timpa downloads/CV-Tobar-Raihan.pdf.

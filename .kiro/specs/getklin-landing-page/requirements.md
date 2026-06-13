# Dokumen Persyaratan

## Pendahuluan

Dokumen ini mendefinisikan persyaratan untuk landing page profesional Getklin Laundry Express — layanan binatu yang berlokasi di Ciomas, Kabupaten Bogor, Jawa Barat. Landing page ini bertujuan untuk menampilkan profil bisnis, layanan, testimoni pelanggan, dan informasi kontak secara profesional guna menarik pelanggan baru dan meningkatkan kepercayaan pelanggan yang sudah ada.

## Glosarium

- **Landing_Page**: Halaman web satu halaman (single-page) yang menampilkan informasi bisnis Getklin Laundry Express secara lengkap dan profesional
- **Hero_Section**: Bagian utama di atas halaman yang menampilkan nama bisnis, tagline, dan ajakan bertindak (call-to-action)
- **Navigation_Bar**: Komponen navigasi di bagian atas halaman yang memungkinkan pengguna berpindah antar bagian halaman
- **Service_Section**: Bagian halaman yang menampilkan daftar layanan binatu yang ditawarkan
- **Testimonial_Section**: Bagian halaman yang menampilkan ulasan dan testimoni dari pelanggan
- **Contact_Section**: Bagian halaman yang menampilkan informasi kontak, alamat, dan jam operasional
- **CTA_Button**: Tombol ajakan bertindak yang mengarahkan pengguna untuk menghubungi bisnis via WhatsApp
- **Visitor**: Pengguna yang mengakses landing page melalui browser web
- **Responsive_Layout**: Tata letak halaman yang menyesuaikan tampilan secara otomatis berdasarkan ukuran layar perangkat

## Persyaratan

### Persyaratan 1: Navigasi Halaman

**User Story:** Sebagai pengunjung, saya ingin menavigasi halaman dengan mudah, sehingga saya dapat menemukan informasi yang saya butuhkan dengan cepat.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL menampilkan Navigation_Bar tetap (sticky) di bagian atas halaman yang berisi logo/nama bisnis "Getklin Laundry Express" dan tautan ke setiap bagian halaman
2. WHEN Visitor mengklik tautan navigasi, THE Landing_Page SHALL menggulir halaman secara halus (smooth scroll) ke bagian yang dituju
3. WHEN Visitor mengakses Landing_Page dari perangkat mobile dengan lebar layar kurang dari 768px, THE Navigation_Bar SHALL menampilkan menu hamburger yang dapat dibuka dan ditutup

### Persyaratan 2: Hero Section

**User Story:** Sebagai pengunjung, saya ingin langsung melihat identitas bisnis dan nilai utamanya, sehingga saya tahu bahwa ini adalah layanan binatu yang terpercaya.

#### Kriteria Penerimaan

1. THE Hero_Section SHALL menampilkan nama bisnis "Getklin Laundry Express", tagline yang menarik dalam Bahasa Indonesia, dan rating 4.6 dari 71 ulasan
2. THE Hero_Section SHALL menampilkan CTA_Button utama yang bertuliskan ajakan untuk menghubungi via WhatsApp
3. WHEN Visitor mengklik CTA_Button pada Hero_Section, THE Landing_Page SHALL membuka tautan WhatsApp ke nomor 0821-1299-7172 di tab baru

### Persyaratan 3: Bagian Layanan

**User Story:** Sebagai pengunjung, saya ingin mengetahui layanan apa saja yang ditawarkan, sehingga saya dapat memilih layanan yang sesuai kebutuhan saya.

#### Kriteria Penerimaan

1. THE Service_Section SHALL menampilkan daftar layanan binatu dalam format kartu (card) yang mencakup minimal: Cuci Lipat, Cuci Setrika, Cuci Express, dan layanan Antar Jemput
2. THE Service_Section SHALL menampilkan ikon atau ilustrasi visual untuk setiap layanan yang ditawarkan
3. THE Service_Section SHALL menampilkan deskripsi singkat untuk setiap layanan dalam Bahasa Indonesia

### Persyaratan 4: Keunggulan Bisnis

**User Story:** Sebagai pengunjung, saya ingin mengetahui keunggulan Getklin dibandingkan kompetitor, sehingga saya merasa yakin untuk menggunakan jasanya.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL menampilkan bagian keunggulan yang mencakup minimal: Hasil Bersih dan Wangi, Tepat Waktu, Layanan Antar Jemput, dan Promo Menarik
2. THE Landing_Page SHALL menampilkan setiap keunggulan dengan ikon representatif dan deskripsi singkat dalam Bahasa Indonesia

### Persyaratan 5: Testimoni Pelanggan

**User Story:** Sebagai pengunjung, saya ingin membaca ulasan dari pelanggan lain, sehingga saya merasa lebih percaya terhadap kualitas layanan.

#### Kriteria Penerimaan

1. THE Testimonial_Section SHALL menampilkan minimal 3 testimoni pelanggan asli dalam format kartu
2. THE Testimonial_Section SHALL menampilkan teks ulasan dan rating bintang untuk setiap testimoni
3. THE Testimonial_Section SHALL menampilkan rating keseluruhan 4.6 dari 5 bintang berdasarkan 71 ulasan

### Persyaratan 6: Informasi Kontak dan Lokasi

**User Story:** Sebagai pengunjung, saya ingin mengetahui lokasi, jam operasional, dan cara menghubungi bisnis, sehingga saya dapat menggunakan layanan mereka.

#### Kriteria Penerimaan

1. THE Contact_Section SHALL menampilkan alamat lengkap "Jl. Raya Taman Pagelaran, Padasuka, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610"
2. THE Contact_Section SHALL menampilkan nomor telepon 0821-1299-7172 sebagai tautan yang dapat diklik untuk menelepon langsung
3. THE Contact_Section SHALL menampilkan jam operasional: buka hingga pukul 20.00
4. THE Contact_Section SHALL menampilkan informasi area layanan: melayani wilayah Ciomas dan area di sekitarnya
5. THE Contact_Section SHALL menampilkan peta lokasi menggunakan embed Google Maps atau peta statis

### Persyaratan 7: Tombol WhatsApp Mengambang

**User Story:** Sebagai pengunjung, saya ingin dapat langsung menghubungi bisnis kapan saja saat menjelajahi halaman, sehingga saya tidak perlu mencari informasi kontak.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL menampilkan CTA_Button mengambang (floating) dengan ikon WhatsApp di sudut kanan bawah halaman yang selalu terlihat saat menggulir
2. WHEN Visitor mengklik CTA_Button mengambang, THE Landing_Page SHALL membuka tautan WhatsApp ke nomor 0821-1299-7172 dengan pesan template dalam Bahasa Indonesia

### Persyaratan 8: Desain Responsif

**User Story:** Sebagai pengunjung, saya ingin halaman terlihat baik di perangkat apa pun, sehingga saya mendapat pengalaman yang nyaman di desktop maupun mobile.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL menerapkan Responsive_Layout yang menyesuaikan tata letak untuk layar desktop (lebih dari 1024px), tablet (768px hingga 1024px), dan mobile (kurang dari 768px)
2. THE Landing_Page SHALL menampilkan semua teks dalam ukuran yang terbaca dengan baik di semua ukuran layar tanpa perlu melakukan zoom
3. THE Landing_Page SHALL memastikan semua gambar dan ikon dimuat dengan ukuran yang sesuai untuk setiap ukuran layar

### Persyaratan 9: Performa dan SEO

**User Story:** Sebagai pemilik bisnis, saya ingin halaman dimuat dengan cepat dan mudah ditemukan di mesin pencari, sehingga lebih banyak pelanggan potensial yang mengunjungi halaman.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL memuat konten utama (Largest Contentful Paint) dalam waktu kurang dari 3 detik pada koneksi 3G
2. THE Landing_Page SHALL menyertakan meta tag SEO yang relevan termasuk title, description, dan Open Graph tags dalam Bahasa Indonesia
3. THE Landing_Page SHALL menggunakan tag HTML semantik (header, nav, main, section, footer) untuk aksesibilitas dan SEO

### Persyaratan 10: Footer

**User Story:** Sebagai pengunjung, saya ingin melihat informasi ringkasan bisnis di bagian bawah halaman, sehingga saya mendapat kesan profesional dan lengkap.

#### Kriteria Penerimaan

1. THE Landing_Page SHALL menampilkan footer yang berisi nama bisnis, hak cipta, dan tautan cepat ke setiap bagian halaman
2. THE Landing_Page SHALL menampilkan kategori bisnis "Layanan Binatu" pada footer

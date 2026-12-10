# GMT 55 - Landing Page Internet Service Provider

Landing page penjualan layanan internet (ISP) dengan warna dominan biru navy dan aksen kuning.
Situs statis murni: HTML, CSS, dan sedikit JavaScript. Tanpa framework dan tanpa proses build,
jadi bisa langsung dibuka di browser atau dipasang di GitHub Pages.

## Isi halaman

1. Header dan navigasi
2. Hero (judul utama, tombol ajakan, kecepatan hingga 100 Mbps)
3. Keunggulan layanan
4. Paket internet (Lite, Family, Gamer / Bisnis)
5. Cara berlangganan (3 langkah)
6. Formulir cek area dan pendaftaran
7. FAQ (accordion)
8. Ajakan menghubungi via WhatsApp
9. Footer

## Struktur folder

```
gmt-55-landing-page/
├── index.html              # Halaman utama
├── css/
│   └── style.css           # Seluruh gaya (warna ada di variabel :root)
├── js/
│   └── main.js             # Tautan WhatsApp, formulir, tahun hak cipta
├── assets/
│   └── img/
│       ├── logo.png        # Logo (dipakai di header dan footer)
│       └── favicon.png     # Ikon tab browser
├── .gitignore
└── README.md
```

## Menjalankan di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Yang perlu diisi sebelum tayang

| Yang diisi | Lokasi | Keterangan |
| --- | --- | --- |
| Nomor WhatsApp | `index.html`, atribut `data-whatsapp` pada tag `<body>` | Format `628123456789` (tanpa `+` dan spasi) |
| Harga paket | `index.html`, bagian `#paket`, teks `Rp [HARGA]` | Ada 3 tempat |
| Kontak footer | `index.html`, bagian footer: `[NOMOR TELEPON]`, `[EMAIL]`, `[ALAMAT KANTOR]` | |
| Nama paket, kecepatan, fitur | `index.html`, bagian `#paket` | Sesuaikan dengan produk Anda |
| Logo dan favicon | `assets/img/logo.png` dan `assets/img/favicon.png` | Timpa dengan nama file yang sama |
| Warna | `css/style.css`, variabel di blok `:root` | Navy: `--navy-*`, kuning: `--yellow` |

Tips: cari tanda kurung siku `[` di seluruh proyek (Ctrl+Shift+F di VS Code) untuk menemukan semua placeholder.

## Cara kerja formulir

GitHub Pages hanya menyajikan file statis, jadi formulir tidak bisa menyimpan data ke server.
Karena itu, saat pengunjung menekan **Cek Area dan Daftar**, WhatsApp terbuka dengan pesan yang sudah
berisi nama, nomor, dan alamat mereka. Pesan dikirim ke nomor di atribut `data-whatsapp`.
Jika atribut itu masih kosong, WhatsApp akan meminta pengunjung memilih penerima sendiri.

Jika ingin data masuk ke spreadsheet atau email, ganti bagian `submit` di `js/main.js`
dengan layanan formulir pihak ketiga (misalnya Google Forms atau Formspree).

## Deploy ke GitHub Pages

1. Unggah **isi** folder ini ke repositori, sehingga `index.html` berada di root repositori.
2. Buka **Settings** > **Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, kemudian **Save**.
4. Tunggu beberapa menit. Situs akan tersedia di `https://<username>.github.io/<nama-repo>/`.

## Catatan teknis

- Font **Plus Jakarta Sans** dimuat dari Google Fonts. Jika font gagal dimuat, browser memakai font sistem.
- Tampilan responsif untuk desktop, tablet, dan ponsel.
- Aksesibilitas dasar: tautan lompat ke konten, label formulir, FAQ memakai elemen `<details>`, dan fokus keyboard terlihat.
- Akordion FAQ yang menutup otomatis saat item lain dibuka memerlukan browser modern. Di browser lama, beberapa item bisa terbuka bersamaan.

# nyeleneh-site

Situs & CMS editorial **nyeleneh** — dibangun dengan **Astro + Sveltia CMS**, siap deploy gratis ke **Cloudflare Pages** dengan repo GitHub ini.

> Tagline: _Suara Akar Rumput, Nalar Cendekia Organik_

## Cara kerja singkat

```
Redaksi tulis artikel di  https://situs-anda/admin  (login GitHub)
        ↓ otomatis commit ke repo GitHub ini (konten = file Markdown)
Cloudflare Pages membangun ulang situs  (±1 menit)
        ↓
nyeleneh.web.id diperbarui — statis, cepat, aman,
dan preview WhatsApp/Facebook langsung menampilkan sampul artikel.
```

## Isi repo

| Lokasi | Isi |
| --- | --- |
| `src/content/articles/` | Artikel (Markdown — dikelola lewat CMS) |
| `src/content/halaman/` | Halaman: Tentang, Pedoman Media Siber, Kontak, dll. |
| `src/content/settings/site.yml` | Identitas situs: nama, tagline, kontak, buletin (edit lewat CMS) |
| `src/pages/` | Templat halaman (beranda, artikel, rubrik, pencarian, 404, RSS) |
| `public/uploads/` | Gambar (logo, sampul artikel — dikelola lewat CMS) |
| `public/admin/` | Sveltia CMS (halaman `/admin/`) |
| `public/_redirects` | Pengalihan URL lama WordPress (`/category/…` → `/kategori/…`, `/feed/` → `/rss.xml`) |
| `PANDUAN-DEPLOY.md` | **Panduan lengkap deploy & pemakaian (baca ini)** |

## Perintah lokal (opsional, untuk pengembangan)

```bash
npm install
npm run dev      # pratinjau di http://localhost:4321
npm run build    # hasil akhir di folder dist/ (+ indeks pencarian Pagefind)
```

## Yang sudah terpasang

- Desain editorial Nyeleneh asli (ivory / charcoal / merah bata, Source Serif 4)
- Metadata Open Graph + Twitter Card lengkap (sampul artikel tampil saat dibagikan)
- Pencarian situs berbahasa Indonesia (Pagefind), RSS, sitemap XML, schema Article
- 7 rubrik: Nyeleneh, Opini, Esai, Politik, Pendidikan, Kultur, Liputan
- Semua teks situs dapat diubah tanpa menyentuh kode (via CMS → Pengaturan Situs)
- Tombol bagikan WhatsApp / Facebook / X / Telegram / Email / salin tautan
- Tanpa form palsu: seksi buletin hanya muncul bila diisi endpoint form sungguhan

Dokumentasi deploy: **[PANDUAN-DEPLOY.md](./PANDUAN-DEPLOY.md)**

# PANDUAN DEPLOY — nyeleneh-site

Panduan lengkap memindahkan **nyeleneh.web.id** dari InfinityFree/WordPress ke **GitHub + Cloudflare Pages** — gratis selamanya. Tidak perlu keahlian coding: semua langkah berupa klik-klik dan salin-tempel.

Perkiraan total waktu: **45–90 menit** (sebagian besar menunggu propagasi DNS).

---

## Persiapan (5 menit)

Siapkan tiga hal, semuanya gratis:

1. **Akun GitHub** — daftar di https://github.com/signup (jika belum punya).
2. **Akun Cloudflare** — daftar di https://dash.cloudflare.com/sign-up (pilih paket Free).
3. **Akses ke registrar domain** `nyeleneh.web.id` — tempat Anda membeli domain (untuk mengganti nameserver di Langkah 5).

---

## Langkah 1 — Unggah repo ini ke GitHub (10 menit)

1. Login GitHub → klik tombol hijau **New repository**.
2. Nama repo: `nyeleneh-site`. Pilih **Public** (Sveltia CMS butuh repo public agar bisa commit; kontennya memang untuk dibaca publik). Klik **Create repository**.
3. Di halaman repo kosong, klik tautan **uploading an existing file**.
4. Buka folder hasil ekstrak `nyeleneh-site.zip`, **pilih semua isi folder** (bukan foldernya), seret ke area unggah GitHub.
   - Tidak perlu mengunggah folder `node_modules`, `dist`, atau `.astro` — file zip ini memang tidak menyertakannya.
5. Tunggu unggahan selesai → tulis pesan commit apa saja (mis. "situs awal") → klik **Commit changes**.

---

## Langkah 2 — Hubungkan ke Cloudflare Pages (10 menit)

1. Login https://dash.cloudflare.com → menu kiri **Workers & Pages** → tombol **Create** → tab **Pages** → **Connect to Git**.
2. Otorisasi GitHub bila diminta → pilih repo `nyeleneh-site` → **Begin setup**.
3. Isi pengaturan build:
   - **Project name**: `nyeleneh` (akan menjadi `nyeleneh.pages.dev`)
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Buka **Environment variables (advanced)** → tambahkan satu variabel:
   - `NODE_VERSION` = `22`
5. Klik **Save and Deploy**. Tunggu 2–4 menit sampai status **Success**.
6. Buka URL `https://nyeleneh.pages.dev` — situs Nyeleneh Anda sudah hidup!

**Uji preview sebelum lanjut** (ini momen penting):

- Buka https://developers.facebook.com/tools/debug/ → masukkan `https://nyeleneh.pages.dev/pendidikan-indonesia-dan-paradoks-kemajuan-ketika-teknologi-berlari-lebih-cepat-daripada-kemampuan-berpikir/` → klik **Debug**. Harusnya **tanpa tanda warning**, judul & gambar sampul terbaca.
- Kirim link yang sama ke WhatsApp Anda sendiri — thumbnail sampul harus muncul.
  (Catatan: `og:image` masih menunjuk ke domain lama selama domain belum dipindah — tidak masalah, gambar di domain lama masih hidup, preview tetap tampil.)

---

## Langkah 3 — Aktifkan login CMS (15 menit)

CMS berada di `https://nyeleneh.pages.dev/admin/` (dan nanti `https://nyeleneh.web.id/admin/`). Supaya bisa login, pasang "gerbang login GitHub" gratis:

### 3a. Deploy worker autentikasi

1. Buka https://github.com/sveltia/sveltia-cms-auth
2. Klik tombol **Deploy to Cloudflare** di README repo tersebut, ikuti prosesnya sampai worker terbentuk.
3. Beri nama mudah diingat, misalnya `auth-nyeleneh`. Catat alamatnya: `https://auth-nyeleneh.<subdomain-Anda>.workers.dev`

### 3b. Buat aplikasi GitHub OAuth

1. Buka https://github.com/settings/developers → **New OAuth App**.
2. Isi:
   - **Application name**: `nyeleneh CMS`
   - **Homepage URL**: `https://nyeleneh.web.id`
   - **Authorization callback URL**: `https://auth-nyeleneh.<subdomain-Anda>.workers.dev/callback`
3. Klik **Register application** → catat **Client ID** → klik **Generate a new client secret** → catat **Client Secret**.

### 3c. Isi kredensial di worker

1. Di dashboard Cloudflare → **Workers & Pages** → buka worker `auth-nyeleneh` → **Settings → Variables**.
2. Tambahkan variabel (Environment variable, **Encrypt** untuk secret):
   - `GITHUB_CLIENT_ID` = Client ID Anda
   - `GITHUB_CLIENT_SECRET` = Client Secret Anda
3. Deploy ulang worker bila diminta.

### 3d. Sambungkan CMS ke repo Anda

1. Edit file `public/admin/config.yml` di GitHub (klik file → ikon pensil):
   - Ganti `GANTI-USERNAME/nyeleneh-site` dengan username GitHub Anda, contoh: `akunnyeleneh/nyeleneh-site`.
   - Hapus tanda `#` di depan `base_url:` dan isi dengan alamat worker Anda: `https://auth-nyeleneh.<subdomain-Anda>.workers.dev`
2. Commit perubahan.
3. Buka `https://nyeleneh.pages.dev/admin/` → **Login with GitHub** → izinkan akses.

Selesai — sekarang Anda punya WordPress-class admin, gratis, tanpa server.

---

## Langkah 4 — Pindahkan domain nyeleneh.web.id (menunggu 5 menit s.d. 24 jam)

1. Di dashboard Cloudflare → **Add a domain** → masukkan `nyeleneh.web.id` → pilih paket **Free**.
2. Cloudflare akan menampilkan **2 nameserver**, misalnya `ada.ns.cloudflare.com` dan `bob.ns.cloudflare.com`.
3. Login ke **registrar tempat Anda membeli domain .web.id** → cari menu pengaturan **DNS / Nameserver** → ganti nameserver lama (ns1/ns2 InfinityFree) dengan dua nameserver Cloudflare → simpan.
4. Tunggu propagasi (biasanya <1 jam, maksimal 24 jam). Status di Cloudflare akan berubah **Active**.
5. Kembali ke **Workers & Pages** → proyek `nyeleneh` → tab **Custom domains** → **Set up a custom domain** → masukkan `nyeleneh.web.id` → **Continue** → **Activate domain**.
6. Cloudflare otomatis memasang SSL (chain lengkap). Selesai — `https://nyeleneh.web.id` kini menayangkan situs baru.

**Uji akhir:**
- Facebook Sharing Debugger → `https://nyeleneh.web.id/pendidikan-…-berpikir/` → **Scrape Again** → harus hijau semua.
- Kirim link ke WhatsApp (tambahkan `?tes=1` di ujung URL agar WA mengambil ulang) → sampul muncul.

---

## Langkah 5 — Rutinitas menerbitkan artikel (2 menit per artikel)

1. Buka `https://nyeleneh.web.id/admin/` → login GitHub.
2. **Artikel → Add article**:
   - Judul, Dek (ringkasan singkat untuk kartu & preview medsos — boleh dikosongkan, paragraf pertama otomatis dipakai).
   - **Tanggal Terbit**, **Rubrik** (Nyeleneh/Opini/Esai/Politik/Pendidikan/Kultur/Liputan), Penulis.
   - **Gambar Sampul**: klik area gambar → pilih dari pustaka / unggah file baru (satu artikel satu sampul — ini gambar yang muncul di WhatsApp).
   - Tulis isi di editor Markdown (menulis paragraf biasa sama seperti Word; alat **B**, *I*, heading, tautan, gambar tersedia di toolbar).
3. Klik **Save** → status **Published** → tunggu ±1 menit → artikel tampil di situs.
4. Ubah kapan saja: buka artikel di CMS → sunting → **Save** → situs ter-update otomatis.

Menu CMS lainnya:

| Menu | Fungsi |
| --- | --- |
| **Artikel** | Tulis, sunting, jadikan draf, hapus artikel |
| **Halaman** | Kelola Tentang, Pedoman Media Siber, Kontak, dsb. — halaman baru otomatis muncul di footer |
| **Pengaturan Situs** | Nama situs, tagline, deskripsi, teks footer, email/WhatsApp kontak, sosial media, buletin |

---

## Catatan penting

- **URL lama tetap hidup**: artikel WordPress Anda punya URL yang sama persis di situs baru; `/category/pendidikan/` otomatis dialihkan ke `/kategori/pendidikan/`; `/feed/` dialihkan ke `/rss.xml`. Tautan yang sudah tersebar tidak mati.
- **WordPress lama di InfinityFree**: setelah situs baru stabil, matikan opsi "Allow search engines" di WP lama (Settings → Reading) agar Google tidak mengindeks dua kali, atau biarkan sebagai arsip pribadi. Tidak perlu dihapus.
- **Batas paket gratis Cloudflare Pages**: 500 kali build per bulan (setiap kali publish/edit = 1 build) — sangat cukup untuk ritme media independen.
- **Gambar sampul ideal**: 1200×675 piksel, di bawah 400 KB, teks penting jangan terlalu menempel tepi gambar.
- **Buletin**: default disembunyikan. Aktifkan lewat CMS → Pengaturan Situs → Buletin → tempel URL endpoint form dari Mailchimp/MailerLite/Brevo (gratis) — jangan diaktifkan sebelum URL diisi (situs tidak memasang form palsu).
- **Komentar pembaca** tidak disertakan di versi awal. Bila nanti dibutuhkan, rekomendasi gratis yang cocok dengan stack ini: **giscus** (memakai GitHub Discussions) — tinggal minta dipasangkan.
- **Cadangan konten**: seluruh konten Anda adalah file Markdown di repo GitHub — GitHub sekaligus menjadi backup abadi. Ekspor kapan pun dengan mengunduh repo (Code → Download ZIP).

## Jika ada masalah

| Gejala | Solusi |
| --- | --- |
| Build gagal di Cloudflare | Cek log build di Workers & Pages → proyek → Deployments. Pastikan `NODE_VERSION=22` terpasang. |
| Tidak bisa login CMS | Cek `public/admin/config.yml`: repo & base_url sudah diisi? Client ID/Secret di worker benar? Callback URL OAuth App persis `https://…workers.dev/callback`? |
| Perubahan CMS tidak muncul | Tunggu build selesai (Deployments → status Success), lalu refresh. |
| Preview WA belum muncul | WhatsApp menyimpan cache per-URL — tambahkan `?tes=1` di ujung link untuk memaksa ambil ulang. |
| Domain belum aktif | Propagasi DNS sampai 24 jam; cek status di dashboard Cloudflare. |

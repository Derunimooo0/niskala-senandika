# Niskala Senandika — Portfolio

Portofolio scrapbook editorial untuk **Niskala Senandika** (*Finance Analyst & Illustration*), dibangun dengan **Next.js (App Router)**, TypeScript, dan animasi spring `motion`.

## Style reference

Visually derived from the supplied reference artwork:

| Element | Diambil dari referensi |
| --- | --- |
| Background kertas | `#FFF8F5` + grain halus |
| Palet utama | sage `#C4D2B1`, mint `#E8F1DE`, blush `#FAEBEC`, apricot `#FAE5D0`, oranye `#F0A040`, tinta `#34302A` |
| Tipografi | Fraunces (editorial serif), Caveat (catatan tangan), DM Sans (isi) |
| Komposisi | collage kertas miring, washi tape, stempel putus-putus, jendela pop-up, ilustrasi tinta & botani |
| Penutup | pita penuh warna sage dengan sapaan "Thank YOU!" |

Semua ilustrasi di halaman ini adalah SVG orisinal yang dibuat khusus untuk portofolio ini — tidak ada aset pihak ketiga.

## Animasi pop-up

- Jendela pop-up spring untuk surat, tentang, keahlian, tiap ilustrasi, arsip konsep, stempel acak, dan kartu kontak
- Welcome pop-up saat kunjungan pertama
- Pop-in saat scroll untuk setiap kartu kertas, dengan hover & tap yang memantul
- Tab catatan analisis, grafik batang yang muncul naik, toast salin email, dan menu mobile yang muncul
- Mendukung `prefers-reduced-motion`

## Kontak

`bukansaya0404@gmail.com`

## Menjalankan lokal

```bash
npm install
npm run dev
```

## Build statis & deploy ke GitHub Pages

```bash
NEXT_PUBLIC_BASE_PATH=/niskala-senandika npm run build
# hasil statis ada di folder out/
```

Situs ini dipublikasikan dari branch `gh-pages` (isi folder `out/` + file `.nojekyll`) melalui **Settings → Pages → Deploy from a branch: gh-pages / (root)**.

Untuk memperbarui situs setelah mengubah kode di `main`:

```bash
git add -A && git commit -m "Update portfolio" && git push
NEXT_PUBLIC_BASE_PATH=/niskala-senandika npm run build
# salin isi out/ ke worktree gh-pages, tambahkan .nojekyll, lalu commit & push ke gh-pages
```

**Live:** https://derunimooo0.github.io/niskala-senandika/

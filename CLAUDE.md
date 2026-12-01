# Iconic Make Over · IQOS × DWP 2026 — konteks untuk Claude

File ini dibaca otomatis oleh Claude (Claude Code / Claude desktop) saat folder ini dibuka. Isinya keputusan desain
yang sudah disepakati dengan klien. Ikuti aturan ini; kalau ada permintaan baru yang bertentangan, ikuti permintaan
baru lalu perbarui file ini.

- Komunikasi dengan designer dalam **Bahasa Indonesia**; teks UI di app dalam **Bahasa Inggris**.
- Cara jalan, alur, CONFIG, dan daftar file ada di `README.md`.

## Event & brief
- Kampanye **Curious Beats × DWP 2026 Jakarta**, 11–13 Dec 2026, JIEXPO Kemayoran. Booth IQOS (House of IQOS).
- Brief engagement: **Output = print lenticular + gambar hasil make-up via QR download. Device = tablet portrait.
  Skin = KV DWP.**
- Alur: Home → Consent → Kamera (TAKE PHOTO, 3-2-1) → Loading (scan mata) → Result (lenticular + QR + FINISH).
- Tanpa poin, tanpa kuis, tanpa input nama, tanpa Guardian (konsep lama, sudah tidak dipakai).

## Device & ukuran
- Tablet portrait layar sentuh, basis desain **800×1280**. Semua ukuran di kode dalam px basis ini.
- Tombol utama **300×64**, teks 20 px bold uppercase, letter-spacing .12em.
- Kalau diminta ukuran/jarak: ukur di browser pada 800×1280 (`getBoundingClientRect`) dan laporkan dalam tabel.
- Posisi saat ini (y, px): lockup 360 lebar y 64–123 di semua layar · Home ring y 330–970, CLICK TO START
  1002–1066 · kamera judul 161–280, kartu 4R 552×828 (308–1136), tombol 1172–1236 · loading kalimat 1150, progres
  1196–1232 · result judul 150–243, kartu 440×660 (262–922), panel QR 942–1136 (QR 150), FINISH 1154–1218,
  hitung mundur 1236.

## Warna (hex resmi brand)
| Peran | Hex |
|---|---|
| Primary (tombol utama, state aktif) | `#0DECFF` |
| Secondary | `#E5FDFF` |
| Background gelap | `#02050F` |
| Panel / card | `#03163D` |
| Teks utama | `#FFFFFF` |
| Teks sekunder | `#FFFFFF` 75% |
| Aksen | `#1A208D` |
| Outline tombol utama (2 px) | `#9FF7FF` |
- Glow/neon sedikit saja, hanya untuk state aktif. Jangan pakai pink/merah neon; merah hanya di logo DWP.

## Skin KV DWP (sudah disepakati)
- Background `background-web.png` (KV portrait) **ikut beat 124 BPM**: drift + napas pelan, dorongan kecil tiap
  kick, kabut cyan tengah, wash indigo lantai. Semua di-ease, tidak boleh melompat/"dredet". **Tanpa overlay gelap.**
  **Jangan** pakai garis laser yang menyapu kiri-kanan.
- Ring segitiga KV (`ring.webp`, aset gambar, bukan digambar kode) **hanya di Home**, berdenyut tipis + glow tipis,
  judul di dalam lubangnya.
- Lockup putih `logo-lockup-white.png` di semua layar, tidak menempel ke bar atas.
- Edge bar `edge-bar.png` 8 px di tepi atas dan bawah, selalu paling atas.
- Judul putih uppercase dengan bayangan gelap (bukan glow). Label kecil sentence case.
- Tombol utama: pill cyan, outline 2 px `#9FF7FF`, teks gelap, tanpa glow.
- Panel/card: `card-bg.webp` + garis 2 px cyan, sudut membulat. Tanpa tekstur logam/baut/bevel.
- Font IQOS di `fonts/` (Regular, Bold untuk judul, Light).
- **Jangan tambahkan**: peringatan kesehatan 21+, tombol Fullscreen, poin/+PTS, ornamen yang mirip tombol (bikin
  pengunjung kiosk bingung; elemen dekorasi harus `pointer-events: none`).

## Output & result
- 4R 1200×1800 (4×6 inci, 300 dpi). Dua layer lenticular: BEFORE = foto apa adanya, AFTER = foto + make-up mata.
  Keduanya punya dressing sama, jadi saat print dimiringkan hanya make-up yang berubah.
- **Tanpa materi bermerek di foto hasil** (komentar DRG 23 Nov 2026): tidak ada logo IQOS / lockup Curious Beats ×
  DWP dan gradasi gelap atasnya. Yang tersisa hanya edge bar 10 px atas-bawah. Lockup di layar app tetap.
- **Preview result = animasi kartu miring 3D** (24 Nov 2026, dari video referensi klien): kartu berayun kiri ⇄ kanan
  (`TILT`: ±24°, satu siklus 4 dtk, perspektif 1600 px). Miring ke satu sisi = BEFORE, sisi lain = AFTER; gambar
  berganti di sekitar posisi lurus (crossfade ±5°), seperti print lenticular dimiringkan. **Tanpa label BEFORE/AFTER**
  (dihapus 24 Nov). Efek strip vertikal lama sudah tidak dipakai.
- **Tekstur garis lensa tipis** di **BEFORE dan AFTER**, di file (print, download QR, export) dan di preview
  (`LENS_TEX`: garis vertikal periode 6 px pada 1200 px = 50 LPI di 300 dpi, mode overlay 22%). Di layar teksturnya
  digambar terpisah dengan CSS (`.lens-tex`) supaya tidak moiré saat kartu diperkecil/dimiringkan.
- QR mengunduh AFTER. **Sementara (2 Des 2026)** upload-nya API yang sama dengan Taste Experience
  (`https://photo-ai-iims.zirolu.id/v1/taufest`, header `Authorization` = `client_id:secret`): form `name`
  (`Iconic Glow Up`), `phone` (`1`), `file` (AFTER JPEG). QR = URL di field `file`. BEFORE tidak ikut terkirim
  (API ini satu file); layer BEFORE tetap di perangkat untuk vendor print. Interlace untuk print = vendor print.
  Kalau upload gagal / offline, teks di panel QR: "QR code could not be generated…". Kartu result tetap tampil
  dulu; QR menyusul.
- **Panel pengaturan geser frame print: jangan dibuat** (sudah dibatalkan).

## Copy UI (feedback klien 23 Nov 2026)
| Layar | Copy |
|---|---|
| Home | judul ICONIC / GLOW UP · sub "Strike a pose. Unlock a new look." · tombol TAP TO START |
| Consent | brand: IQOS, BONDS, dan ZYN · hashtag #IQOS #BONDS #ZYN #STAYCURIOUS (**tanpa VEEV**) |
| Kamera | judul SHOW YOUR CURIOUS SIDE! · tombol TAKE PHOTO |
| Hitung mundur | judul berganti jadi HOLD YOUR POSE! selama 3-2-1 |
| Loading | judul YOUR ICONIC LOOK IS ON ITS WAY… · "Uncovering a different side of you…" tetap · progres: Preparing your photo… → Creating your new look… → Adding the finishing touches… → Almost ready… |
| Result | judul YOUR ICONIC LOOK IS HERE · label BEFORE/AFTER · panel QR: DOWNLOAD YOUR ICONIC LOOK / "Scan the QR code with your phone and save your photo." |
- Feedback make-up "jangan terlalu bold/menor" dijawab dengan aset cherry blossom (23 Nov 2026).

## Make-up & tracking mata
- Aset make-up: **`eye-look-cherry.webp`** (pink cherry blossom, **dua mata**, dari klien 24 Nov 2026; sumber
  `eye-look-cherry-source.png`, 2050×767). Dipasang di **kedua mata**, bunga di sudut luar masing-masing.
  Versi satu mata (23 Nov) sudah diganti, filenya di `backup/eye-looks-lama/`.
- **Pas dengan mata, tidak mencong**: tiap mata di aset punya titik sudut lubang mata sendiri (`left`/`right` di
  `EYE_LOOKS`: `outer`, `inner`), ditempel tepat di dua sudut mata hasil deteksi (landmark 33/133 dan 362/263) per
  mata, jadi ukuran dan kemiringan ikut masing-masing mata. Tinggi disesuaikan ke bukaan kelopak (landmark 159/145 atau 386/374), dibatasi `EYE_FIT` 0,85–1,2.
- **Bunga menyatu dengan wajah, tidak melayang** (23 Nov 2026): bagian aset di luar sudut luar mata (bunga) ditekuk
  ke wajah per baris: dipadatkan ke arah dalam supaya berakhir tepat di dalam tepi wajah pada ketinggian itu, jadi
  mengikuti lekukan pelipis/tulang pipi (face oval MediaPipe; tanpa tracking pakai elips `OFACE`). Dekat mata tidak
  diubah. Pemadatan dibatasi (`FACE_FIT.minSqueeze` 0,62) supaya kelopak bunga tidak gepeng; sisa yang lewat tepi
  wajah memudar halus (`feather`). Pengaturan di `FACE_FIT`.
- **Blend ke kulit** (`MAKEUP`): opacity 0,82, 45% digambar dengan mode multiply supaya warna kulit tetap tembus.
- Kalau ada aset baru: tambahkan ke `EYE_LOOKS` dengan, per mata, titik sudut lubang mata (px file), tinggi bukaan,
  titik bunga terjauh (`far`), rentang x mata itu (`part`) dan batas mulai mesh bunga (`meshTo`).
- 4 aset lama `eye-look-1…4` (bold/menor) **ditolak klien**, disimpan di `backup/eye-looks-lama/`, jangan dipakai lagi.
- Posisi make-up = mata pengunjung yang sebenarnya (MediaPipe Face Landmarker membaca foto sekali), lihat aturan
  sudut mata di atas. Kalau gagal/offline dalam 4 dtk,
  jatuh ke posisi tengah tetap (`OFACE`). Titik scanning di loading juga mengikuti mata.
- Untuk produksi make-up diganti model AI sungguhan.

## Cara kerja dengan user / klien
- Review biasanya lewat screenshot dengan kotak merah: kerjakan persis area itu, lalu laporkan apa yang berubah
  **dan apa yang tidak** diubah.
- Kalau diminta "alternatif": buat 3–4 opsi di app yang sama, bisa dipilih lewat switcher kecil di kanan bawah yang
  hanya muncul dengan `?demo=…`. Default tetap versi lama. Setelah dipilih, hapus opsi lain + switcher, dan catat
  yang ditolak di file ini supaya tidak ditawarkan lagi.
- Selalu cek hasil di browser (800×1280) sebelum melapor.
- Sebelum rework besar, cadangkan `index.html` ke `backup/index-<keterangan>-<tanggal>.html`.
- Setiap keputusan visual baru langsung dicatat di file ini.

## Riwayat keputusan (ringkas)
- Sempat TV portrait 1080×1920 → **13 Nov 2026 jadi tablet portrait 800×1280**.
- Sempat kamera "mata saja" → kembali **wajah penuh 4R** (10 Nov 2026).
- Result: lenticular (10–11 Nov) → foto ber-make-up saja (12 Nov) → **kembali lenticular 2 layer (13 Nov)**.
- Skin VEEV (ungu) dan konsep Guardian of Curiosmos ada di versi lain, **tidak dipakai** di sini.
- **15 Nov 2026**: fix flow berhenti di loading 100% kalau `index.html` dibuka langsung (file://): posisi lubang mata
  aset make-up disimpan di `EYE_HOLES` sebagai cadangan, dan error di result kembali ke Home (tidak menggantung).
  Cara jalan yang benar tetap lewat `node server.js` + http://localhost:5176.
- **23 Nov 2026**: copy diperbarui sesuai feedback klien (lihat tabel Copy UI), label BEFORE/AFTER di result, branding
  dihapus dari foto hasil.
- **23 Nov 2026**: filter make-up diganti ke aset pink cherry blossom (satu look), 4 look lama dipensiunkan.
- **23 Nov 2026 (2)**: make-up hanya di mata kiri foto, ditempel ke sudut mata (tidak mencong), opacity diturunkan +
  blend multiply ke kulit.
- **23 Nov 2026 (3)**: bunga di sudut luar mata ditekuk mengikuti tepi wajah + memudar di tepi (tidak melayang).
- **24 Nov 2026**: aset make-up diganti ke versi dua mata dari klien; dipasang di kedua mata dengan aturan yang sama
  (pas sudut mata, blend kulit, bunga mengikuti tepi wajah).
- **24 Nov 2026 (2)**: preview result jadi animasi kartu miring 3D before ⇄ after (tanpa label); tekstur garis lensa di
  kedua layer (file + preview).
- **2 Des 2026**: QR result dihubungkan ke API upload Taste Experience (`/v1/taufest`) untuk sementara. QR berisi
  URL publik foto AFTER. Link dummy `downloadBase` tidak dipakai lagi.
- **2 Des 2026 (2)**: selama kamera belum siap, kartu kamera kosong + teks "Prepare Camera…". Foto dummy tidak
  dipakai di jeda itu. Dummy tetap hanya kalau kamera gagal / tidak ada (review tanpa kamera).
- **2 Des 2026 (3)**: PWA (manifest + service worker) supaya bisa Add to Home Screen dan terbuka fullscreen
  portrait. Tetap tanpa tombol Fullscreen di dalam app.

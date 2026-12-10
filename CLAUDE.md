# Iconic Make Over · IQOS × DWP 2026 — konteks untuk Claude

File ini dibaca otomatis oleh Claude (Claude Code / Claude desktop) saat folder ini dibuka. Isinya keputusan desain
yang sudah disepakati dengan klien. Ikuti aturan ini; kalau ada permintaan baru yang bertentangan, ikuti permintaan
baru lalu perbarui file ini.

- Komunikasi dengan designer dalam **Bahasa Indonesia**; teks UI di app dalam **Bahasa Inggris**.
- Cara jalan, alur, CONFIG, dan daftar file ada di `README.md`.
- **Versi**: `VERSION` di `index.html` (tampil di pojok kiri bawah **layar**, bukan pojok stage). **Naikkan angka
  belakang setiap ada perubahan** (v0.8 → v0.9 → v1.0), termasuk perubahan kecil. Dot di sampingnya: hijau `#3DFF8A`
  online, merah `#FF3B4A` offline. Bukan tombol (`pointer-events: none`). Merah hanya untuk dot offline ini dan logo DWP.

## Event & brief
- Kampanye **Curious Beats × DWP 2026 Jakarta**, 11–13 Dec 2026, JIEXPO Kemayoran. Booth IQOS (House of IQOS).
- Brief engagement: **Output = gambar hasil make-up (4R) via QR download** (lenticular dibatalkan 30 Nov 2026).
  **Device = tablet portrait. Skin = KV DWP.**
- Alur: Home → Consent → Kamera (TAKE PHOTO, 3-2-1) → Loading (scan mata) → Result (foto hasil + QR + FINISH).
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
  pengunjung kiosk bingung; elemen dekorasi harus `pointer-events: none`). Fullscreen hanya saat app dibuka dari
  ikon Add to Home Screen (`manifest.webmanifest`, `display: fullscreen`), bukan dari tombol di dalam app.

## Output & result
- **30 Nov 2026 (klien): lenticular dibatalkan.** Output satu gambar 4R 1200×1800 (4×6 inci, 300 dpi) = foto +
  make-up mata + frame Teal aura (sejak 8 Des 2026; sebelumnya edge bar 10 px atas-bawah). Tidak ada layer BEFORE, tidak ada tekstur garis lensa.
- **Preview result = kartu hasil statis** (foto yang sudah pakai efek). **Tanpa label BEFORE/AFTER, tanpa animasi
  kartu miring.** Animasi tilt + tekstur lensa (24 Nov) sudah dihapus; versi lama di
  `backup/index-sebelum-random-4-look-tanpa-lenticular-2026-11-30.html`.
- **Tanpa materi bermerek di foto hasil** (komentar DRG 23 Nov 2026): tidak ada logo IQOS / lockup Curious Beats ×
  DWP dan gradasi gelap atasnya. Lockup di layar app tetap.
- **Frame result = "Teal aura"** (dipilih klien 8 Des 2026 dari 5 opsi, `FRAME`): slicing klien `frame/wave-teal.webp`
  + `frame/grad-lavender.webp` (putih = transparan; referensi jadi di `frame/ref/`) di bawah foto, bagian bawah foto
  makin gelap, garis cahaya ungu di atas, teks "CURIOSITY LOOKS / GOOD ON YOU" font IQOS Bold putih + glow turquoise
  `#19E8DA`. Frame ikut masuk ke gambar 4R yang diunduh dan **menggantikan edge bar** di gambar (edge bar di layar
  tetap). Gelombang memudar mulai dari bawah dagu (`from` 1060) supaya tidak menutup wajah.
  **Ditolak, jangan ditawarkan lagi**: Cyan flow, Magenta wave, Turquoise aura, Turquoise flow (slicing lain di
  `backup/frame-lama/`, versi 5 opsi di `backup/index-5-opsi-frame-2026-12-08.html`).
- QR mengunduh gambar AFTER. **10 Des 2026**: QR langsung berisi `https://services.grvty.id/{qrId}`
  (`qrId` = `IGU-` + 10 karakter alfanumerik unik), tidak menunggu API. Upload di belakang ke
  `POST /v1/submissions`: `externalUserId` (10 karakter unik), `qrId`, `after` (foto + make-up + frame),
  `before` (foto apa adanya). Header `x-app-key` dan `x-app-secret`. Offline: seluruh panel QR disembunyikan.
- **Panel pengaturan geser frame print: jangan dibuat** (sudah dibatalkan).

## Copy UI (feedback klien 23 Nov 2026)
| Layar | Copy |
|---|---|
| Home | judul ICONIC / GLOW UP · sub "Strike a pose. Unlock a new look." · tombol TAP TO START |
| Consent | copy klien 1 Des 2026: hanya pesan foto untuk pribadi, **tanpa kalimat konfirmasi usia 25+** (EN + ID) · brand: IQOS, BONDS, dan ZYN · hashtag #IQOS #BONDS #ZYN #STAYCURIOUS (**tanpa VEEV**) |
| Kamera | judul SHOW YOUR CURIOUS SIDE! · tombol TAKE PHOTO |
| Hitung mundur | judul berganti jadi HOLD YOUR POSE! selama 3-2-1 |
| Loading | judul YOUR ICONIC LOOK IS ON ITS WAY… · "Uncovering a different side of you…" tetap · progres: Preparing your photo… → Creating your new look… → Adding the finishing touches… → Almost ready… |
| Result | judul YOUR ICONIC LOOK IS HERE · tanpa label BEFORE/AFTER · panel QR: DOWNLOAD YOUR ICONIC LOOK / "Scan the QR code with your phone and save your photo." |
- Feedback make-up "jangan terlalu bold/menor" dijawab dengan aset cherry blossom (23 Nov 2026); sejak 1 Des 2026
  diganti look dari klien (set terbaru: 4 look pastel pearl, 8 Des).

## Make-up & tracking mata
- **4 look pastel pearl, dipilih acak per pengunjung, tanpa pilihan** (set ke-4, 8 Des 2026; tidak pernah sama dengan
  pengunjung sebelumnya, `pickLook`). Semua aset dua mata, 1114×622, transparan, lubang mata tertutup (kelopak atas +
  bawah, jadi tanpa `open`):
  1. `eye-look-pearl-silver.webp` glitter champagne-silver + mutiara + rhinestone + garis putih
  2. `eye-look-lilac-pearl.webp` glitter lilac-pink + mutiara + kilau + garis lilac
  3. `eye-look-ice-blue.webp` glitter biru es + mutiara + rhinestone + garis biru
  4. `eye-look-rose-pearl.webp` glitter rose + mutiara + rhinestone + swirl pink
  Titik sudut diukur dari alpha aset; rose pearl ujung luarnya dipasang manual (lubang bocor ke sela garis tipis),
  pearl silver mata kanan dicerminkan dari kiri. Pearl silver dan rose pearl punya blend sendiri (lihat Blend ke kulit).
  Set ke-3 (kelopak atas: purple tech, teal swirl, chain stars, purple wings) dan semua look lama ada di
  `backup/eye-looks-lama/`, jangan dipakai lagi. Flag `open: true` masih didukung kode untuk aset tanpa kelopak bawah.
- **Pas dengan mata, tidak mencong**: tiap mata di aset punya titik sudut lubang mata sendiri (`left`/`right` di
  `EYE_LOOKS`: `outer`, `inner`), ditempel tepat di dua sudut mata hasil deteksi (landmark 33/133 dan 362/263) per
  mata, jadi ukuran dan kemiringan ikut masing-masing mata.
- **Fit ke bentuk mata tiap orang** (30 Nov 2026, semua look): tepi lubang mata aset (dibaca dari alpha aset,
  `holeEdge`) ditekuk ke kelopak atas & bawah asli pengunjung (8 titik MediaPipe per kelopak + 2 sudut, `holeFit`),
  di 11 titik sepanjang mata. Tarikan memudar halus menjauhi mata (`EYE_FIT.sigma` 0,3 lebar mata), jadi bulu mata,
  liner, dan shadow ikut kelopak; ornamen tetap di tempat. Lubang sedikit di luar garis kelopak (`pad` 0,012) supaya
  aset tidak menutup bola mata. Semua digambar sebagai mesh 44×32 per mata. Sudah dites: wajah tegak, miring 14°,
  kecil di pinggir frame. Tanpa tracking / file:// → hanya fit 2 sudut seperti dulu.
- **Ornamen menyatu dengan wajah, tidak melayang** (23 Nov 2026, berlaku untuk semua 4 look 30 Nov): bagian aset di
  luar sudut luar mata (bunga/permata/bintang/kupu-kupu) ditekuk
  ke wajah per baris: dipadatkan ke arah dalam supaya berakhir tepat di dalam tepi wajah pada ketinggian itu, jadi
  mengikuti lekukan pelipis/tulang pipi (face oval MediaPipe; tanpa tracking pakai elips `OFACE`). Dekat mata tidak
  diubah. Pemadatan dibatasi (`FACE_FIT.minSqueeze` 0,62) supaya kelopak bunga tidak gepeng; sisa yang lewat tepi
  wajah memudar halus (`feather`). Pengaturan di `FACE_FIT`.
- **Blend ke kulit = disamakan dengan referensi klien** (8 Des 2026 (7), gambar 4 panel Rosy Spark / Blue Glimmer /
  Lilac Beam / Crystal Haze; model dummy tetap): `MAKEUP = { opacity: .75, multiply: .45, sparkle: .35, soften: .03 }`.
  Warna tipis menyatu ke kulit, lalu satu pass `screen` (`sparkle`) supaya mutiara/glitter tetap terang. Per look:
  rose pearl (= Rosy Spark) `opacity .9, sparkle .2` (wash pink lebih jelas); pearl silver (= Crystal Haze)
  `opacity .75 (8 Des (13); awalnya .6), multiply .15, sparkle .15` (dasar champagne di aset lebih tebal dari referensi, jadi ditipiskan; sama
  persis butuh aset baru). Ice blue (= Blue Glimmer) `opacity .55, multiply .6, sparkle .2` (8 Des 2026 (10), lebih tipis); lilac pearl = Lilac Beam pakai nilai umum.
  Riwayat: 0,9 / 0,35 (8 Des); 0,85 / 0,4 kurang terlihat; 1 / 0,3 untuk look kelopak atas yang bold; 0,65 / 0,65
  terlalu tipis; 0,9 / 0,4 terlalu mencolok untuk look biru; 0,74 / 0,55 terlalu samar untuk look pink.
- Kalau ada aset baru: transparan, lubang mata kosong (alpha 0). Tambahkan ke `EYE_LOOKS` dengan, per mata, titik
  sudut lubang mata (px file), titik ornamen terjauh (`far`) dan rentang x mata itu (`part`). Bentuk lubang dibaca
  otomatis.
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
- **30 Nov 2026**: lenticular dibatalkan: result = kartu hasil statis (tanpa before/after, tanpa tilt, tanpa tekstur
  lensa). 3 look baru (gems, stars, butterfly) + cherry = 4 look acak tanpa pilihan. Opacity make-up turun, multiply
  naik.
- **30 Nov 2026 (2)**: efek kurang terlihat → blend semua look jadi opacity 0,9, multiply 0,4.
- **30 Nov 2026 (3)**: make-up tidak pas di area mata → lubang mata aset ditekuk ke kelopak asli tiap orang (`holeFit`),
  semua look. Versi sebelumnya: `backup/index-sebelum-fit-kontur-mata-2026-11-30.html`.
- **1 Des 2026**: 4 look pink diganti 4 look biru (blue gems, wings, neon swirl, galaxy); aturan fit mata, ornamen
  ikut tepi wajah, blend kulit tetap. Versi sebelumnya: `backup/index-sebelum-4-look-biru-2026-12-01.html`.
- **1 Des 2026 (2)**: look biru terlalu mencolok → opacity 0,65, multiply 0,65, tepi aset dilembutkan (`soften`).
- **1 Des 2026 (3)**: set look diganti lagi: blue gems → blue swirl, galaxy → wings stars; wings + neon swirl tetap.
  Aturan fit/blend sama. Versi sebelumnya: `backup/index-sebelum-ganti-look-blue-swirl-wings-stars-2026-12-01.html`.
- **1 Des 2026 (4)**: set ke-3 dari klien: 4 look kelopak atas (purple tech, teal swirl, chain stars, purple wings),
  tanpa garis kelopak bawah → flag `open` di `EYE_LOOKS` (fit hanya kelopak atas). Fit/ornamen/blend tetap, kecuali
  chain stars (blend khusus). Versi sebelumnya: `backup/index-sebelum-4-look-kelopak-atas-2026-12-01.html`.
- **1 Des 2026 (5)**: make-up terlalu tipis → opacity 100% (`MAKEUP = { opacity: 1, multiply: .3, soften: .025 }`):
  warna jelas, 30% multiply supaya tekstur kulit tetap tembus. Versi sebelumnya:
  `backup/index-sebelum-opacity-100-2026-12-01.html`.
- **1 Des 2026 (6)**: copy consent diganti sesuai klien (kalimat usia 25+ dihapus, sisa pesan foto pribadi + hashtag).
  Versi sebelumnya: `backup/index-sebelum-copy-consent-2026-12-01.html`.
- **8 Des 2026**: logo Curious Beats × DWP diganti versi baru dari klien (2000×328, nama file tetap
  `logo-lockup-white.png`, dipakai di semua layar). Logo lama: `backup/logo-lockup-white-lama-2026-12-08.png`.
- **8 Des 2026 (2)**: 3 opsi frame result (teal aura, cyan flow, magenta wave) dari slicing klien + teks CURIOSITY
  LOOKS GOOD ON YOU. Versi sebelumnya: `backup/index-sebelum-frame-result-2026-12-08.html`.
- **8 Des 2026 (3)**: tambah 2 opsi frame dominan turquoise (4 Turquoise aura, 5 Turquoise flow).
- **8 Des 2026 (4)**: klien pilih frame **Teal aura**; opsi lain + switcher dihapus, frame menggantikan edge bar di gambar.
- **8 Des 2026 (5)**: set ke-4 dari klien: 4 look pastel pearl (pearl silver, lilac pearl, ice blue, rose pearl),
  lubang mata tertutup; blend jadi 0,85 / 0,4 / soften 0,035. Versi sebelumnya:
  `backup/index-sebelum-4-look-pearl-2026-12-08.html`.
- **8 Des 2026 (6)**: opacity look pearl dinaikkan → `MAKEUP = { opacity: .9, multiply: .35, soften: .03 }`.
- **8 Des 2026 (7)**: blend disamakan dengan gambar referensi klien (warna tipis + pass `screen` untuk mutiara); model dummy
  tidak diganti (tidak ada foto bersih model referensi). Versi sebelumnya: `backup/index-sebelum-blend-seperti-contoh-2026-12-08.html`.
- **8 Des 2026 (8)**: ~~tambah switcher A/B `?blend=exact` (Normal 100%, warna persis aset) untuk dibandingkan dengan blend sekarang;
  default tidak berubah.~~ **Ditolak klien (8 Des 2026)**: tetap A (blend menyatu ke kulit); opsi B (Normal 100%, warna persis
  aset) dihapus. Kode B: `backup/index-sebelum-ganti-model-dummy-2026-12-08.html`.
- **8 Des 2026 (9)**: model dummy diganti (foto baru klien, 1330×2000) → `dummy-face.png`; `DUMMY` diukur ulang dengan MediaPipe
  (`{ cx: 724, cy: 832, ry: 528, tilt: atan2(54, 275) }`). Foto lama: `backup/dummy-face-lama-2026-12-08.png`;
  index lama: `backup/index-sebelum-ganti-model-dummy-2026-12-08.html`.
- **8 Des 2026 (10)**: ice blue (= Blue Glimmer) dibuat lebih tipis mengikuti referensi klien: `opacity .55, multiply .6,
  sparkle .2` (kulit lebih tembus, tidak putih susu). Look lain tidak diubah. Versi sebelumnya:
  `backup/index-sebelum-blue-glimmer-tipis-2026-12-08.html`.
- **8 Des 2026 (11)**: tes kamera asli klien (kulit lebih gelap, lampu kamar redup & kuning) → painting terlalu terang/"ngejreng".
  Ditambah **blend adaptif** (`ADAPT`, `skinRGB`): pipi tepat di bawah mata diukur dari foto sebelum make-up, dibanding
  kulit dummy (`ADAPT.ref` [0.94, 0.75, 0.7]). Lebih gelap/hangat dari ref → warna aset di-relight ke arah warna kulit
  (`relight` .7, paling rendah `floor` .5 per channel), opacity turun s/d `fade` .3, porsi multiply naik s/d +.3, kilau
  × t² (t = terang kulit / terang ref). Seterang ref atau lebih → tampil seperti sebelumnya (dummy tidak berubah).
  Dicoba juga versi lebih kuat (.9/.45/.4): warna jadi keruh, biru/silver kehilangan warnanya → ditolak.
  Preview: `../preview-blend-adaptif.jpg`. Versi sebelumnya: `backup/index-sebelum-blend-adaptif-2026-12-08.html`.
- **8 Des 2026 (12)**: manik-manik (mutiara/rhinestone) ditebalkan di semua look. `beadsOf(L)` mencari manik di aset sekali
  (piksel terang, hampir tak berwarna, solid, lalu hanya blob kecil yang bulat/padat: garis, wisps, dan pita glitter
  tidak ikut) → digambar ulang di atas make-up (warp sama, relight `ADAPT` sama), `BEADS.opacity` (sekarang .5, lihat (14)) + bayangan halus
  (`shadow`) supaya terlihat timbul. Batas: mutiara yang menempel di pita glitter Crystal Haze sebagian tidak
  terdeteksi. Preview: lihat (14). Versi sebelumnya: `backup/index-sebelum-manik-tebal-2026-12-08.html`.
- **8 Des 2026 (13)**: Crystal Haze (pearl silver): warna lebih tebal (`opacity` .6 → .75) dan deteksi manik per look
  (`beadOpts: { light: .7, sat: .05 }`, lebih ketat soal warna) supaya mutiara di pita glitter ikut ditebalkan.
  Preview: `../preview-crystal-haze.jpg`. Versi sebelumnya: `backup/index-sebelum-crystal-haze-manik-2026-12-08.html`.
- **8 Des 2026 (14)**: garis di ujung (wisps) ikut ditebalkan di semua look: `wispsOf(L)` = piksel terang di luar sudut luar
  mata, dikurangi yang lebih lebar dari 2×`WISPS.width` (opening: dasar warna & blob besar hilang), memudar dari sudut
  (`ramp` 50 px) → digambar di atas, ditebalkan `grow` + bayangan halus. **Bug diperbaiki**: `drawTri` membaca
  `img.naturalWidth`, yang tidak ada di canvas → lapisan manik (12)/(13) sebenarnya belum pernah tergambar. Setelah
  diperbaiki, `opacity` 1 terlalu kuat (seperti stiker) → dipilih "Sedang": `BEADS.opacity` .5 (`shadow` .2),
  `WISPS.opacity` .5 (`grow` .005, `shadow` .15). Preview: `../preview-manik-garis-tebal.jpg`.
  Versi sebelumnya: `backup/index-sebelum-garis-tebal-2026-12-08.html`.
- **10 Des 2026**: stage 800×1280 di-scale ke layar yang terbuka (`fit`, visual viewport + safe area). Seluruh UI
  tetap kelihatan, tidak di-crop, tidak scroll. `zoom` tidak dipakai lagi (tidak andal di Safari).
- **10 Des 2026 (2)**: KV digambar penuh layar (cover) supaya tidak ada pita hitam kiri-kanan. UI tetap di-scale
  supaya tombol tidak terpotong. Edge bar melebar mengikuti lebar layar.
- **10 Des 2026 (3)**: selama kamera belum siap, kartu kamera kosong + teks "Preparing the camera…". Foto dummy tidak
  dipakai di jeda itu. Dummy tetap hanya kalau kamera gagal / tidak ada. Copy-nya "Preparing the camera…"
  (bukan "Prepare Camera…": itu bentuk perintah; status menunggu disamakan dengan "Preparing your photo…").
- **10 Des 2026 (4)**: QR result = `https://services.grvty.id/IGU-` + 10 karakter unik, tampil langsung. Upload
  before/after ke GRVTY `/v1/submissions` di belakang. Offline: seluruh panel unduhan disembunyikan. Link dummy `downloadBase` dihapus.
- **10 Des 2026 (5)**: offline, Finish naik ke 20 px di bawah foto (y 942–1006, hitung mundur y 1024). Jaraknya sama
  dengan jarak foto ke panel QR. Posisi online tidak berubah (FINISH y 1154).
- **10 Des 2026 (6)**: pojok kiri bawah semua layar: dot koneksi (hijau online, merah offline) + versi. Naikkan
  `VERSION` setiap perubahan. Bukan tombol. **v0.2**: nempel ke pojok layar (bukan pojok stage yang ketengah).
- **10 Des 2026 (7)**: PWA Add to Home Screen. `manifest.webmanifest` `display: fullscreen` (portrait), ikon ring di
  `icons/`, `sw.js` network-first. Tidak ada tombol Fullscreen. Versi **v0.3**.
- **10 Des 2026 (8)**: aset yang tadinya dari internet dipindah ke `vendor/` (qrcodejs, MediaPipe 0.10.14 + wasm,
  `face_landmarker.task`). Offline tidak ada request ke CDN. Yang masih online hanya upload foto ke GRVTY. Versi **v0.4**.
- **10 Des 2026 (9)**: titik scan naik ke dahi setelah MediaPipe lokal. Penyebabnya delegate GPU (titik tidak menempel
  ke mata) dan batas tunggu 4 dtk yang kalah dari proses wasm pertama, jadi jatuh ke posisi tetap. Sekarang CPU saja,
  model dibaca sebagai buffer, tunggu sampai 15 dtk. Versi **v0.5**.
- **10 Des 2026 (10)**: garis cahaya ungu di atas foto (bukan aset, tiga elips `#8A5CFF` + putih). Di iPad tetap
  keras karena Safari tidak menjalankan `filter: blur`. Sekarang dilembutkan dengan perkecil-perbesar. Versi **v0.6**.
- **10 Des 2026 (11)**: kotak QR di result bisa diketuk, popup QR lebih besar (488 px) di tengah. Ketuk di luar untuk
  menutup. Offline panel tetap hilang, jadi popup tidak ada. Versi **v0.7**.
- **10 Des 2026 (12)**: latar gelap popup QR menutup seluruh layar (kiri-kanan KV ikut tertutup). Kartu QR tetap
  di-scale bersama stage. Versi **v0.8**.

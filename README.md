# Iconic Make Over · IQOS × DWP 2026

Kiosk booth IQOS di DWP 2026 (Curious Beats × DWP 2026 Jakarta, 11–13 Dec 2026, JIEXPO Kemayoran).
Pengunjung difoto, AI (masih simulasi) memberi make-up mata, hasilnya **gambar hasil make-up**
(satu dari 4 look biru, acak) yang bisa diunduh lewat QR. Lenticular dibatalkan 30 Nov 2026.

- **Device**: tablet portrait, layar sentuh, basis desain **800×1280**. Stage diskalakan supaya seluruh UI muat di layar yang terbuka (HP, tablet, jendela lain, PWA fullscreen), tanpa crop dan tanpa scroll.
- **Skin**: KV DWP (biru gelap + cyan)
- Satu file app: `index.html` (HTML + CSS + JS vanilla, tanpa build)

## Cara jalan

Butuh Node.js (versi apa saja yang masih didukung).

```
node server.js 5176
```

Buka http://localhost:5176 (jangan klik dua kali `index.html`; buka lewat alamat localhost ini). Untuk melihat ukuran tablet di laptop, pakai DevTools → device toolbar → 800×1280.

Di booth: Chrome kiosk mode (`chrome --kiosk <url>`). Tidak ada tombol Fullscreen di dalam app.

**Add to Home Screen**: buka http://localhost:5176 di tablet, lalu Add to Home Screen. Ikon di home screen membuka app
fullscreen (portrait, tanpa bar browser). Itu yang dipakai; jangan tambah tombol fullscreen di UI.

**Kamera di tablet**: browser hanya mengizinkan kamera di `https://` atau `localhost`. Kalau tablet membuka app dari
laptop lewat WiFi (`http://192.168.x.x:5176`), kamera akan diblokir. Solusi: jalankan app di tablet itu sendiri,
pakai HTTPS (sertifikat lokal / tunnel), atau di Chrome Android aktifkan
`chrome://flags/#unsafely-treat-insecure-origin-as-secure` untuk alamat laptop. Tanpa kamera app memakai foto dummy.

**Butuh internet hanya untuk upload foto** ke API GRVTY. Gambar, font, ikon, library QR, MediaPipe, dan model wajah ada di folder ini (`vendor/`) dan ikut cache PWA, jadi tidak ada request ke CDN. Kalau perangkat offline, panel unduhan disembunyikan; make-up tetap jalan dari file lokal.

## Alur

1. **Home**: ring KV berdenyut ikut beat, judul "ICONIC / GLOW UP", "Strike a pose. Unlock a new look.", TAP TO START
2. **Consent**: copy EN + ID, AGREE & CONTINUE
3. **Kamera**: wajah penuh di kartu rasio 4R (2:3), TAKE PHOTO → judul jadi HOLD YOUR POSE! + hitung mundur 3-2-1 → foto
4. **Loading (±6 dtk)**: foto dipindai garis sapu, titik landmark mengikuti mata yang terdeteksi, progress bar
5. **Result**: "YOUR ICONIC LOOK IS HERE", kartu foto hasil (sudah pakai make-up, statis, look acak dari 4), panel QR "Download your iconic look" (kotak QR diketuk → popup QR besar), FINISH, hitung mundur 60 dtk kembali ke Home

Lockup Curious Beats × DWP tampil di semua layar. Pojok kiri bawah layar: dot hijau (online) atau merah (offline), plus versi (`VERSION`, sekarang v0.7; naikkan setiap ada perubahan). Tidak ada poin, kuis, input nama.
Consent/kamera tanpa sentuhan 60 dtk → kembali ke Home.

## Output

Satu gambar 1200×1800 (4R, 4×6 inci, 300 dpi): foto + make-up mata + frame Teal aura dengan teks "CURIOSITY LOOKS GOOD ON YOU" (tanpa logo/lockup).
Gambar ini yang tampil di result dan yang di-upload sebagai `after`. `before` adalah foto yang sama tanpa make-up dan tanpa frame.
QR berisi `https://services.grvty.id/IGU-` + 10 karakter alfanumerik (unik tiap pengunjung) dan langsung tampil, tanpa menunggu upload selesai.
Upload berjalan di belakang: `POST https://services.grvty.id/v1/submissions` dengan `externalUserId`, `qrId`, `after`, `before`.
Kalau perangkat offline, QR tidak ditampilkan.

## Konfigurasi (`CONFIG` di `index.html`)

| Key | Default | Fungsi |
|---|---|---|
| `countdown` | 3 | hitung mundur sebelum foto |
| `loadingSeconds` | 6 | lama layar loading |
| `idleResetSeconds` | 60 | consent/kamera diam → Home |
| `finalResetSeconds` | 60 | layar hasil → Home |
| `uploadEndpoint` | API GRVTY | POST multipart: `externalUserId`, `qrId`, `after`, `before` |
| `qrBase` | `https://services.grvty.id/` | isi QR = `qrBase` + `qrId` (`IGU-` + 10 karakter), langsung, tidak menunggu respons |
| `appKey` / `appSecret` | header `x-app-key` / `x-app-secret` | kredensial upload |

Konstanta lain: `FACE_TRACK` (MediaPipe + `timeoutMs` 4000), `EYE_LOOKS` (aset make-up + titik sudut mata), `EYE_FIT` (lubang mata aset ditekuk ke kelopak asli), `MAKEUP` (opacity 0,75, multiply 0,45, `sparkle` 0,35 untuk kilau mutiara, tepi lembut `soften` 0,03; per look bisa beda), `FACE_FIT` (bunga mengikuti tepi wajah), `ADAPT` (blend menyesuaikan warna kulit & cahaya: kulit/lampu lebih gelap → painting lebih redup dan menyatu), `BEADS` (manik-manik digambar ulang lebih tebal di atas painting, dengan bayangan halus), `WISPS` (garis di ujung mata juga ditebalkan).

## Yang masih simulasi

- **Make-up AI**: masih aset gambar (4 look pastel pearl acak: pearl silver, lilac pearl, ice blue, rose pearl) di kedua mata, ditempel
  ke sudut mata, di-blend ke kulit, bunganya ditekuk mengikuti tepi wajah
  (diskalakan ke jarak mata, diputar ikut kemiringan kepala). Untuk produksi diganti model AI sungguhan.
- **Backend QR**: `POST https://services.grvty.id/v1/submissions`. QR tidak menunggu respons. Offline: panel unduhan disembunyikan.
- **Foto dummy** (`dummy-face.png`, model baru 8 Des 2026, 1330×2000) dipakai kalau kamera tidak ada. Ganti foto = ukur ulang `DUMMY` (tengah garis mata, jarak mata ke bibir, kemiringan).

## Shortcut review

`?demo=consent | camera | count | loading | final` (tambah `&look=1..4`: 1 pearl silver, 2 lilac pearl, 3 ice blue, 4 rose pearl).
Contoh: http://localhost:5176/?demo=final

## File

| File | Dipakai untuk |
|---|---|
| `index.html` | seluruh app |
| `manifest.webmanifest` | PWA: nama, ikon, fullscreen, portrait |
| `sw.js` | service worker (network-first, cache hanya cadangan offline) |
| `icons/` | ikon Home Screen 192 dan 512 |
| `server.js` | server statis lokal |
| `background-web.png` | KV DWP portrait (background semua layar) |
| `ring.webp` | ring segitiga KV di Home |
| `frame/` | slicing frame result Teal aura dari klien (gelombang teal + gradasi lavender); `frame/ref/` referensi jadi |
| `logo-lockup-white.png` | lockup Curious Beats × DWP (hanya di layar, tidak di gambar hasil) |
| `edge-bar.png` | bar gradasi cyan atas-bawah (layar + gambar hasil) |
| `card-bg.webp` | background panel QR |
| `eye-look-pearl-silver.webp`, `eye-look-lilac-pearl.webp`, `eye-look-ice-blue.webp`, `eye-look-rose-pearl.webp` | 4 aset make-up dua mata (transparan, lubang mata kosong), dipilih acak |
| `dummy-face.png` | foto dummy tanpa kamera |
| `fonts/` | font IQOS (Light, Regular, Bold) |
| `vendor/` | QR (`qrcode.min.js`), MediaPipe 0.10.14 (bundle + wasm), model `face_landmarker.task`. Semua lokal, tidak di-load dari internet |
| `CLAUDE.md` | konteks + aturan untuk Claude (lihat file itu) |

# Iconic Make Over · IQOS × DWP 2026

Kiosk booth IQOS di DWP 2026 (Curious Beats × DWP 2026 Jakarta, 11–13 Dec 2026, JIEXPO Kemayoran).
Pengunjung difoto, AI (masih simulasi) memberi make-up mata, hasilnya jadi **print lenticular** (before/after) dan
**gambar hasil make-up** yang bisa diunduh lewat QR.

- **Device**: tablet portrait, layar sentuh, basis desain **800×1280** (jendela lain di-fit otomatis)
- **Skin**: KV DWP (biru gelap + cyan)
- Satu file app: `index.html` (HTML + CSS + JS vanilla, tanpa build)

## Cara jalan

Butuh Node.js (versi apa saja yang masih didukung).

```
node server.js 5176
```

Buka http://localhost:5176 (jangan klik dua kali `index.html`; buka lewat alamat localhost ini). Untuk melihat ukuran tablet di laptop, pakai DevTools → device toolbar → 800×1280.

Di booth: Chrome kiosk mode (`chrome --kiosk <url>`), atau lewat ikon home screen (PWA, lihat di bawah). Tidak ada tombol Fullscreen di dalam app (memang sengaja).

**Add to Home Screen**: app ini PWA (`manifest.webmanifest`, `display: fullscreen`, portrait). Di tablet, buka lewat **https** atau `localhost`, lalu Add to Home Screen (Safari) atau Install (Chrome). Ikonnya membuka app layar penuh, tanpa bar browser. Butuh server yang menyajikan `manifest.webmanifest` sebagai `application/manifest+json` (`server.js` sudah begitu). Service worker menyimpan shell app; upload QR dan MediaPipe tetap lewat internet.

**Kamera di tablet**: browser hanya mengizinkan kamera di `https://` atau `localhost`. Kalau tablet membuka app dari
laptop lewat WiFi (`http://192.168.x.x:5176`), kamera akan diblokir. Solusi: jalankan app di tablet itu sendiri,
pakai HTTPS (sertifikat lokal / tunnel), atau di Chrome Android aktifkan
`chrome://flags/#unsafely-treat-insecure-origin-as-secure` untuk alamat laptop. Tanpa kamera app memakai foto dummy.

**Butuh internet**: upload foto ke API QR, library QR (cdnjs), dan pendeteksi wajah MediaPipe (jsdelivr + model ±3,7 MB dari
storage.googleapis.com). Kalau offline, QR tidak muncul dan make-up jatuh ke posisi tengah tetap.

## Alur

1. **Home**: ring KV berdenyut ikut beat, judul "ICONIC / GLOW UP", "Strike a pose. Unlock a new look.", TAP TO START
2. **Consent**: copy EN + ID, AGREE & CONTINUE
3. **Kamera**: wajah penuh di kartu rasio 4R (2:3), TAKE PHOTO → judul jadi HOLD YOUR POSE! + hitung mundur 3-2-1 → foto
4. **Loading (±6 dtk)**: foto dipindai garis sapu, titik landmark mengikuti mata yang terdeteksi, progress bar
5. **Result**: "YOUR ICONIC LOOK IS HERE", kartu berayun miring 3D seperti print lenticular (miring satu sisi BEFORE,
   sisi lain AFTER), panel QR "Download your iconic look", FINISH, hitung mundur 60 dtk kembali ke Home

Lockup Curious Beats × DWP tampil di semua layar. Tidak ada poin, kuis, input nama.
Consent/kamera tanpa sentuhan 60 dtk → kembali ke Home.

## Output

| Layer | Isi | Ukuran |
|---|---|---|
| BEFORE | foto apa adanya + tekstur garis lensa tipis + edge bar cyan (tanpa logo/lockup) | 1200×1800 (4R, 4×6 inci, 300 dpi) |
| AFTER | foto yang sama + make-up mata + tekstur & dressing yang sama | 1200×1800 |

AFTER juga gambar yang diunduh lewat QR. Saat layar result terbuka, file AFTER di-upload (latar belakang) ke API
yang sama dengan Taste Experience, **sementara**: `POST https://photo-ai-iims.zirolu.id/v1/taufest`, header
`Authorization: client_id:secret`, form `name` = `Iconic Glow Up`, `phone` = `1`, `file` = JPEG. QR berisi URL
publik dari field `file` di JSON. BEFORE tidak di-upload (API ini hanya menerima satu file); layer itu tetap
di perangkat untuk vendor print. Interlace untuk lensa lenticular dikerjakan vendor print
(spesifikasi lensa belum ada).

## Konfigurasi (`CONFIG` di `index.html`)

| Key | Default | Fungsi |
|---|---|---|
| `countdown` | 3 | hitung mundur sebelum foto |
| `loadingSeconds` | 6 | lama layar loading |
| `idleResetSeconds` | 60 | consent/kamera diam → Home |
| `finalResetSeconds` | 60 | layar hasil → Home |
| `uploadEndpoint` | API Taste Experience | POST multipart: `name`, `phone`, `file` (AFTER JPEG) → JSON `{ file }` |
| `uploadAuth` | kredensial yang sama | isi header `Authorization` (`client_id:secret`, tanpa prefix Basic) |

Konstanta lain: `FACE_TRACK` (MediaPipe + `timeoutMs` 4000), `TILT` (animasi kartu miring: ±24°, 4 dtk), `LENS_TEX` (tekstur garis lensa),
`EYE_LOOKS` (aset make-up + titik sudut mata), `MAKEUP` (opacity 0,82, multiply 0,45), `EYE_FIT`, `FACE_FIT` (bunga mengikuti tepi wajah).

## Yang masih simulasi

- **Make-up AI**: masih aset gambar (`eye-look-cherry.webp`, pink cherry blossom) di kedua mata, ditempel
  ke sudut mata, di-blend ke kulit, bunganya ditekuk mengikuti tepi wajah
  (diskalakan ke jarak mata, diputar ikut kemiringan kepala). Untuk produksi diganti model AI sungguhan.
- **Backend QR**: sementara API yang sama dengan Taste Experience (`/v1/taufest`). Ganti `uploadEndpoint` / `uploadAuth` kalau endpoint DWP sudah ada.
- **Foto dummy** (`dummy-face.png`) dipakai kalau kamera tidak ada.

## Shortcut review

`?demo=consent | camera | count | loading | final` (tambah `&look=N` kalau nanti ada lebih dari satu aset).
Contoh: http://localhost:5176/?demo=final

## File

| File | Dipakai untuk |
|---|---|
| `index.html` | seluruh app |
| `manifest.webmanifest` | PWA: nama, ikon, fullscreen portrait |
| `sw.js` | service worker (syarat install + cache shell) |
| `icons/` | ikon home screen 192 dan 512 |
| `server.js` | server statis lokal |
| `background-web.png` | KV DWP portrait (background semua layar) |
| `ring.webp` | ring segitiga KV di Home |
| `logo-lockup-white.png` | lockup Curious Beats × DWP (hanya di layar, tidak di gambar hasil) |
| `edge-bar.png` | bar gradasi cyan atas-bawah (layar + gambar hasil) |
| `card-bg.webp` | background panel QR |
| `eye-look-cherry.webp` | aset make-up dua mata (transparan, lubang mata kosong) |
| `eye-look-cherry-source.png` | sumber aset dari klien (dua mata) |
| `dummy-face.png` | foto dummy tanpa kamera |
| `fonts/` | font IQOS (Light, Regular, Bold) |
| `CLAUDE.md` | konteks + aturan untuk Claude (lihat file itu) |

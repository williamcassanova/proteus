# Proteus — panduan manusia dan AI

## Menjalankan di HP
Di Termux, masuk ke folder repository:
```sh
cd ~/STICKWORLD_ENGINE
python -m http.server 8790 --bind 127.0.0.1
```
Buka http://127.0.0.1:8790 di browser HP. Gunakan landscape.
Buka proyek JSON melalui Open, simpan melalui Simpan JSON.
Orbit view: drag untuk orbit, shift/right drag untuk pan, scroll untuk zoom.
Pilih objek di outliner atau viewport. Focus memusatkan kamera editor.
Pilih Move/Rotate/Scale dan sumbu X/Y/Z untuk transform.
Inspector: posisi, rotasi (radian), skala, parent, visibility, warna.
Timeline: pilih waktu, edit transform, tekan Keyframe. Graph mengedit waktu/nilai XYZ.

## IK
Tambah rigCharacter (karakter 3D baru, bukan sprite karakter lama).
Pilih karakter, aktifkan IK handL/handR/footL/footR.
Isi target XYZ dalam koordinat lokal karakter. Target di luar jangkauan dibatasi.
JSON:
```json
{"id":"actor","type":"rigCharacter","position":[0,0,0],"ik":{"handR":{"enabled":true,"target":[0.5,1.4,0.4],"pole":[1,1,1]}}}
```
Pose memakai rotasi joint dalam radian. IK menimpa rotasi limb terkait.

## Texture
Pilih primitive, unggah PNG/JPEG/WebP maksimal 4 MB.
Atur repeat U/V, roughness, metalness. Remove texture menghapus peta warna.
Texture disimpan sebagai data URI di JSON agar portable.

## Export dari browser HP
Klik Ekspor Video, tunggu progress 100%, jangan pindah tab.
Browser memakai MediaRecorder dan canvas captureStream. MP4 jika codec tersedia,
jika tidak WebM. Perekaman real-time, bukan frame-perfect; performa HP berpengaruh.
Audio narator bawaan IQ dapat ikut direkam bila browser mengizinkan.
PNG melalui Ekspor PNG. Subtitle HTML belum dibakar ke video.

## Export lokal Termux
Butuh Python, Node.js dengan WebSocket bawaan, Chromium dan FFmpeg.
```sh
python tools/render.py projects/basic.json renders/basic.mp4 --fps 24
python tools/render.py projects/iq.json renders/iq.mp4 --fps 24 --audio audio/iq-hanif.mp3
```
Uji singkat: tambahkan --limit 1 --fps 2. Export lokal masih eksperimental.

## AI
Baca AGENTS.md dan skills/ terlebih dahulu.
```sh
python tools/studio.py basic.json inspect
python tools/studio.py basic.json validate
python tools/studio.py basic.json apply --ops operations.json
python -m unittest discover -s tests -v
```
Contoh operations.json:
```json
[{"op":"add","object":{"id":"actor","type":"rigCharacter","motion":"walk"}},{"op":"keyframe","id":"actor","property":"position","t":0,"v":[0,0,0]}]
```
Browser API: studio.getScene(), studio.loadScene(scene), studio.seek(seconds),
studio.select(id), studio.capture(). Selalu validasi dan cek frame sebelum menyatakan selesai.

## Panel AI di browser
Klik AI di header. Isi endpoint OpenAI-compatible (akhiri /v1), API key, lalu Tes koneksi & model.
Pilih model, tulis prompt, tekan Enter atau Generate scene. Shift+Enter membuat baris baru.
API key hanya berada di memori tab, tidak disimpan di JSON atau repository.
Provider harus mengizinkan CORS dari browser. Endpoint HTTP hanya diizinkan untuk localhost.
Panel memakai skill director bawaan; katalog Opuscar lengkap tersedia melalui CLI.

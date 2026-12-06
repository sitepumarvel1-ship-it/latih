# LatihUji — Latihan TOEFL, TOEIC, IELTS & Marlins

Aplikasi web (PWA) untuk latihan **TOEFL ITP**, **TOEFL iBT format 2026**, **TOEIC Listening & Reading**, **IELTS Academic**, dan **Marlins English Test for Seafarers** dengan simulasi yang meniru ujian aslinya. Tanpa server, tanpa akun, tanpa build step — cukup HTML, CSS, dan JavaScript biasa sehingga bisa langsung dipasang di **GitHub Pages** dan dipakai offline.

> TOEFL® dan TOEIC® adalah merek dagang ETS; IELTS™ milik British Council, IDP, dan Cambridge University Press & Assessment; Marlins™ milik Marlins Ltd. Proyek ini independen dan tidak berafiliasi dengan pihak mana pun. Semua soal ditulis orisinal; skor adalah estimasi.

## Fitur

| Fitur | Keterangan |
|---|---|
| Simulasi penuh | Semua bagian berurutan, timer per bagian, layar jeda antarbagian, auto-submit saat waktu habis |
| Aturan listening asli | Audio hanya diputar sekali, tidak bisa kembali ke soal listening, pertanyaan ITP Part A–C & opsi TOEIC Part 1–2 hanya diperdengarkan; timer berhenti saat audio berjalan |
| Tes diagnostik | ±40% soal acak dari tiap bagian untuk memetakan kemampuan awal |
| Latihan per bagian & per part | Umpan balik langsung, pembahasan berbahasa Indonesia, transkrip audio, putar ulang |
| Format TOEFL ITP | Listening Part A/B/C, Structure, Written Expression (bagian bergaris bawah A–D), Reading |
| Format TOEFL iBT 2026 | Complete the Words, Read in Daily Life, Academic Passage, Listen and Choose a Response, Conversation, Announcement, Academic Talk, Build a Sentence, Write an Email, Academic Discussion, Listen and Repeat (pengenalan suara), Take an Interview (rekam jawaban) |
| Format IELTS Academic | Listening 4 part (isian formulir/catatan diketik, pilihan ganda), Reading 3 teks (True/False/Not Given, matching headings, sentence & summary completion), Writing Task 1 dengan grafik + Task 2 esai, Speaking Part 1–3 (cue card: persiapan 1 menit + bicara 2 menit); skor band 0–9 memakai tabel konversi raw→band |
| Format Marlins | Listening (audio boleh diputar 2×), Grammar, Vocabulary maritim & SMCP, Pronunciation (bedakan bunyi), Reading (lengkapi teks), Time & Numbers (ketik angka); skor persentase |
| Format TOEIC | Part 1 (ilustrasi foto), Part 2–4, Part 5, Part 6 (termasuk sisip kalimat), Part 7 (single & double passage) |
| Estimasi skor | ITP 310–677, TOEIC 10–990, iBT band 1–6, plus perkiraan level CEFR |
| Analisis kelemahan | Akurasi per keterampilan (subject-verb agreement, inferensi, idiom, dll.) |
| Koreksi setelah ujian | Tab **Koreksi** di halaman hasil: rapor pola kesalahan + strategi, kalimat Anda vs kalimat yang benar (Structure, Part 5, Written Expression lengkap dengan perbaikannya), kata yang salah di Complete the Words, susunan Build a Sentence, kata terlewat di Listen and Repeat |
| Koreksi tulisan otomatis | Writing diperiksa offline: tata bahasa umum (subject-verb agreement, a/an, bentuk kata kerja setelah modal, uncountable noun, kolokasi), ejaan, huruf kapital, tanda baca, gaya formal, kelengkapan poin tugas, estimasi skor 0–5, dan teks hasil koreksi |
| Kerjakan ulang yang salah | Satu tombol untuk mengulang hanya soal yang salah, lalu lihat berapa yang kini sudah benar |
| Buka koreksi kapan saja | 15 sesi terakhir tersimpan; buka lagi dari Riwayat/Statistik |
| Pemeriksa tulisan bebas | Di halaman Grammar: tempel tulisan bahasa Inggris apa pun untuk dikoreksi |
| Bank kesalahan | Soal salah diulang dengan jeda 1 → 3 → 7 hari sampai dikuasai |
| Tandai soal | Simpan soal penting dari halaman pembahasan |
| Kosakata | 80+ kata (akademik, bisnis, maritim) dengan kartu berulang (spaced repetition), kuis, dan pelafalan |
| Grammar | 12 topik Structure dengan pola, contoh, jebakan, dan latihan per topik |
| Statistik | Grafik perkembangan skor vs target, kalender aktivitas, riwayat sesi |
| Penilaian diri | Rubrik + contoh jawaban skor tinggi untuk Writing & Speaking |
| Offline & bisa dipasang | Service worker + manifest; "Tambahkan ke Layar Utama" di HP |
| Pintasan keyboard | `1–4`/`A–D` pilih jawaban, `←` `→` navigasi, `F` tandai, `P` putar audio |
| Lanjutkan sesi | Sesi yang belum selesai tersimpan dan bisa dilanjutkan |
| Cadangan data | Ekspor/impor JSON untuk pindah perangkat |

Referensi desain fitur: Magoosh, BestMyTest, TST Prep, aplikasi mock test TOEIC, IELTS Prep App (British Council), IELTS Liz/IELTS Simon (struktur esai & band descriptor), Cambridge practice tests, dan contoh soal Marlins Online — mode simulasi berwaktu, review setelah tes, analitik kelemahan, kalkulator band, cue card dengan timer, serta format resmi tiap penyelenggara.

## Pasang di GitHub Pages

### Dari komputer
```bash
git init
git add .
git commit -m "LatihUji v1"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/latihuji.git
git push -u origin main
```
Lalu di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Workflow `.github/workflows/deploy.yml` akan memvalidasi bank soal lalu menerbitkan situs. Alamatnya: `https://NAMA-ANDA.github.io/latihuji/`.

### Dari HP (tanpa git)
1. Ekstrak file zip.
2. Buat repository baru di github.com (misalnya `latihuji`, Public).
3. Pilih **Add file → Upload files**, unggah seluruh isi folder (termasuk folder `.github`; jika folder bertitik tidak bisa diunggah, lewati saja dan pakai cara alternatif di langkah 5).
4. **Settings → Pages → Source: GitHub Actions**.
5. Alternatif tanpa workflow: **Settings → Pages → Source: Deploy from a branch → `main` / root**.

Setelah situs terbuka sekali, aplikasi bisa dipasang ke layar utama dan dipakai offline.

### Jalankan lokal
Buka `index.html` langsung di browser, atau jalankan server kecil agar service worker aktif:
```bash
python3 -m http.server 8000
```

## Menambah soal

Semua soal ada di `js/data/`. Contoh satu soal Structure:
```js
{ id:'itp-s-16', items:[{
  q:'The ship ______ by the coast guard yesterday.',
  o:['was inspected','inspected','inspecting','has inspect'],
  a:0,                        // indeks jawaban benar (0 = A)
  x:'Kapal diperiksa → pasif lampau.',   // pembahasan
  t:'voice'                   // tag keterampilan (lihat TB.tags di vocab-grammar.js)
}] }
```
- **Isian (IELTS/Marlins)**: grup `kind:'gap'`, tiap item `ans:['jawaban','variasi lain']`.
- **Banyak soal satu layar**: beri `grouped: true` pada section (dipakai IELTS Listening/Reading).
- **Listening**: tambahkan `audio:[['W','teks wanita'],['M','teks pria'],['N','narator']]`. Audio dibacakan oleh suara bawaan perangkat (Web Speech API), jadi tidak perlu file MP3.
- **Written Expression**: tandai empat bagian dengan `[[kata|A]] … [[kata|D]]`.
- **Complete the Words**: tulis `{{awalan|sisa}}`, misalnya `{{bet|ween}}`.
- **Build a Sentence**: `ans:['potongan 1','potongan 2', …]` sesuai urutan benar.
- Urutan opsi diacak otomatis (deterministik) agar kunci jawaban tersebar rata; opsi angka/harga tidak diacak.

Periksa data sebelum push:
```bash
node tools/validate.js .
```
Setelah mengubah file, naikkan `VERSION` di `sw.js` agar pengguna mendapat versi baru.

## Struktur
```
index.html            kerangka aplikasi
css/app.css           tampilan (terang & gelap otomatis)
js/app.js             mesin: runner ujian, audio, skor, statistik, kosakata
js/scenes.js          ilustrasi foto TOEIC Part 1 (SVG)
js/correct.js         mesin koreksi: pemeriksa tulisan, koreksi kalimat, diff ucapan, strategi
js/data/*.js          bank soal (toefl-itp, toefl-ibt, toeic, ielts, marlins), kosakata, materi grammar
sw.js, manifest.webmanifest, icons/   PWA
tools/validate.js     validasi bank soal (dipakai juga oleh workflow)
```

## Catatan teknis
- Audio memakai suara text-to-speech perangkat. Hasil terbaik di Chrome/Edge (desktop & Android) atau Safari (iOS). Pilih suara & aksen di **Setelan**.
- Pengenalan suara (Listen and Repeat) tersedia di Chrome/Edge; di browser lain gunakan tombol nilai diri.
- Semua data tersimpan di `localStorage` perangkat. Gunakan **Setelan → Unduh cadangan** sebelum ganti HP.

## Lisensi
MIT — lihat `LICENSE`.

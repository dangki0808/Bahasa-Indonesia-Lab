# Bahasa Indonesia Lab SD–SMA

Aplikasi belajar Bahasa Indonesia dalam satu berkas `index.html`. Berjalan tanpa internet dan tanpa akun.

- 50 bab dalam 7 tahap, ditambah satu bab pengayaan tentang sejarah bahasa
- 265 pola soal, 153 keterampilan, tes tahap, CBT, rencana belajar, dan tugas kelas lewat kode
- 18 lab, 16 bacaan, 18 kerangka menulis dengan pemeriksa ejaan, Kata Cepat, Kaidah dan kamus kecil
- **Modul Ajar**: 32 pertemuan kelas 5 dan 6 dari RPP Nila Oktaria, S.Pd, Kuttab Raudhah Nabawiyah

## Mengubah isi

Sumbernya ada di `src/`. Setelah mengubah, jalankan `python3 src/build.py`.

| Berkas | Isi |
|---|---|
| `b1.js` sampai `b7.js` | 51 bab dan pola soalnya. Jangan mengubah urutan pola, karena progres dan kode tugas memakainya |
| `data.js` | Kata baku, sinonim, antonim, imbuhan, peribahasa, serapan |
| `baca.js`, `tulis.js`, `labs.js`, `kaidah.js` | Bacaan, kerangka menulis, lab, kaidah |
| `ajar.js`, `rpp.json` | Sisi siswa dan teks RPP |
| `alatkata.js` | Pemenggal suku kata, pembentuk imbuhan, pemeriksa ejaan |

## Tampilan

Mode terang (`src/terang.css`) adalah bawaan, mode gelap ada di tombol 🌙. Pemandangan balon digambar oleh `src/pemandangan.py`. Huruf Fredoka dan Nunito berlisensi SIL OFL, salinannya ada di `font/`.

## Menguji

Dari folder `src`: `node ../uji/soal.js`. Dari folder utama: `node uji/jelajah.js 1280`, `node uji/alur.js 390`, dan `node uji/kelas.js` (memerlukan playwright-core dan Chrome).

## Batasan

- Urutan bab belum dicocokkan butir demi butir dengan kurikulum resmi.
- Pemeriksa ejaan memakai daftar kata dan pola, tidak memahami makna.
- Inti materi dan lembar kerja di Modul Ajar diringkas dari RPP. Pertanyaan pemantik Genap 2 dibuat untuk aplikasi karena tidak tertulis di RPP, dan pemantik Genap 14 disesuaikan sedikit. Bagian tanda tangan dihilangkan.
- Progres hanya tersimpan di browser yang dipakai.

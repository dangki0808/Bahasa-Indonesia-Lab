/* ====== KAIDAH DAN ISTILAH: [nama, isi, keterangan, bab] ====== */
const KAIDAH=[];{const K=(b,s)=>s.trim().split('\n').forEach(x=>{const [n,i,k]=x.split('|').map(y=>y.trim());KAIDAH.push([n,i,k||'',b])});
K('huruf',`Vokal|a, i, u, e, o|Setiap suku kata punya tepat satu bunyi vokal atau diftong.
Diftong|ai, au, ei, oi|Contoh: pant<b>ai</b>, harim<b>au</b>, surv<b>ei</b>, amb<b>oi</b>.
Gabungan konsonan satu bunyi|kh, ng, ny, sy|Tidak boleh dipisah saat memenggal: bu-nga, me-nya-pu.`);
K('kapital',`Kapital di awal kalimat|<b>S</b>aya membaca buku.|Berlaku juga di awal petikan langsung.
Kapital untuk nama diri|Danau Toba, hari Senin, bangsa Indonesia|Nama jenis tetap kecil: pisang ambon, gula jawa.
Kapital untuk sapaan|"Kapan <b>I</b>bu berangkat?"|Kecil kalau diikuti kata ganti milik: ibu saya, ayahnya.
Kapital pada judul|Belajar <b>d</b>i Rumah <b>d</b>an Sekolah|Kata tugas seperti di, ke, dari, dan, yang tetap kecil kecuali di awal judul.`);
K('titik',`Titik|Akhir kalimat berita dan perintah halus|Tidak dipakai di akhir judul.
Koma pemerinci|buku, pensil, dan penghapus|Koma dipakai sebelum <i>dan</i> kalau unsurnya lebih dari dua.
Tanda tanya|Akhir kalimat tanya|Kalimat tanya tidak langsung memakai titik: Ia bertanya kapan saya pulang.
Tanda seru|Seruan atau perintah tegas|Cukup satu, jangan bertumpuk.`);
K('kata',`Kata benda (nomina)|buku, kejujuran, guru|Diingkari dengan <i>bukan</i>.
Kata kerja (verba)|membaca, tidur, dibeli|Diingkari dengan <i>tidak</i>, dan biasanya menjadi predikat.
Kata sifat (adjektiva)|indah, rajin, lebih tinggi|Bisa didahului <i>sangat</i> atau <i>lebih</i>.`);
K('makna',`Sinonim|pandai dan pintar|Maknanya mirip, tetapi nuansanya bisa berbeda.
Antonim|gelap dan terang|Maknanya berlawanan.`);
K('kalimat',`Subjek|Siapa atau apa yang dibicarakan|Uji dengan pertanyaan "siapa" atau "apa" di depan predikat.
Predikat|Yang dilakukan atau keadaan subjek|Tanpa predikat, belum ada kalimat.
Objek|Pelengkap kata kerja transitif|Bisa menjadi subjek kalau kalimatnya dipasifkan.
Keterangan|Waktu, tempat, cara, sebab, tujuan|Letaknya paling mudah dipindah.`);
K('tanya',`Kata tanya|apa, siapa, kapan, di mana, mengapa, bagaimana|Dikenal sebagai adiksimba.`);
K('jeniskal',`Kalimat perintah halus|Tolong, silakan, mohon, sebaiknya|Bentuk pasif juga menghaluskan: Pintunya ditutup, ya.
Kalimat ajakan|Ayo, mari, marilah|Penutur ikut melakukan.`);
K('awalan',`Peluluhan K-T-S-P|k, t, s, p luluh setelah me- dan pe-|mengirim, menulis, menyapu, memukul.
Awalan menge-|mengecat, mengelap, mengepel|Untuk kata dasar satu suku kata.
Awalan di- dan kata depan di|<b>di</b>baca, <b>di </b>rumah|Awalan diikuti kata kerja dan ditulis serangkai. Kata depan diikuti tempat dan ditulis terpisah.
Gugus konsonan tidak luluh|memproses, mentraktir, mengkritik|Hanya berlaku untuk k, t, s, p yang langsung diikuti konsonan.`);
K('setara',`Kalimat majemuk setara|klausa + dan, atau, tetapi, lalu + klausa|Kedua bagian bisa berdiri sendiri.
Koma sebelum tetapi|Ia lelah<b>,</b> tetapi tetap belajar.|Juga sebelum <i>sedangkan</i> dan <i>melainkan</i>.`);
K('langsung',`Kalimat langsung|Ani berkata, "Aku lapar."|Koma setelah pengantar, petik mengapit ucapan, titik di dalam petik.
Kalimat tidak langsung|Ani berkata bahwa ia lapar.|Tanpa petik. Aku menjadi ia, kamu menjadi saya atau orang yang diajak bicara.`);
K('idepokok',`Ide pokok|Gagasan utama satu paragraf|Biasanya ada di kalimat utama. Kalau tersirat, simpulkan dari semua kalimat.
Paragraf deduktif|Kalimat utama di awal|Umum ke khusus.
Paragraf induktif|Kalimat utama di akhir|Khusus ke umum. Sering didahului <i>jadi</i> atau <i>dengan demikian</i>.
Paragraf campuran|Kalimat utama di awal dan ditegaskan di akhir|Ide pokoknya tetap satu.`);
K('cerita',`Unsur intrinsik|tema, tokoh, watak, latar, alur, sudut pandang, amanat|Unsur yang ada di dalam cerita.
Struktur narasi|orientasi, komplikasi, resolusi|Boleh ditutup koda, yaitu pesan atau pelajaran.`);
K('deskripsi',`Struktur deskripsi|identifikasi, deskripsi bagian, kesan|Ajak pembaca melihat, mendengar, dan mencium.`);
K('prosedur',`Struktur prosedur|tujuan, alat dan bahan, langkah, penutup|Langkah memakai kalimat perintah dan urutan waktu.`);
K('suratform',`Bagian surat resmi|kop, nomor, lampiran, hal, alamat, salam, isi, penutup, tanda tangan|Bahasanya baku dan singkat.
Unsur pengumuman|judul, isi, waktu, tempat, penutup, identitas|Pembaca harus tahu apa, kapan, dan di mana dalam sekali baca.`);
K('visual',`Unsur poster|gambar, slogan, ajakan, penyelenggara|Pesannya harus terbaca dalam beberapa detik.
Unsur infografik|judul, angka, ikon, teks pendek, sumber|Tujuannya memberi tahu, bukan membujuk.`);
K('fakta',`Fakta|Bisa dibuktikan benar atau salahnya|Biasanya memuat angka, waktu, tempat, atau peristiwa.
Opini|Pendapat atau penilaian|Penanda: sebaiknya, menurut, sangat, mungkin, paling.`);
K('pantun',`Syarat pantun|4 baris, 8–12 suku kata, rima a-b-a-b|Baris 1–2 sampiran, baris 3–4 isi.`);
K('ungkapan',`Ungkapan|buah tangan = oleh-oleh|Gabungan kata dengan makna baru.
Peribahasa|Ada udang di balik batu.|Susunannya tetap dan berisi kiasan atau nasihat.`);
K('baku',`Kata baku|Sesuai kaidah dan tercatat di KBBI|apotek, izin, risiko, praktik, objek.
Ragam bahasa|baku untuk resmi, santai untuk akrab|Pilih menurut lawan bicara, tujuan, dan tempat.`);
K('tuliskata',`Gabungan kata|terima kasih, bertanggung jawab, <b>per</b>tanggungjawab<b>an</b>|Terpisah, kecuali mendapat awalan dan akhiran sekaligus.
Bentuk terikat|antarkota, pascapanen, mancanegara, nonfiksi|Ditulis serangkai. Dengan huruf kapital memakai tanda hubung: non-Indonesia.
Partikel pun|apa pun, saya pun|Terpisah, kecuali yang sudah padu: meskipun, walaupun, adapun, bagaimanapun.
Partikel per|per hari, per 1 Januari|Terpisah kalau berarti "tiap", "demi", atau "mulai".`);
K('tandabaca',`Titik dua|Kami membeli bahan berikut: beras, gula, dan telur.|Tidak dipakai kalau rinciannya langsung melengkapi predikat.
Titik koma|Memisahkan klausa setara tanpa kata hubung|Juga untuk rincian yang sudah mengandung koma.
Tanda hubung|anak-anak, ke-2, ber-KTP, di-<i>upload</i>|Merangkai unsur yang berbeda bentuk.
Huruf miring|Judul buku, kata asing, kata yang dibicarakan|Judul artikel, puisi, dan cerpen memakai tanda petik.`);
K('imbuhan',`Akhiran -kan dan -i|menyiram<b>kan</b> air, menyiram<b>i</b> bunga|-kan: objeknya yang berpindah. -i: objeknya sasaran atau tempat.
Konfiks|ke-an, per-an, pe-an, ber-an|Awalan dan akhiran dipasang bersamaan: keadilan, perjalanan.
Kata ulang|utuh, sebagian, berimbuhan, berubah bunyi|buku-buku, lelaki, berlari-larian, sayur-mayur.`);
K('konjungsi',`Konjungsi intrakalimat|karena, jika, agar, meskipun, bahwa|Menyambung klausa dalam satu kalimat.
Konjungsi antarkalimat|Namun, Oleh karena itu, Selain itu, Akibatnya|Di awal kalimat dan diikuti koma.
Konjungsi berpasangan|bukan … melainkan, tidak … tetapi, baik … maupun|Pasangannya tidak boleh ditukar.`);
K('bertingkat',`Kalimat majemuk bertingkat|induk kalimat + konjungsi + anak kalimat|Anak kalimat tidak bisa berdiri sendiri.
Koma anak kalimat|Karena hujan<b>,</b> acara ditunda.|Pakai koma kalau anak kalimat di depan, tidak kalau di belakang.`);
K('efektif',`Syarat kalimat efektif|lengkap, hemat, sejajar, padu, logis|Subjek dan predikatnya jelas.
Hemat kata|para siswa, <s>para siswa-siswa</s>|Hindari agar supaya, adalah merupakan, sangat … sekali.
Kesejajaran|mem<b>baca</b>, me<b>nulis</b>, dan me<b>nyimak</b>|Bentuk kata dalam rincian harus sama.
Subjek yang kabur|<s>Bagi</s> siswa yang terlambat harus melapor.|Kata depan di depan subjek membuat subjeknya hilang.`);
K('lho',`Struktur laporan hasil observasi|pernyataan umum, deskripsi bagian, deskripsi manfaat|Isinya fakta umum, bukan kesan pribadi.
Kalimat definisi|X adalah Y yang Z|Istilah + golongan + ciri pembeda.`);
K('eksposisi',`Struktur eksposisi|tesis, argumentasi, penegasan ulang|Tujuannya menjelaskan pendapat dengan alasan.
Struktur persuasi|pengenalan isu, rangkaian argumen, ajakan, penegasan kembali|Tujuannya membuat pembaca bertindak.`);
K('eksplanasi',`Struktur eksplanasi|pernyataan umum, urutan sebab-akibat, interpretasi|Menjawab "mengapa" dan "bagaimana" sebuah fenomena.`);
K('berita',`Unsur berita|apa, siapa, kapan, di mana, mengapa, bagaimana|Dikenal sebagai adiksimba atau 5W + 1H.
Piramida terbalik|judul, teras, tubuh, ekor|Yang paling penting ditulis paling awal.`);
K('pidato',`Struktur pidato|pembuka, isi, penutup|Pembuka memuat salam, sapaan, dan ucapan syukur.
Metode berpidato|naskah, menghafal, spontan, ekstemporan|Ekstemporan memakai catatan garis besar.`);
K('majas',Object.keys(MAJ_K).map(k=>k+'|'+MAJ_K[k]+'|Contoh: '+MAJ[k][0]).join('\n'));
K('puisi',`Struktur fisik puisi|diksi, imaji, kata konkret, majas, rima, tipografi|Yang terlihat dan terdengar.
Struktur batin puisi|tema, rasa, nada, amanat|Yang dirasakan dan disimpulkan.
Syair|4 baris, rima a-a-a-a, semua baris isi|Beda dari pantun: tidak punya sampiran.
Gurindam|2 baris, rima a-a, syarat dan akibat|Berisi nasihat.`);
K('fabel',`Struktur fabel|orientasi, komplikasi, resolusi, koda|Tokohnya hewan yang bertingkah seperti manusia.
Unsur drama|dialog, kramagung, babak, adegan, prolog, epilog|Kramagung adalah petunjuk laku di dalam kurung.`);
K('anekdot',`Struktur anekdot|abstraksi, orientasi, krisis, reaksi, koda|Lucu di permukaan, kritik di dalamnya.`);
K('negosiasi',`Struktur negosiasi|orientasi, pengajuan, penawaran, persetujuan, penutup|Tujuannya kesepakatan yang diterima kedua pihak.
Unsur debat|mosi, tim afirmasi, tim oposisi, tim netral, moderator, juri|Yang diserang argumennya, bukan orangnya.`);
K('editorial',`Struktur editorial|pengenalan isu, argumen, penegasan|Mewakili sikap redaksi, tanpa nama penulis.`);
K('hikayat',`Ciri hikayat|kemustahilan, kesaktian, istana sentris, anonim|Bahasanya Melayu Klasik dengan kata <i>hatta</i>, <i>syahdan</i>, <i>alkisah</i>.`);
K('prosa',`Struktur cerpen|abstrak, orientasi, komplikasi, evaluasi, resolusi, koda|Tidak semua cerpen memiliki semuanya.
Sudut pandang|orang pertama (aku), orang ketiga (ia)|Orang ketiga serbatahu mengetahui isi hati semua tokoh.
Penokohan|langsung (analitik) dan tidak langsung (dramatik)|Dramatik lewat ucapan, tindakan, dan pikiran.`);
K('puisimodern',`Angkatan 45|bebas, ringkas, ekspresif|Chairil Anwar pelopornya.
Lambang|benda yang mewakili gagasan|Fajar untuk harapan, senja untuk akhir.`);
K('ceramah',`Struktur ceramah|tesis, rangkaian argumen, penegasan kembali|Tujuannya berbagi pengetahuan.`);
K('biografi',`Struktur biografi|orientasi, peristiwa dan masalah, reorientasi|Biografi ditulis orang lain, autobiografi ditulis tokohnya sendiri.`);
K('semantik',`Denotasi dan konotasi|makna sebenarnya dan makna tambahan|<i>Kursi</i> tempat duduk, <i>kursi</i> jabatan.
Homonim|bisa (racun), bisa (dapat)|Tulisan dan bunyi sama, maknanya tidak berhubungan.
Homofon dan homograf|bang–bank, apel /apəl/–apel /apél/|Homofon sama bunyi. Homograf sama tulisan.
Polisemi|kepala surat, kepala sekolah|Satu kata dengan beberapa makna yang masih berhubungan.
Hipernim dan hiponim|bunga: mawar, melati, anggrek|Hipernim kata umum, hiponim kata khusus.
Ameliorasi dan peyorasi|makna membaik dan makna memburuk|<i>Istri</i> lebih halus daripada <i>bini</i>.`);
K('frasa',`Frasa|buku tulis, sangat rajin|Gabungan kata tanpa predikat.
Klausa|ia membaca|Punya subjek dan predikat, tetapi belum berintonasi akhir.
Frasa endosentris dan eksosentris|rumah besar; di rumah|Endosentris punya inti yang bisa mewakili. Eksosentris tidak.`);
K('pola',`Pelengkap|Negara kita berlandaskan <b>hukum</b>.|Mirip objek, tetapi tidak bisa menjadi subjek kalimat pasif.
Kalimat ambigu|istri lurah yang baru|Siapa yang baru? Perbaiki dengan tanda hubung atau susunan lain.`);
K('nalar',`Silogisme|premis umum + premis khusus = simpulan|Semua A adalah B. X adalah A. Jadi, X adalah B.
Generalisasi|menarik simpulan umum berdasarkan beberapa kasus|Kuat kalau contohnya cukup dan mewakili.
Sesat pikir|menyerang orang, generalisasi terburu-buru, dilema palsu|Argumennya tampak meyakinkan, tetapi alasannya tidak mendukung.`);
K('ilmiah',`Sistematika karya ilmiah|pendahuluan, kajian pustaka, metode, hasil dan pembahasan, simpulan|Bahasanya baku, objektif, dan didukung sumber.
Daftar pustaka buku|Nama belakang, Nama depan. Tahun. <i>Judul</i>. Kota: Penerbit.|Urut abjad, tanpa gelar, judul dimiringkan.
Kutipan langsung|Persis seperti sumber|Kurang dari empat baris diapit petik di dalam paragraf.`);
K('lamaran',`Bagian surat lamaran|tempat tanggal, alamat, salam, pembuka, isi, penutup, tanda tangan|Sebut posisi, sumber informasi, dan bukti kemampuan.
Unsur resensi|identitas buku, sinopsis, keunggulan, kelemahan, rekomendasi|Penilaiannya harus disertai alasan.`);
K('esai',`Kritik dan esai|kritik menilai karya, esai mengungkap pandangan|Kritik lebih objektif, esai lebih pribadi.
Membaca grafik|judul, sumbu, satuan, sumber|Periksa apakah sumbu tegaknya mulai dari nol.`);
K('sejarah',`Ejaan van Ophuijsen (1901)|oe, tj, dj, j, nj, sj, ch|goeroe, tjinta, djalan, jang.
Ejaan Soewandi (1947)|oe menjadi u|guru, tjinta, djalan, jang.
Ejaan yang Disempurnakan (1972)|tj menjadi c, dj menjadi j, j menjadi y|cinta, jalan, yang.
Sumpah Pemuda|28 Oktober 1928|Bahasa Indonesia dijunjung sebagai bahasa persatuan.`)}
KAIDAH.sort((a,b)=>MODS.indexOf(MOD[a[3]])-MODS.indexOf(MOD[b[3]]));
/* daftar kata untuk kamus kecil */
const KAMUS=[['baku','Kata baku','Baku','Tidak baku',BAKU],['pisah','Penulisan kata','Benar','Salah',PISAH],['sin','Sinonim','Kata','Sinonim',[...SIN,...SIN2]],['ant','Antonim','Kata','Antonim',[...ANT,...ANT2]],['ung','Ungkapan','Ungkapan','Makna',UNG],['peri','Peribahasa','Peribahasa','Makna',PERI],['imb','Imbuhan me- dan pe-','Kata dasar','Bentukan',IMB.map(x=>[x[0],x[1]+', '+x[2]+' ('+x[3]+')'])],['ser','Kata serapan','Kata','Asal bahasa',SER]];
function viewKaidah(arg){
  let th=0,mode=['list','card','kamus'].includes(arg)?arg:'list',q='';
  app.innerHTML=`<p class="eyebrow">${KAIDAH.length} kaidah dan istilah · ${KAMUS.reduce((a,k)=>a+k[4].length,0)} entri kata</p><h1>Kaidah dan kamus</h1><p class="lead muted" style="max-width:64ch">Ringkasan aturan ejaan, tata bahasa, dan struktur teks. Pahami dulu lewat babnya, lalu pakai kartu untuk memastikan masih ingat.</p>
  <div class="tabs"><button class="chip" data-gm="list">Daftar kaidah</button><button class="chip" data-gm="card">Kartu ingatan</button><button class="chip" data-gm="kamus">Kamus kecil</button></div>
  <div class="row" id="gth" style="gap:6px">${[[0,'Semua'],...STG.map(b=>[b.b,b.n])].map(([k,l])=>`<button class="chip" data-gc="${k}" aria-pressed="${!k}">${esc(l)}</button>`).join('')}</div><div id="gbox" class="section" style="margin-top:16px"></div>`;
  const pool=()=>KAIDAH.filter(g=>(!th||MOD[g[3]].th===th)&&(!q||g.concat(MOD[g[3]].t).join(' ').toLowerCase().includes(q.toLowerCase())));
  const cari=(f,ph)=>{const box=$('#gbox');box.innerHTML=`<input type="search" id="gq" placeholder="${ph}" value="${esc(q)}" style="max-width:420px" aria-label="${ph}"><div id="gt" class="rlist"></div>`;$('#gq').oninput=e=>{q=e.target.value;$('#gt').innerHTML=f()};$('#gt').innerHTML=f()};
  const go=()=>{const box=$('#gbox');$$('[data-gm]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.gm===mode));$('#gth').hidden=mode==='kamus';
    if(mode==='list')cari(()=>{const p=pool();return p.length?p.map(g=>`<div class="ritem"><div><b>${g[0]}</b><br><a href="#m-${g[3]}" class="note">${esc(MOD[g[3]].t)}</a></div><div class="rf">${g[1]}</div><div class="muted">${g[2]}</div></div>`).join(''):'<p class="muted">Tidak ditemukan.</p>'},'Cari kaidah…');
    else if(mode==='kamus')cari(()=>{const w=q.toLowerCase().trim();const h=KAMUS.map(([id,n,a,b,L])=>{const r=L.filter(x=>!w||x.slice(0,2).join(' ').toLowerCase().includes(w));return r.length?`<details class="card" style="margin-top:10px" ${w?'open':''}><summary><b>${n}</b> <span class="muted">${r.length} entri</span></summary><div class="tblwrap"><table class="tbl"><tr><th>${a}</th><th>${b}</th></tr>${r.map(x=>`<tr><td><b>${esc(x[0])}</b></td><td>${esc(x[1])}</td></tr>`).join('')}</table></div></details>`:''}).join('');return h||'<p class="muted">Tidak ada di kamus kecil ini. Periksa di KBBI Daring.</p>'},'Cari kata, misalnya izin atau buah tangan');
    else{let deck=shuffle(pool().filter(g=>!S.flash[g[0]])),known=pool().length-deck.length,flip=false;const card=()=>{if(!deck.length){box.innerHTML=`<div class="card"><h2>Semua kartu di kelompok ini sudah ingat.</h2><p class="muted">${known} kaidah.</p><button class="btn" id="gr">Ulang dari awal</button></div>`;$('#gr').onclick=()=>{pool().forEach(g=>delete S.flash[g[0]]);save();go()};return}
      const g=deck[0];box.innerHTML=`<p class="mono muted" style="text-align:center">${deck.length} kartu tersisa · ${known} sudah ingat</p><button class="flash ${flip?'on':''}" id="gfc"><span class="eyebrow">${esc(MOD[g[3]].t)}</span>${flip?`<span class="ff">${g[1]}</span><span class="muted">${g[2]}</span>`:`<b>${g[0]}</b><span class="note">Sebutkan aturannya dulu, lalu ketuk untuk memeriksa</span>`}</button><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="gno">Belum ingat</button><button class="btn primary" id="gyes">Sudah ingat</button></div>`;
      $('#gfc').onclick=()=>{flip=!flip;card()};$('#gno').onclick=()=>{deck.push(deck.shift());flip=false;card()};$('#gyes').onclick=()=>{S.flash[g[0]]=1;save();deck.shift();known++;flip=false;card()}};card()}};
  $$('[data-gc]').forEach(b=>b.onclick=()=>{th=+b.dataset.gc;$$('[data-gc]').forEach(x=>x.setAttribute('aria-pressed',x===b));go()});$$('[data-gm]').forEach(b=>b.onclick=()=>{mode=b.dataset.gm;q='';go()});go()}

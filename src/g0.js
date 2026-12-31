/* ====== PEMBUAT SOAL: alat bantu ====== */
function mkRng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
  return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const RG=rnd=>{const r={f:rnd,i:(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick:a=>a[Math.floor(rnd()*a.length)],
  sh:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}};return r};
const rnd2=(x,d=6)=>Math.round((x+Number.EPSILON)*10**d)/10**d;
const idn=(x,d=6)=>{x=rnd2(x,d);const neg=x<0;let [a,b]=String(Math.abs(x)).split('.');if(a.length>3)a=a.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(neg?'-':'')+a+(b?','+b:'')};
const n2=(x,d=2)=>idn(x,d);
const GEN={};let GCUR='';
const z=(q,o,e)=>({q,o,e});
/* g(level, nama, fn): level 1 dasar, 2 menengah, 3 penalaran; ketik: jawabannya boleh diketik */
const g=(l,n,fn,ketik)=>{GEN[GCUR].push({l,n,fn,ketik});const s=_SKB[_SKB.length-1];s.g.push(GEN[GCUR].length-1)};
/* setiap pola masuk ke keterampilan yang terakhir dibuka dengan sk() */
const _SKB=[];const sk=(n,h)=>_SKB.push({t:GCUR,n,h,g:[]});
/* butir(l, nama, [[soal, [benar, salah...], pembahasan], ...]) */
const butir=(l,n,A)=>{g(l,n,r=>{const x=r.pick(A);return z(x[0],[x[1][0],...r.sh(x[1].slice(1))],x[2])});GEN[GCUR][GEN[GCUR].length-1].N=A.length};
/* pasang(l, nama, [[kunci, jawaban]], soal(k), pembahasan(k,j)): pengecoh dari jawaban baris lain */
const pasang=(l,n,A,q,e,ketik)=>{g(l,n,r=>{const x=r.pick(A),s=r.sh(A.filter(y=>y[1]!==x[1]&&y[0]!==x[0])).map(y=>y[1]);return z(q(x[0],x),[x[1],...[...new Set(s)].slice(0,4)],e(x[0],x[1],x))},ketik);GEN[GCUR][GEN[GCUR].length-1].N=A.length};
/* pilah(l, nama, {jenis:[contoh]}, soal(jenis), pembahasan(contoh,jenis)): mana yang termasuk jenis itu? */
const pilah=(l,n,K,q,e,only)=>{const ks=only||Object.keys(K);g(l,n,r=>{const k=r.pick(ks),b=r.pick(K[k]),s=r.sh(Object.keys(K).filter(x=>x!==k).flatMap(x=>K[x])).slice(0,4);return z(q(k),[b,...s],e(b,k))});GEN[GCUR][GEN[GCUR].length-1].N=ks.reduce((a,k)=>a+K[k].length,0)};
/* jenis(l, nama, {jenis:[contoh]}, soal(contoh), pembahasan): contoh ini termasuk jenis apa? */
const jenis=(l,n,K,q,e)=>{const ks=Object.keys(K);g(l,n,r=>{const k=r.pick(ks),b=r.pick(K[k]);return z(q(b),[k,...r.sh(ks.filter(x=>x!==k)).slice(0,4)],e(b,k))});GEN[GCUR][GEN[GCUR].length-1].N=ks.reduce((a,k)=>a+K[k].length,0)};
function genQ(id,gi,seed){const G=GEN[id][gi];
  for(let k=0;k<60;k++){const r=RG(mkRng(id+'|'+G.n+'|'+seed+'|'+k));for(let z=0;z<4;z++)r.f();const x=G.fn(r);if(!x)continue;
    const o=[...new Set(x.o.map(String))];if(o.length<4||o[0]!==String(x.o[0]))continue;
    return{t:id,l:G.l,g:gi,q:x.q,o:o.slice(0,5),a:0,e:x.e,ketik:G.ketik}}
  throw new Error('gagal membuat soal '+id+' '+G.n)}
/* ====== SUSUNAN: 50 bab dalam 7 tahap + pengayaan ====== */
const TAHAP=[
 {b:1,n:'Tahap 1',t:'Huruf, kata, dan kalimat pertama',j:'SD kelas 1–4',d:'Bunyi dan suku kata, huruf kapital, tanda baca, jenis kata, sampai kalimat yang lengkap. Semua keterampilan lain berdiri di atasnya.'},
 {b:2,n:'Tahap 2',t:'Kalimat dan teks dasar',j:'SD kelas 5–6',d:'Imbuhan, kalimat majemuk, ide pokok, cerita, dan teks yang dipakai sehari-hari. Sejalan dengan 32 modul ajar di menu Modul Ajar.'},
 {b:3,n:'Tahap 3',t:'Ejaan dan bentuk kata',j:'SMP',d:'Kata baku, penulisan kata, tanda baca lanjut, imbuhan, konjungsi, dan kalimat efektif. Alat untuk menulis rapi.'},
 {b:4,n:'Tahap 4',t:'Ragam teks SMP',j:'SMP',d:'Laporan, berita, eksplanasi, persuasi, pidato, puisi, sampai drama. Setiap teks punya tujuan, struktur, dan ciri bahasa.'},
 {b:5,n:'Tahap 5',t:'Teks dan sastra SMA',j:'SMA kelas 10–11',d:'Anekdot, hikayat, negosiasi, debat, editorial, cerpen, novel, dan puisi modern.'},
 {b:6,n:'Tahap 6',t:'Makna dan tata kalimat',j:'SMA',d:'Makna kata, frasa, klausa, pola kalimat, dan penalaran. Dasar untuk soal seleksi masuk perguruan tinggi.'},
 {b:7,n:'Tahap 7',t:'Karya ilmiah dan literasi lanjut',j:'SMA kelas 11–12',d:'Proposal, karya ilmiah, surat lamaran, resensi, kritik dan esai, serta membaca kritis.'}];
const PENG={b:8,n:'Pengayaan',t:'Sejarah bahasa Indonesia',j:'semua jenjang',d:'Tidak wajib untuk bab lain. Cocok sebagai selingan kapan saja.'};
const MODS=[];
const E=(q,s,m)=>({q,s,m});
function bab(o){o.no=o.no||String(MODS.length+1);MODS.push(o);GCUR=o.id;GEN[o.id]=[]}
const tb=(h,...r)=>`<table class="tbl"><tr>${h.split('|').map(x=>`<th>${x.trim()}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.split('|').map(y=>`<td>${y.trim()}</td>`).join('')}</tr>`).join('')}</table>`;
const teks=s=>`<div class="bacaan">${s}</div>`;

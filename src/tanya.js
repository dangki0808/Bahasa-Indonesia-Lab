let samplerP=null;
const getSampler=()=>samplerP||(samplerP=(window.claude&&window.claude.use)?window.claude.use('sample').catch(()=>null):Promise.resolve(null));
/* potong teks tanpa memutus tag b */
const tyCut=(t,n)=>{let c=t.length>n?t.slice(0,n):t;if(t.length>n){c=c.replace(/<\/?b?$/,'').replace(/\s+\S*$/,'')+' …';if((c.match(/<b>/g)||[]).length>(c.match(/<\/b>/g)||[]).length)c+='</b>'}return c};
/* =================== TANYA BAHASA: tutor dari semua materi + pemeriksa kata dan kalimat + info global =================== */
const TY_STOP=new Set('yang dan di ke dari untuk pada dengan adalah ini itu atau juga dalam apa apakah bagaimana mengapa kenapa jelaskan sebutkan tolong saya aku kamu bisa akan oleh sebagai ada tidak bukan karena jika maka serta antara para tersebut setiap dapat lebih sangat seperti hal cara bagian mana berapa kah dong ya the of and or to in on for with is are a an by as at what how why which from be this that'.split(' '));
const TY_SYN={kapital:'huruf besar',besar:'kapital',ejaan:'eyd tanda baca penulisan',eyd:'ejaan',koma:'tanda baca pemerinci',titik:'tanda baca',petik:'langsung tanda baca',imbuhan:'awalan akhiran prefiks afiks',awalan:'imbuhan me pe ber',luluh:'peluluhan awalan ktsp',sinonim:'persamaan kata makna',antonim:'lawan kata makna',persamaan:'sinonim',lawan:'antonim',majas:'gaya bahasa personifikasi simile metafora',metafora:'majas',simile:'majas perumpamaan',personifikasi:'majas',peribahasa:'ungkapan pepatah',ungkapan:'idiom peribahasa',idiom:'ungkapan',konjungsi:'kata hubung',hubung:'konjungsi penghubung',utama:'ide pokok gagasan',gagasan:'ide pokok',paragraf:'ide pokok kalimat utama',tema:'unsur intrinsik',tokoh:'watak penokohan cerita',alur:'plot cerita konflik',latar:'setting cerita',cerpen:'cerita pendek prosa',novel:'prosa',puisi:'larik bait rima diksi',pantun:'sampiran isi rima',baku:'tidak baku ragam',serapan:'asing asal kata',surat:'resmi yth lamaran',lamaran:'surat kerja',efektif:'hemat kalimat boros',subjek:'predikat objek kalimat',predikat:'subjek kalimat',pasif:'aktif objek',aktif:'pasif',majemuk:'setara bertingkat klausa',klausa:'frasa',ambigu:'ganda makna',silogisme:'premis simpulan penalaran',simpulan:'penalaran induksi deduksi',opini:'fakta pendapat',fakta:'opini bukti',tesis:'eksposisi argumen editorial',argumen:'tesis alasan',pustaka:'kutipan sumber karya ilmiah',kutipan:'sumber pustaka',negosiasi:'tawar kesepakatan',debat:'mosi afirmasi',hikayat:'melayu klasik',anekdot:'lucu kritik sindiran',resensi:'ulasan buku',iklan:'slogan poster',poster:'slogan iklan',wawancara:'narasumber pertanyaan',pidato:'ceramah naskah'};
const tyTok=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!TY_STOP.has(w)).map(w=>w.length>7?w.slice(0,7):w);
const tyPlain=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
let TYI=null;
function tyIndex(){
  if(TYI)return TYI;const D=[];const add=(src,link,txt,kind)=>{txt=String(txt).replace(/<table[\s\S]*?<\/table>/g,' ').replace(/<(?!\/?b>)[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(txt.length>15)D.push({src,link,txt,kind})};
  MODS.forEach(m=>{const L='#m-'+m.id,S0=(m.th===8?'Pengayaan: ':'Bab '+m.no+': ')+m.t;add(S0,L,m.d+' '+m.vid+' '+m.obj.join('; '),'modul');add(S0,L,m.story.join('. '),'modul');
    String(m.core).split(/<h4>/).forEach(sec=>{const[h,...rest]=sec.split('</h4>');if(rest.length)add(S0+' · '+rbPlain(h),L,rest.join(' '),'modul')});
    m.ex.forEach((x,i)=>add(S0+' · contoh '+(i+1),L+'-contoh',x.q+' Langkah: '+x.s.map(s=>s[0]).join('; '),'soal'));String(m.deep).split(/<h4>/).forEach(sec=>{const[h,...rest]=sec.split('</h4>');if(rest.length)add(S0+' · pendalaman · '+rbPlain(h),L+'-dalam',rest.join(' '),'modul')});add(S0+' · tantangan',L+'-dalam',m.tan.q+' Langkah: '+m.tan.s.map(s=>s[0]).join('; '),'soal');add(S0+' · jebakan',L,'Jebakan umum: '+m.trap.join('; '),'modul');add(S0+' · pegangan',L,'Pegang ini: '+m.high.join('; ')+'. '+m.mn,'modul')});
  KAIDAH.forEach(g=>add('Kaidah · '+MOD[g[3]].t,'#kaidah',g[0]+': '+g[1]+'. '+g[2],'glos'));AJAR.forEach(a=>add('Modul Ajar · '+a.kode+': '+a.t,'#ajar-'+a.id,a.t+'. '+a.tuj+' '+a.inti.join(' '),'glos'));TULIS.forEach(x=>add('Ruang Menulis · '+x.t,'#tulis-'+x.id,x.t+'. '+x.d+' Susunan: '+x.b.map(b=>b[0]).join(', ')+'. '+x.c.join(' '),'glos'));
  Q.filter(q=>/\.1$/.test(q.id)).forEach(q=>add('Contoh soal · '+MOD[q.t].t,'#latihan-'+q.t,q.q+' Jawaban: '+q.o[q.a]+'. Pembahasan: '+q.e,'soal'));
  BACA.forEach(c=>add('Bacaan: '+c.t,'#baca-'+c.id,c.x.join(' ')+' '+c.k,'soal'));LABS.forEach(l=>add('Lab: '+l.t,'#lab-'+l.id,l.t+'. '+l.d,'glos'));
  const df={},toks=D.map(d=>{const t=tyTok((d.src+' '+d.txt));const tf={};t.forEach(w=>tf[w]=(tf[w]||0)+1);Object.keys(tf).forEach(w=>df[w]=(df[w]||0)+1);return{tf,len:t.length}});
  return TYI={D,toks,df,avg:toks.reduce((s,t)=>s+t.len,0)/toks.length,N:D.length};
}
function tySearch(q,k=6){
  const I=tyIndex();let qt=tyTok(q);const ex=[];qt.forEach(w=>{for(const s in TY_SYN)if(s.startsWith(w)||w.startsWith(s))ex.push(...tyTok(TY_SYN[s]))});
  const W={};qt.forEach(w=>W[w]=(W[w]||0)+1);ex.forEach(w=>W[w]=(W[w]||0)+.5);
  const sc=[];const k1=1.4,b=.72;
  I.toks.forEach((t,i)=>{let s=0;for(const w in W){const f=t.tf[w];if(!f)continue;const idf=Math.log(1+(I.N-I.df[w]+.5)/(I.df[w]+.5));s+=W[w]*idf*f*(k1+1)/(f+k1*(1-b+b*t.len/I.avg))}
    if(s>0){const kd=I.D[i].kind;s*=kd==='modul'?1.2:kd==='glos'?1:.75;sc.push([s,i])}});
  sc.sort((a,b)=>b[0]-a[0]);const out=[],seenTxt=new Set();
  for(const [s,i] of sc){const d=I.D[i];const key=d.txt.slice(0,80);if(seenTxt.has(key))continue;seenTxt.add(key);out.push(Object.assign({score:s},d));if(out.length>=k)break}
  return out;
}
/* ---- info global (Wikipedia, tanpa kunci) ---- */
async function tyWiki(q,signal){
  const term=tyTok(q).join(' ')||q;const res=[];
  for(const lang of ['id','en']){
    try{const r=await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&srlimit=2&format=json&origin=*`,{signal});
      const j=await r.json();const hits=(j.query&&j.query.search)||[];
      for(const h of hits){try{const s=await(await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(h.title.replace(/ /g,'_'))}`,{signal})).json();
        if(s.extract)res.push({src:'Wikipedia '+lang.toUpperCase()+': '+s.title,url:(s.content_urls&&s.content_urls.desktop&&s.content_urls.desktop.page)||`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(h.title)}`,txt:s.extract.slice(0,900)})}catch(e){}}
    }catch(e){if(e.name==='AbortError')throw e}
    if(res.length)break;
  }
  return res;
}
/* ---- mesin AI ---- */
const TY_KEY='bahasalab-apikey',TY_MODEL='bahasalab-model';
const tyGet=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
const tySet=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
async function tyApi(system,messages,{web,signal,onText}){
  const body={model:tyGet(TY_MODEL)||'claude-opus-5-6',max_tokens:4096,stream:true,system,messages};
  if(web)body.tools=[{type:'web_search_20260209',name:'web_search',max_uses:3}];
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':tyGet(TY_KEY),'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify(body)});
  if(!r.ok){let m='HTTP '+r.status;try{const j=await r.json();m=(j.error&&j.error.message)||m}catch(e){}const er=new Error(m);er.status=r.status;throw er}
  const rd=r.body.getReader(),dec=new TextDecoder();let buf='',text='',urls=[];
  for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
    while((i=buf.indexOf('\n\n'))>=0){const ev=buf.slice(0,i);buf=buf.slice(i+2);const line=ev.split('\n').find(l=>l.startsWith('data:'));if(!line)continue;
      let j;try{j=JSON.parse(line.slice(5))}catch(e){continue}
      if(j.type==='content_block_delta'&&j.delta.type==='text_delta'){text+=j.delta.text;onText&&onText(text)}
      else if(j.type==='content_block_delta'&&j.delta.type==='citations_delta'&&j.delta.citation&&j.delta.citation.url)urls.push({url:j.delta.citation.url,title:j.delta.citation.title||j.delta.citation.url});
      else if(j.type==='error')throw new Error((j.error&&j.error.message)||'stream error')}}
  return {text,urls};
}
function tyMd(s){
  let h=esc(String(s)).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>').replace(/`([^`]+)`/g,'<code>$1</code>');
  h=h.split('\n').map(l=>/^#{1,4} /.test(l)?`<b style="display:block;margin-top:6px">${l.replace(/^#+ /,'')}</b>`:/^\s*[-•*] /.test(l)?`<span style="display:block;padding-left:14px;text-indent:-10px">• ${l.replace(/^\s*[-•*] /,'')}</span>`:/^\s*\d+[.)] /.test(l)?`<span style="display:block;padding-left:14px">${l}</span>`:l).join('\n');
  return h.replace(/\[(L|W)(\d+)\]/g,'<sup class="tycite" data-c="$1$2">[$1$2]</sup>').replace(/\n(?=<span|<b style)/g,'').replace(/\n/g,'<br>');
}
/* bantuan tanpa AI: ejaan, kata baku, sinonim, antonim, me-, peribahasa, suku kata, majas */
function tyBantu(q){
  const s=q.trim(),l=s.toLowerCase().replace(/[?!.]+$/,''),out=[];let m;const W='([a-z][a-z -]*[a-z])';
  if(m=s.match(/^(?:tolong )?(?:periksa|koreksi|perbaiki|cek)(?: (?:ejaan|kalimat|teks|tulisan)(?: ini| berikut)?)?\s*[:,]?\s+([\s\S]{4,})/i)){const t=m[1].replace(/^["“]|["”]$/g,''),L=periksaTulisan(t);
    return L.length?`<p><b>${esc(terapkan(t,L))}</b></p><ul>${L.map(x=>`<li><s>${esc(x.k.trim()||'spasi')}</s>${x.s===null?'':` menjadi <b>${esc(x.s)}</b>`}: ${x.a}.</li>`).join('')}</ul><p class="muted">Pemeriksa ini mengenali pola umum saja. Baca ulang tetap perlu.</p>`:`<p>Tidak ditemukan kesalahan ejaan yang dikenali. Itu belum menjamin kalimatnya sudah tepat.</p>`}
  const cari=(A,w,bi)=>A.filter(x=>x[0]===w||bi&&x[1]===w);
  if(m=l.match(new RegExp('(?:sinonim|persamaan kata|padanan)(?: kata)?(?: dari)? '+W))){const w=m[1],h=[...new Set(cari([...SIN,...SIN2],w,1).map(x=>x[0]===w?x[1]:x[0]))];out.push(h.length?`Sinonim <b>${esc(w)}</b>: ${h.join(', ')}.`:`Sinonim <b>${esc(w)}</b> belum ada di kamus kecil aplikasi. Coba cari di KBBI Daring atau Tesaurus Bahasa Indonesia.`)}
  if(m=l.match(new RegExp('(?:antonim|lawan kata)(?: kata)?(?: dari)? '+W))){const w=m[1],h=[...new Set(cari([...ANT,...ANT2],w,1).map(x=>x[0]===w?x[1]:x[0]))];out.push(h.length?`Antonim <b>${esc(w)}</b>: ${h.join(', ')}.`:`Antonim <b>${esc(w)}</b> belum ada di kamus kecil aplikasi. Coba cari di Tesaurus Bahasa Indonesia.`)}
  if(m=l.match(/\b(me|pe|ber|di)-? ?\+ ?([a-z]+)/)||l.match(/awalan (me|pe|ber|di)-? (?:pada|untuk|dan kata|dengan kata|dari) (?:kata )?([a-z]+)/)){const r=imbuh(m[1],m[2]);if(r)out.push(`${m[1]}- + ${esc(m[2])} = <b>${esc(r.j)}</b>: ${r.a}.`)}
  if(!out.length&&/\b(baku|penulisan|ejaan|benar|tulis|ditulis)/.test(l))[...BAKU,...PISAH].forEach(x=>{if([x[0],x[1]].some(w=>new RegExp('(^|[^a-z-])'+w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z-])').test(l))&&out.length<4)out.push(`Yang baku: <b>${x[0]}</b>. Bentuk <s>${x[1]}</s> tidak baku.`)});
  if(m=l.match(new RegExp('(?:suku kata|penggal(?:an|lah)?)(?: kata)?(?: dari)? '+W)))out.push(`Pemenggalan: <b>${esc(m[1].split(' ').map(w=>sukuKata(w).join('-')).join(' '))}</b>.`);
  if(!out.length)[...PERI,...UNG].forEach(x=>{if(l.includes(x[0].toLowerCase())&&out.length<3)out.push(`<b>${esc(x[0])}</b>: ${esc(x[1])}.`)});
  return out.length?out.map(x=>`<p>${x}</p>`).join(''):''}
const TY_MODES={
  tanya:['Tanya jawab','Jawab pertanyaan dengan jelas. Mulai dari ide dasarnya, lalu langkahnya. Setiap langkah disertai alasan kenapa begitu. Umumnya 100 sampai 250 kata.'],
  petunjuk:['Beri petunjuk saja','JANGAN memberi jawaban akhir. Tanyakan dulu apa yang diketahui dan ditanya, lalu beri SATU petunjuk kecil untuk langkah berikutnya. Tunggu siswa mencoba. Kalau siswa salah, sebutkan jenis kesalahannya: salah konsep, kurang teliti, atau salah baca teks, dan arahkan perbaikannya.'],
  diskusi:['Uji pemahamanku','Minta siswa menjelaskan konsep dengan bahasanya sendiri. Nilai penjelasannya, luruskan yang keliru, lalu ajukan SATU pertanyaan lanjutan yang sedikit lebih sulit.'],
  kuis:['Kuis saya','Buat 3 soal pilihan ganda (A sampai E) tentang topik yang diminta: satu dasar, satu menengah, satu penalaran. Pastikan hanya satu pilihan yang benar. Jangan tampilkan kunci dulu. Setelah siswa menjawab, beri kunci dan pembahasan singkat.']};
function tySystem(mode){return`Kamu "Tanya Bahasa", tutor Bahasa Indonesia SD, SMP, dan SMA untuk pelajar Indonesia yang belajar mandiri. Gunakan bahasa Indonesia yang baku, ramah, dan sederhana.

Cara mengajar:
- Keterampilan berbahasa itu bertingkat. Kalau pertanyaan memerlukan materi di bawahnya, sebutkan materi prasyarat itu.
- Utamakan paham konsep, lalu contoh, lalu siswa mencoba sendiri.
- Untuk ejaan, ikuti EYD Edisi V. Untuk makna dan kata baku, ikuti KBBI. Kalau tidak yakin, katakan dan sarankan memeriksa KBBI Daring.
- Kalau siswa meminta dibuatkan tugas menulis, jangan langsung menuliskan semuanya. Bantu menyusun kerangka, beri contoh pendek, lalu minta siswa menulis bagiannya.
- Saat mengomentari tulisan siswa, sebutkan satu hal yang sudah baik dan paling banyak tiga perbaikan yang paling penting, dengan contoh kalimatnya.

Aturan sumber:
- BAHAN LOKAL [L1], [L2], ... adalah materi aplikasi. Utamakan istilah dan caranya, dan tandai kalimat yang bersumber darinya dengan kode itu.
- INFO GLOBAL [W1], [W2], ... (Wikipedia) atau hasil pencarian web boleh melengkapi. Tandai juga sumbernya. Jangan mengarang kutipan, judul karya, atau nama penulis.
- Urutan materi: ${MODS.map(m=>m.t).join(', ')}.

Gaya: ${TY_MODES[mode][1]} Tanpa tabel markdown. Hindari kalimat berpola "dari … sampai …" dan "dari … ke …" sebagai rangkuman atau hiasan.`}
function viewTanya(){
  let mode='tanya',hist=[],busy=false,ctrl=null,global=navigator.onLine!==false;
  app.innerHTML=`<p class="eyebrow">Tutor AI · dari semua materi di aplikasi</p><h1>Tanya AI</h1>
  <p class="lead muted" style="max-width:68ch">Tanya konsep, minta petunjuk, atau tempel kalimatmu. Tanpa internet pun ia bisa memeriksa ejaan, mencari kata baku, sinonim, bentuk me-, dan arti peribahasa.</p>
  <div class="card section"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><div class="row" style="gap:6px" id="tymd">${Object.entries(TY_MODES).map(([k,v])=>`<button class="chip" data-m="${k}" aria-pressed="${k===mode}">${v[0]}</button>`).join('')}</div>
    <div class="row" style="gap:6px"><button class="chip" id="tygl" aria-pressed="${global}">🌐 Info global</button><button class="chip" id="tynew">Percakapan baru</button></div></div>
   <p class="muted" id="tyeng" style="font-size:.85rem;margin:8px 0 0">Memeriksa mesin AI…</p>
   <div class="chat" id="tych" style="margin-top:12px"></div>
   <div class="row" id="tysug" style="gap:6px;margin-top:10px;flex-wrap:wrap">${['Apa beda fakta dan opini?','baku dari apotik','me- + sapu','sinonim rajin','arti kambing hitam','periksa: kemarin saya pergi kebandung dengan ibu','Bagaimana menemukan ide pokok?'].map(s=>`<button class="chip" style="font-size:.82rem">${esc(s)}</button>`).join('')}</div>
   <form id="tyf" class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="tyi" placeholder="Tulis pertanyaan…" autocomplete="off" style="flex:1;min-width:0"><button class="btn primary" id="tys">Kirim</button></form></div>
  <details class="card pind" style="margin-top:12px"><summary>Pengaturan AI (opsional)</summary>
   <p style="font-size:.9rem">Tanpa AI, chatbot tetap menjawab dengan menampilkan bagian materi yang paling relevan (bisa offline). Untuk jawaban AI yang menyusun penjelasan sendiri:</p>
   <ul style="font-size:.9rem"><li>Buka aplikasi ini sebagai artefak di claude.ai dalam keadaan masuk; AI langsung tersedia tanpa pengaturan.</li><li>Atau isi kunci API Anthropic milikmu sendiri. Kunci disimpan hanya di browser ini dan dikirim langsung ke api.anthropic.com. Pemakaian ditagih ke akunmu.</li></ul>
   <div class="row" style="gap:6px;flex-wrap:wrap"><input type="password" id="tyk" placeholder="sk-ant-…" autocomplete="off" style="flex:1 1 220px;min-width:0" value="${esc(tyGet(TY_KEY))}">
    <select id="tymo">${[['claude-opus-5-6','Claude Opus 5.6 (terbaik)'],['claude-sonnet-5-6','Claude Sonnet 5.6 (lebih hemat)'],['claude-haiku-5-5','Claude Haiku 5.5 (paling hemat)']].map(([v,l])=>`<option value="${v}" ${(tyGet(TY_MODEL)||'claude-opus-5-6')===v?'selected':''}>${l}</option>`).join('')}</select>
    <button class="btn sm" id="tyks">Simpan</button><button class="btn sm" id="tykd">Hapus kunci</button></div>
   <p class="muted" style="font-size:.82rem">Info global mengirim kata kunci pertanyaanmu ke Wikipedia. Matikan tombol 🌐 bila tidak ingin.</p></details>`;
  const ch=$('#tych'),ti=$('#tyi'),ts=$('#tys'),eng=$('#tyeng');let sampler=null;
  const engine=()=>sampler?'claude':tyGet(TY_KEY)?'key':null;
  const showEng=()=>{const e=engine();eng.innerHTML=(e==='claude'?'Mesin: <b>AI Claude</b> (lewat claude.ai).':e==='key'?`Mesin: <b>AI Claude</b> dengan kunci API kamu (${esc(tyGet(TY_MODEL)||'claude-opus-5-6')}).`:'Mesin: <b>pencarian materi offline</b>. AI belum aktif; lihat Pengaturan AI di bawah.')+` Internet: <b>${navigator.onLine===false?'tidak aktif':'aktif'}</b>.`};
  showEng();getSampler().then(s=>{sampler=s;showEng()});
  const on=()=>showEng();addEventListener('online',on);addEventListener('offline',on);
  const bub=(me,html)=>{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column';d.innerHTML=`<div class="who" style="${me?'text-align:right':''}">${me?'Kamu':'Tanya Bahasa'}</div><div class="bubble ${me?'me':'them'}" style="white-space:normal"></div>`;const b=$('.bubble',d);b.innerHTML=html;ch.appendChild(d);ch.scrollTop=ch.scrollHeight;return b};
  const srcHtml=(L,Wk,urls)=>{const all=[...L.map((h,i)=>[`L${i+1}`,h.src,h.link,h.txt]),...Wk.map((w,i)=>[`W${i+1}`,w.src,w.url,w.txt]),...(urls||[]).map((u,i)=>['web',u.title,u.url,''])];if(!all.length)return'';
    return`<details style="margin-top:8px;font-size:.85rem"><summary class="muted">Sumber (${all.length})</summary>${all.map(([c,s,l,t])=>`<div style="margin-top:6px"><b class="mono">[${c}]</b> ${l?`<a href="${esc(l)}"${/^https?:/.test(l)?' target="_blank" rel="noopener"':''}>${esc(s)}</a>`:esc(s)}${t?`<div class="muted">${c[0]==='L'?tyCut(t,260):esc(t.slice(0,260))}</div>`:''}</div>`).join('')}</details>`};
  function offline(q,L,Wk,b){const sv=tyBantu(q);const svH=sv?`<p style="margin:0 0 6px"><b>Hasil pemeriksaan</b></p>${sv}`:'';if(sv){L=L.slice(0,2);Wk=[]}
    if(!L.length&&!Wk.length){b.innerHTML=svH||'Belum menemukan materi yang cocok. Coba kata kunci lain, misalnya "huruf kapital" atau "majas".';return}
    let h=svH+(sv&&L.length?'<p class="muted" style="margin:12px 0 4px">Baca juga:</p>':L.length?`<p style="margin:0 0 6px">Dari materi lokal, bagian yang paling relevan:</p>`:'');
    h+=L.slice(0,4).map((x,i)=>`<div style="margin:8px 0;padding-left:8px;border-left:3px solid var(--line)"><b class="mono">[L${i+1}]</b> <a href="${x.link}">${esc(x.src)}</a><br>${tyCut(x.txt,sv?200:700)}</div>`).join('');
    if(Wk.length)h+=`<p style="margin:10px 0 4px">Info global:</p>`+Wk.slice(0,2).map((w,i)=>`<div style="margin:8px 0;padding-left:8px;border-left:3px solid var(--line)"><b class="mono">[W${i+1}]</b> <a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.src)}</a><br>${esc(w.txt.slice(0,500))}</div>`).join('');
    if(mode==='kuis'){const mods=[...new Set(L.map(x=>(x.link.match(/#(?:m|latihan)-(\w+)/)||[])[1]).filter(Boolean))];const pool=mods.length?draw(mods.slice(0,2),1):[];
      if(pool.length){b.innerHTML=h+'<p style="margin:10px 0 4px">Coba soal ini:</p>';b.appendChild(qWidget(pool[0],{again:true}));return}}
    if(mode==='diskusi'&&L[0]){const m=MOD[(L[0].link.match(/#m-(\w+)/)||[])[1]];if(m)h+=`<p style="margin:10px 0 0"><b>Coba jelaskan:</b> kenapa ini keliru? ${fmt(m.trap[Math.floor(Math.random()*m.trap.length)])} Bandingkan penjelasanmu dengan modul ${esc(m.t)}.</p>`}
    h+=`<p class="muted" style="font-size:.82rem;margin:10px 0 0">Ini jawaban tanpa AI. Aktifkan AI di bagian Pengaturan AI untuk penjelasan yang disusun khusus dan tanya jawab dua arah.</p>`;
    b.innerHTML=h;
  }
  async function ask(q){
    if(busy)return;busy=true;ti.disabled=ts.disabled=true;$('#tysug').hidden=true;
    bub(true,esc(q));const b=bub(false,'<span class="muted">Mencari di materi…</span>');ctrl=new AbortController();
    const ctxQ=q+' '+hist.filter(h=>h.role==='user').slice(-2).map(h=>h.q).join(' ');
    const L=tySearch(engine()&&q.length<25&&hist.length?ctxQ:q,6);let Wk=[];
    try{
      if(global&&navigator.onLine!==false){b.innerHTML='<span class="muted">Mencari di materi dan info global…</span>';
        try{Wk=await Promise.race([tyWiki(q,ctrl.signal),new Promise(r=>setTimeout(()=>r([]),7000))])}catch(e){if(e.name==='AbortError')throw e;Wk=[]}}
      const e=engine();
      if(!e){offline(q,L,Wk,b);hist.push({role:'user',q,content:q},{role:'assistant',content:'(jawaban offline)'})}
      else{
        const ctx=`BAHAN LOKAL:\n${L.map((x,i)=>`[L${i+1}] (${x.src}) ${x.txt}`).join('\n')||'(tidak ada yang cocok)'}\n\nINFO GLOBAL:\n${Wk.map((w,i)=>`[W${i+1}] (${w.src}) ${w.txt}`).join('\n')||(global?'(tidak ditemukan)':'(dimatikan pengguna)')}`;
        const turns=hist.slice(-8).map(h=>({role:h.role,content:h.content}));
        const user=`${ctx}\n\nPERTANYAAN/PESAN SISWA:\n${q}`;
        let out;b.innerHTML='<span class="muted">Menyusun jawaban…</span>';
        const onText=t=>{b.innerHTML=tyMd(t);ch.scrollTop=ch.scrollHeight};
        if(e==='claude'){
          const msgs=turns.length?[{role:'user',content:tySystem(mode)+'\n\n'+turns[0].content},...turns.slice(1),{role:'user',content:user}]:[{role:'user',content:tySystem(mode)+'\n\n'+user}];
          const fixed=[];msgs.forEach(m=>{if(fixed.length&&fixed[fixed.length-1].role===m.role)fixed[fixed.length-1].content+='\n\n'+m.content;else fixed.push(Object.assign({},m))});
          const r=await sampler(fixed,{cache:false,signal:ctrl.signal,onText:({text})=>onText(text)});out={text:r.text,urls:[]};
        }else{
          const msgs=[];[...turns,{role:'user',content:user}].forEach(m=>{if(msgs.length&&msgs[msgs.length-1].role===m.role)msgs[msgs.length-1].content+='\n\n'+m.content;else msgs.push(Object.assign({},m))});
          if(msgs[0].role!=='user')msgs.shift();
          out=await tyApi(tySystem(mode),msgs,{web:global&&navigator.onLine!==false,signal:ctrl.signal,onText});
        }
        b.innerHTML=tyMd(out.text||'(jawaban kosong)')+srcHtml(L,Wk,out.urls);
        hist.push({role:'user',q,content:`PERTANYAAN/PESAN SISWA:\n${q}`},{role:'assistant',content:out.text||'-'});
      }
    }catch(err){
      if(err.name==='AbortError'){b.innerHTML='<span class="muted">Dihentikan.</span>'}
      else{const code=err&&err.code,st=err&&err.status;
        const msg=code==='not_granted'?'Akses AI ditolak di tampilan ini.':code==='rate_limited'||st===429?'Terlalu banyak permintaan. Tunggu sebentar lalu kirim lagi.':st===401?'Kunci API tidak valid. Periksa di Pengaturan AI.':st===400?'Permintaan ditolak: '+esc(err.message||''):'AI tidak bisa dihubungi ('+esc(err.message||'galat')+').';
        offline(q,L,Wk,b);b.insertAdjacentHTML('afterbegin',`<p class="noc" style="margin:0 0 6px">${msg} Berikut hasil dari materi lokal.</p>`)}
    }
    $$('.tycite',b).forEach(s=>{s.style.cursor='pointer';s.onclick=()=>{const d=$('details',b);if(d)d.open=true}});
    busy=false;ti.disabled=ts.disabled=false;ti.focus();ch.scrollTop=ch.scrollHeight;
  }
  $('#tyf').onsubmit=e=>{e.preventDefault();const q=ti.value.trim();if(!q)return;ti.value='';ask(q)};
  $$('#tysug button').forEach(b=>b.onclick=()=>ask(b.textContent));
  $$('#tymd [data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('#tymd [data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const gb=$('#tygl');gb.onclick=()=>{global=!global;gb.setAttribute('aria-pressed',global)};
  $('#tynew').onclick=()=>{if(busy&&ctrl)ctrl.abort();hist=[];ch.innerHTML='';$('#tysug').hidden=false};
  $('#tyks').onclick=()=>{tySet(TY_KEY,$('#tyk').value.trim());tySet(TY_MODEL,$('#tymo').value);showEng();eng.insertAdjacentHTML('beforeend',' <b class="okc">Tersimpan.</b>')};
  $('#tykd').onclick=()=>{tySet(TY_KEY,'');$('#tyk').value='';showEng()};
  cleanup=()=>{ctrl&&ctrl.abort();removeEventListener('online',on);removeEventListener('offline',on)};
}

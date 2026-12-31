/* ====== ALAT KATA: pemenggal suku kata, mesin imbuhan, pemeriksa rima, pemeriksa tulisan ====== */
const VOK='aiueoé';
/* pemenggalan menurut bunyi. Akhiran tidak dikenali, jadi makanan menjadi ma-ka-nan (bunyi), bukan ma-kan-an (tulisan). */
const DUA_BUNYI=new Set(['lain','main','kain','air','laut','daun','kuil','namai','lalui','baik','naik','saing','haus','tahu','jauh','maut','paus','sauh','taut','kait','jait','pais','raih','bait','gaib','niat']);
function sukuKata(w){w=w.toLowerCase().replace(/[^a-zé-]/g,'');if(!w)return[];if(w.includes('-'))return w.split('-').flatMap(sukuKata);
  const T=[];for(let i=0;i<w.length;i++){const d=w.slice(i,i+2);if(/^(ng|ny|sy|kh)$/.test(d)){T.push(d);i++}else T.push(w[i])}
  /* diftong: di akhir kata, atau sebelum satu konsonan yang diikuti vokal */
  const P=[];for(let i=0;i<T.length;i++){const d=T[i]+(T[i+1]||'');const isK=x=>x&&!VOK.includes(x);
    if(/^(ai|au|oi|ei)$/.test(d)&&!DUA_BUNYI.has(w)&&(i+2===T.length||(isK(T[i+2])&&T[i+3]&&VOK.includes(T[i+3])))&&i>0){P.push(d);i++}else P.push(T[i])}
  const isV=x=>/^[aiueoé]/.test(x),S=[];let cur='';const V=P.map(isV);
  for(let i=0;i<P.length;i++){cur+=P[i];if(!V[i])continue;let j=i+1;while(j<P.length&&!V[j])j++;const k=j-i-1;if(j>=P.length){cur+=P.slice(i+1).join('');break}
    let ambil=k<=1?0:k===2?1:k===3?(/^[lrw]$/.test(P[j-1])?1:2):2;for(let a=0;a<ambil;a++)cur+=P[i+1+a];S.push(cur);cur='';i+=ambil}
  if(cur)S.push(cur);return S.length?S:[w]}
const hitungSuku=b=>(String(b).match(/[A-Za-zé]+(?:-[A-Za-zé]+)*/g)||[]).reduce((a,w)=>a+sukuKata(w).length,0);
/* bunyi akhir untuk rima: vokal terakhir dan sesudahnya; huruf hidup ganda dihitung */
const bunyiAkhir=b=>{const w=(String(b).toLowerCase().match(/[a-zé]+/g)||[]).pop();if(!w)return'';const s=sukuKata(w),x=s[s.length-1];const m=x.match(/(ai|au|oi|ei|[aiueoé])[^aiueoé]*$/);return m?m[0]:x};
const konsAkhir=b=>{const w=(String(b).toLowerCase().match(/[a-zé]+/g)||[]).pop();if(!w)return'';const s=sukuKata(w);return s[s.length-1]};

/* mesin imbuhan: mengembalikan {j:kata jadi, a:alasan} */
const KHUSUS={'me:punya':['mempunyai','bentuk khusus: <i>punya</i> tidak luluh dan memakai akhiran -i'],'pe:ajar':['pengajar','<i>pengajar</i> orang yang mengajar; <i>pelajar</i> orang yang belajar, dari ber- + ajar'],'ber:ajar':['belajar','bentuk khusus: ber- + ajar menjadi bel-']};
function imbuh(aw,d){d=d.toLowerCase().trim().replace(/[^a-z-]/g,'');if(!d)return null;const K=KHUSUS[aw+':'+d];if(K)return{j:K[0],a:K[1]};const h=d[0],h2=d.slice(0,2),sk=sukuKata(d),gugus=/^(pr|tr|kr|sr|pl|kl|gl|bl|br|dr|gr|fl|st|sp|sk|str|spr|ps)/.test(d);
  if(aw==='me'||aw==='pe'){const n=aw==='me'?'mem':'pem',P=aw;
    if(sk.length===1&&!/^(l|m|n|r|w|y)/.test(d)||(sk.length===1&&/^[lr]/.test(d)))return{j:P+'nge'+d,a:`<i>${d}</i> hanya satu suku kata, jadi awalannya menjadi <b>${P}nge-</b>`};
    if(/^(ng|ny)/.test(h2)||/^[lmnrwy]/.test(h))return{j:P+d,a:`huruf awal <b>${/^(ng|ny)/.test(h2)?h2:h}</b> tidak mengubah awalan, tetap <b>${P}-</b>`};
    if(gugus&&/^[ptks]/.test(h))return{j:P+({p:'m',t:'n',k:'ng',s:'n'})[h]+d,a:`diawali gugus konsonan <b>${d.match(/^[^aiueo]+/)[0]}</b>, jadi huruf <b>${h}</b> tidak luluh`};
    if(h==='p')return{j:n+d.slice(1),a:'huruf <b>p</b> luluh menjadi <b>m</b>'};if(h==='t')return{j:P+'n'+d.slice(1),a:'huruf <b>t</b> luluh menjadi <b>n</b>'};
    if(h2==='sy')return{j:P+'n'+d,a:'<b>sy</b> tidak luluh, awalannya menjadi <b>'+P+'n-</b>'};if(h==='s')return{j:P+'ny'+d.slice(1),a:'huruf <b>s</b> luluh menjadi <b>ny</b>'};
    if(h2==='kh')return{j:P+'ng'+d,a:'<b>kh</b> tidak luluh'};if(h==='k')return{j:P+'ng'+d.slice(1),a:'huruf <b>k</b> luluh menjadi <b>ng</b>'};
    if(/[bfv]/.test(h))return{j:n+d,a:`di depan huruf <b>${h}</b>, awalannya menjadi <b>${n}-</b>`};if(/[cdjz]/.test(h))return{j:P+'n'+d,a:`di depan huruf <b>${h}</b>, awalannya menjadi <b>${P}n-</b>`};
    return{j:P+'ng'+d,a:`di depan ${VOK.includes(h)?'huruf vokal':'huruf <b>'+h+'</b>'}, awalannya menjadi <b>${P}ng-</b>`}}
  if(aw==='ber'||aw==='ter'){const s=aw.slice(0,2);if(h==='r')return{j:s+d,a:`kata dasarnya diawali <b>r</b>, jadi satu huruf r hilang`};if(aw==='ber'&&sk[0]&&/er$/.test(sk[0])&&sk.length>1)return{j:'be'+d,a:`suku kata pertamanya <b>${sk[0]}</b> berakhir <i>er</i>, jadi awalannya menjadi <b>be-</b>`};return{j:aw+d,a:`awalan <b>${aw}-</b> tidak mengubah kata dasar`}}
  return{j:aw+d,a:`awalan <b>${aw}-</b> ditulis serangkai dan tidak mengubah kata dasar`}}

/* ---- pemeriksa tulisan: menandai yang perlu ditinjau, bukan menggantikan guru ---- */
const DIKERJA='makan minum tulis baca ambil buat bawa beli jual cuci masak lihat dengar tanam pakai simpan buka tutup tolong ajar kirim terima bagi pilih potong sapu siram bangun hapus gunakan lakukan berikan bicarakan jelaskan sampaikan kerjakan kumpulkan laksanakan adakan sediakan tentukan'.split(' ');
const TEMPAT='rumah sekolah kelas pasar kantor kamar jalan desa kota taman sawah pantai sungai hutan masjid lapangan perpustakaan kantin dapur halaman kebun sana sini situ mana atas bawah dalam luar depan belakang samping antara tengah sebelah pinggir'.split(' ');
const SINGKAT={tapi:'tetapi',yg:'yang',dgn:'dengan',utk:'untuk',krn:'karena',tdk:'tidak',tp:'tetapi',sdh:'sudah',blm:'belum',jg:'juga',dr:'dari',pd:'pada',sy:'saya',bs:'bisa',jd:'jadi',org:'orang',klo:'kalau',kalo:'kalau',gak:'tidak',nggak:'tidak',ga:'tidak',ngga:'tidak',enggak:'tidak',gimana:'bagaimana',kayak:'seperti',banget:'sangat',udah:'sudah',aja:'saja',gue:'saya',lo:'kamu',lu:'kamu',bikin:'membuat',ngomong:'berbicara',pengen:'ingin',gitu:'begitu',kasih:null,sampe:'sampai',cuman:'hanya',dapet:'dapat',makasih:'terima kasih',kenapa:null};
const NAMA='indonesia jakarta bandung surabaya bogor yogyakarta makassar jawa sumatra kalimantan sulawesi papua bali lombok maluku aceh islam kristen katolik hindu buddha alquran senin selasa rabu kamis jumat sabtu januari februari april mei juni juli agustus september oktober november desember ramadan idulfitri'.split(' ');
const BOROS=[[/\badalah merupakan\b/gi,'adalah','<i>adalah</i> dan <i>merupakan</i> searti, pilih satu'],[/\bagar supaya\b/gi,'agar','<i>agar</i> dan <i>supaya</i> searti, pilih satu'],[/\bdemi untuk\b/gi,'demi','<i>demi</i> dan <i>untuk</i> searti, pilih satu'],[/\bseperti misalnya\b/gi,'misalnya','pilih satu'],[/\bsangat ([a-z]+) sekali\b/gi,(m,a)=>'sangat '+a,'<i>sangat</i> dan <i>sekali</i> searti, pilih satu'],[/\bpara ([a-z]+)-\1\b/gi,(m,a)=>'para '+a,'<i>para</i> sudah bermakna jamak'],[/\bnaik ke atas\b/gi,'naik','naik pasti ke atas'],[/\bturun ke bawah\b/gi,'turun','turun pasti ke bawah'],[/\bmaju ke depan\b/gi,'maju','maju pasti ke depan'],[/\bmundur ke belakang\b/gi,'mundur','mundur pasti ke belakang'],[/\bbagi (?:semua |para )?([a-z]+) yang ingin ([a-z]+) diharapkan\b/gi,(m,a,b)=>a+' yang ingin '+b+' diharapkan','kata <i>bagi</i> membuat subjeknya kabur'],[/\bhanya ([a-z]+) saja\b/gi,(m,a)=>'hanya '+a,'<i>hanya</i> dan <i>saja</i> searti, pilih satu'],[/\bsaling ([a-z]+)-[a-z]+an\b/gi,null,'<i>saling</i> dan kata ulang sama-sama bermakna berbalasan, pilih satu']];
let _BM=null;const bakuMap=()=>{if(_BM)return _BM;_BM=new Map();BAKU.forEach(([b,t])=>String(t).split(/[,/]/).forEach(x=>_BM.set(x.trim().toLowerCase(),b)));PISAH.forEach(([b,t])=>_BM.set(t.toLowerCase(),b));TEMPAT.forEach(x=>{_BM.set('di'+x,'di '+x);if(x!=='luar')_BM.set('ke'+x,'ke '+x)});'indonesia jakarta bandung surabaya bogor yogyakarta medan makassar jawa sumatra kalimantan sulawesi papua bali lombok maluku aceh'.split(' ').forEach(x=>{const N=x[0].toUpperCase()+x.slice(1);_BM.set('di'+x,'di '+N);_BM.set('ke'+x,'ke '+N)});return _BM};
let _AK=null;const samaKap=(asal,g,i)=>/^[A-Z]/.test(asal)||(_AK&&_AK.has(i))?g[0].toUpperCase()+g.slice(1):g;
/* hasil: [{i,p,k,s,a,j}] posisi, panjang, kata, saran, alasan, jenis */
function periksaTulisan(t){const L=[],add=(i,p,s,a,j)=>{if(!L.some(x=>i<x.i+x.p&&x.i<i+p))L.push({i,p,k:t.slice(i,i+p),s,a,j})};let m;const M=bakuMap();_AK=new Set;const K0=/(^|[.!?]["”']?\s+|\n\s*)(["“']?)(?=[a-zA-Z])/g;while(m=K0.exec(t)){_AK.add(m.index+m[0].length);if(!m[0])K0.lastIndex++}
  BOROS.forEach(([r,g,a])=>{r.lastIndex=0;while(m=r.exec(t)){const s=g===null?null:typeof g==='function'?g(m[0],m[1],m[2]):g;add(m.index,m[0].length,s?samaKap(m[0],s,m.index):null,a,'Hemat kata')}});
  const W=/[A-Za-zÀ-ÿ]+(?:-[A-Za-z]+)*/g;const kata=[];while(m=W.exec(t))kata.push([m[0],m.index]);
  kata.forEach(([w,i],n)=>{const l=w.toLowerCase(),nx=kata[n+1],rapat=nx&&t.slice(i+w.length,nx[1])===' ';
    if(M.has(l))add(i,w.length,samaKap(w,M.get(l),i),/ /.test(M.get(l))?'ditulis terpisah':'bentuk bakunya','Kata baku');
    else if(SINGKAT[l]&&!(w==='LO'||w==='BS'))add(i,w.length,samaKap(w,SINGKAT[l],i),'singkatan atau ragam percakapan, hindari di tulisan resmi','Ragam');
    else if((l==='di')&&rapat&&DIKERJA.includes(nx[0].toLowerCase()))add(i,w.length+1+nx[0].length,samaKap(w,'di'+nx[0].toLowerCase(),i),'<i>di-</i> sebagai awalan kata kerja ditulis serangkai','Penulisan kata');
    else if(NAMA.includes(l)&&w===l&&!(n&&/^(gula|pisang|asam|kacang|jeruk|garam|kunci|kucing|ayam|sambal|talas)$/i.test(kata[n-1][0])))add(i,w.length,w[0].toUpperCase()+w.slice(1),'nama diri diawali huruf kapital','Huruf kapital');
    if(nx&&rapat&&nx[0].toLowerCase()===l&&l.length>1)add(i,w.length*2+1,w,'kata yang sama tertulis dua kali','Pengulangan')});
  const K=/(^|[.!?]["”']?\s+|\n\s*)(["“']?)([a-z])/g;while(m=K.exec(t)){const i=m.index+m[1].length+m[2].length;add(i,1,m[3].toUpperCase(),'awal kalimat diawali huruf kapital','Huruf kapital')}
  const sp=/ +([,.!?;:])/g;while(m=sp.exec(t))add(m.index,m[0].length,m[1]+(/[A-Za-z]/.test(t[m.index+m[0].length]||'')?' ':''),'tanda baca menempel pada kata di depannya','Tanda baca');
  const ns=/([,;!?])(?=[A-Za-z])/g;while(m=ns.exec(t))add(m.index,1,m[1]+' ','beri spasi setelah tanda baca','Tanda baca');
  const dt=/([a-z]{2})\.(?=[A-Z][a-z])/g;while(m=dt.exec(t))add(m.index+2,1,'. ','beri spasi setelah titik','Tanda baca');
  const ds=/([^ \n]) {2,}(?=[^ \n])/g;while(m=ds.exec(t))add(m.index+1,m[0].length-1,' ','spasi ganda','Spasi');
  const kj=/([a-z]) (tetapi|sedangkan|melainkan)\b/g;while(m=kj.exec(t))add(m.index+1,1+m[2].length,', '+m[2],'sebelum <i>'+m[2]+'</i> dipakai tanda koma','Tanda baca');
  const ka=/(^|[.!?]\s+|\n)(Selain itu|Namun|Oleh karena itu|Oleh sebab itu|Akan tetapi|Dengan demikian|Meskipun demikian|Sebaliknya|Akibatnya|Jadi|Setelah itu|Kemudian itu)(?= [a-zA-Z])/g;while(m=ka.exec(t))add(m.index+m[1].length,m[2].length,m[2]+',','setelah kata hubung antarkalimat dipakai tanda koma','Tanda baca');
  const tr=t.replace(/\s+$/,'');if(tr&&/[A-Za-z0-9]$/.test(tr)&&kata.length>3)add(tr.length-1,1,tr.slice(-1)+'.','kalimat terakhir belum diberi tanda akhir','Tanda baca');
  return L.sort((a,b)=>a.i-b.i)}
const terapkan=(t,L)=>{let o='',p=0;L.forEach(x=>{if(x.s===null)return;o+=t.slice(p,x.i)+x.s;p=x.i+x.p});return o+t.slice(p)};
const pecahKalimat=t=>t.replace(/\n+/g,' ').split(/(?<=[.!?]["”]?)\s+(?=["“]?[A-Z0-9])/).map(x=>x.trim()).filter(Boolean);
function statTulisan(t){const k=(t.match(/[A-Za-zÀ-ÿ]+(?:-[A-Za-z]+)*/g)||[]),s=pecahKalimat(t),p=t.split(/\n\s*\n|\n/).filter(x=>x.trim()),pj=s.map(x=>(x.match(/[A-Za-zÀ-ÿ]+(?:-[A-Za-z]+)*/g)||[]).length),fr={};k.forEach(w=>{w=w.toLowerCase();if(w.length>3)fr[w]=(fr[w]||0)+1});
  return{kata:k.length,kal:s.length,par:p.length,rata:s.length?k.length/s.length:0,panjang:s.filter((x,i)=>pj[i]>25),sering:Object.entries(fr).filter(([w,n])=>n>=4&&!/^(yang|dengan|untuk|dari|pada|adalah|karena|dalam|akan|kami|kita|saya|juga|tidak)$/.test(w)).sort((a,b)=>b[1]-a[1]).slice(0,4)}}
/* tampilan bersama: kotak hasil periksa */
function hasilPeriksa(box,t,pakai){const L=periksaTulisan(t),s=statTulisan(t);let h='',p=0;L.forEach((x,n)=>{h+=esc(t.slice(p,x.i))+`<mark class="tnd" title="${esc(x.a.replace(/<[^>]+>/g,''))}">${esc(x.k)||'&nbsp;'}</mark><sup>${n+1}</sup>`;p=x.i+x.p});h+=esc(t.slice(p));
  box.innerHTML=!t.trim()?'<p class="muted">Tulis dulu teksnya.</p>':`<div class="stats"><div><span class="eyebrow">Kata</span><b>${s.kata}</b></div><div><span class="eyebrow">Kalimat</span><b>${s.kal}</b></div><div><span class="eyebrow">Paragraf</span><b>${s.par}</b></div><div><span class="eyebrow">Kata per kalimat</span><b>${n2(s.rata,1)}</b></div><div><span class="eyebrow">Perlu ditinjau</span><b>${L.length}</b></div></div>
  ${L.length?`<div class="bacaan" style="white-space:pre-wrap">${h}</div><ol class="tndl">${L.map(x=>`<li><b>${x.j}.</b> <s>${esc(x.k.trim()||'spasi')}</s>${x.s===null?'':` menjadi <b>${esc(x.s)}</b>`}: ${x.a}.</li>`).join('')}</ol>${pakai?'<button class="btn sm" data-pk>Terapkan semua saran</button>':''}`:'<p class="okc"><b>Tidak ada yang tertangkap pemeriksa.</b></p>'}
  ${s.panjang.length?`<p><b>Kalimat panjang (lebih dari 25 kata):</b> ${s.panjang.map(x=>'"'+esc(x.slice(0,70))+(x.length>70?'…':'')+'"').join('; ')}. Coba pecah menjadi dua.</p>`:''}${s.sering.length?`<p><b>Kata yang sering berulang:</b> ${s.sering.map(([w,n])=>`${esc(w)} (${n})`).join(', ')}. Cari sinonimnya kalau terasa menjemukan.</p>`:''}
  <p class="note">Pemeriksa ini memakai daftar kata dan pola, jadi tidak menangkap semua kesalahan dan kadang keliru menandai. Keputusan akhir ada padamu dan gurumu.</p>`;
  const b=$('[data-pk]',box);if(b)b.onclick=()=>pakai(terapkan(t,L));return L}

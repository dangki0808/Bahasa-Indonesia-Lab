/* ====== KATA CEPAT: pilih jawaban secepat mungkin ====== */
const kcP=(A,q)=>r=>{const x=r.pick(A);return[q(x),x[1],r.sh([...new Set(A.map(y=>y[1]))].filter(y=>y!==x[1])).slice(0,3)]};
/* dua pilihan: baku atau tidak, terpisah atau serangkai */
const kc2=(A,q)=>r=>{const x=r.pick(A);return[q(x),x[0],[x[1]]]};
const KC={
 baku:['Kata baku',kc2(BAKU,()=>'Mana yang baku?')],
 pisah:['Penulisan kata',kc2(PISAH,()=>'Mana penulisan yang benar?')],
 sin:['Sinonim',kcP(SIN,x=>`Sinonim <b>${x[0]}</b>`)],
 sin2:['Sinonim tingkat SMA',kcP(SIN2,x=>`Sinonim <b>${x[0]}</b>`)],
 ant:['Antonim',r=>kcP(r.f()<.5?ANT:ANT2,x=>`Antonim <b>${x[0]}</b>`)(r)],
 imb:['Awalan me-',r=>{const x=r.pick(IMB.filter(x=>x[0]!=='warna')),d=x[0];const s=['me'+d,'mem'+d,'men'+d,'meng'+d,'meny'+d,'mem'+d.slice(1),'meng'+d.slice(1)].filter(y=>y!==x[1]);return[`me- + <b>${d}</b>`,x[1],r.sh([...new Set(s)]).slice(0,3)]}],
 ung:['Ungkapan',kcP(UNG,x=>`Arti <b>${x[0]}</b>`)],
 peri:['Peribahasa',kcP(PERI,x=>`<b>${x[0]}</b>`)],
 maj:['Majas',r=>{const ks=Object.keys(MAJ),k=r.pick(ks);return[r.pick(MAJ[k]),k,r.sh(ks.filter(x=>x!==k)).slice(0,3)]}],
 ser:['Asal kata serapan',r=>{const x=r.pick(SER),L=[...new Set(SER.map(y=>y[1]))];return[`Asal kata <b>${x[0]}</b>`,x[1],r.sh(L.filter(y=>y!==x[1])).slice(0,3)]}]};
const KK=Object.keys(KC);
const kS=()=>S.kc||(S.kc={best:{},daily:{}});let KM={mode:'n10'};
const kcStreak=()=>{const st=kS().daily;let n=0;const d=new Date();if(!st[dISO(d)])d.setDate(d.getDate()-1);while(st[dISO(d)]){n++;d.setDate(d.getDate()-1)}return n};
function viewCepat(){const st=kS(),dn=st.daily[dISO()];
  app.innerHTML=`<p class="eyebrow">Otomatiskan kosakata dan ejaan</p><h1>Kata Cepat</h1><p class="lead muted" style="max-width:64ch">Kata baku, imbuhan, dan makna yang sudah otomatis membuat pikiranmu bebas untuk isi tulisan. Pilih jawabannya secepat mungkin, tetapi tetap tepat. Di laptop, tekan angka 1 sampai 4.</p>
  <div class="grid g2 section"><div class="card"><p class="eyebrow">Latihan harian</p><h3 style="margin:4px 0">10 soal campuran hari ini</h3><p class="muted">Soalnya sama sepanjang hari. Runtunan: <b>${kcStreak()} hari</b>.</p>${dn?`<p>Hasil hari ini: <b>${dn.c}/10</b> dalam ${n2(dn.s,1)} detik</p>`:''}<a class="btn primary" href="#cepat-harian">${dn?'Ulangi':'Mulai'} latihan harian</a></div>
  <div class="card"><p class="eyebrow">Mode</p><div class="row" style="gap:6px;margin:8px 0">${[['n10','10 soal'],['n20','20 soal'],['s60','Sprint 60 detik']].map(([k,l])=>`<button class="chip" data-hm="${k}" aria-pressed="${k===KM.mode}">${l}</button>`).join('')}</div><p class="muted">Rekor disimpan per topik. Skor sprint adalah banyak jawaban benar dalam satu menit.</p><a class="btn" href="#cepat-campur">Campur semua topik</a></div></div>
  <section class="section"><h2>Pilih topik</h2><div class="grid g3" style="margin-top:12px">${KK.map(k=>{const b=st.best[k],e=KC[k][1](RG(mkRng('ex'+k)));return`<a class="card modcard" href="#cepat-${k}"><h3>${KC[k][0]}</h3><span class="muted">${e[0]}${e[2].length===1?` <i>${[e[1],e[2][0]].sort().join(' / ')}</i>`:''}</span>${b?`<span class="tag c34" style="align-self:flex-start">${n2(b.r,1)} soal/menit · ${b.a}%</span>`:'<span class="tag" style="align-self:flex-start">belum ada rekor</span>'}</a>`}).join('')}</div></section>`;
  $$('[data-hm]').forEach(b=>b.onclick=()=>{KM.mode=b.dataset.hm;$$('[data-hm]').forEach(x=>x.setAttribute('aria-pressed',x===b))})}
function viewCepatRun(k){const daily=k==='harian',mix=daily||k==='campur';if(!mix&&!KC[k]){location.hash='cepat';return}
  const mode=daily?'n10':KM.mode,N=mode==='n10'?10:mode==='n20'?20:999,r=RG(mkRng(daily?'kc'+dISO():rseed()));for(let i=0;i<4;i++)r.f();
  const seen=new Set,mk=()=>{for(let z=0;z<40;z++){const q=KC[mix?r.pick(KK):k][1](r),id=q[0]+q[1];if(seen.has(id)&&z<39)continue;seen.add(id);if(seen.size>18)seen.delete([...seen][0]);return q}};
  let q,ord,i=0,c=0,t0=null,iv=null,end=false,kunci=false,miss=[];const name=daily?'Latihan harian':mix?'Campuran':KC[k][0];
  app.innerHTML=`<p class="bc"><a href="#cepat">Kata Cepat</a> / ${name}</p><div class="card hc section"><div class="row" style="justify-content:space-between"><span class="mono" id="hp"></span><span class="mono" id="ht">0 detik</span></div><div class="hcq kcq" id="hq" aria-live="polite"></div><div id="ho" class="kco"></div><p id="hb" class="hcfb" aria-live="polite">Waktu mulai saat kamu menjawab soal pertama.</p></div>`;
  const tm=()=>t0?(Date.now()-t0)/1000:0;
  const nx=()=>{q=mk();ord=r.sh([q[1],...q[2]]);kunci=false;$('#hq').innerHTML=q[0];$('#ho').innerHTML=ord.map((o,j)=>`<button class="opt" data-j="${j}"><span class="k">${j+1}</span><span>${o}</span></button>`).join('');$('#hp').textContent=mode==='s60'?`Benar ${c}`:`Soal ${i+1} dari ${N}`;$$('#ho .opt').forEach(b=>b.onclick=()=>jawab(+b.dataset.j))};
  const fin=()=>{end=true;clearInterval(iv);const s=mode==='s60'?60:Math.max(.1,tm()),rate=c/s*60,a=i?Math.round(100*c/i):0,st=kS();let rec=false;if(daily){const o=st.daily[dISO()];if(!o||c>o.c||(c===o.c&&s<o.s))st.daily[dISO()]={c,s}}else if(!mix&&a>=80){const o=st.best[k];if(!o||rate>o.r){st.best[k]={r:rate,a,d:dISO()};rec=true}}S.day[dISO()]=(S.day[dISO()]||0)+Math.floor(c/5);save();
    app.innerHTML=`<p class="bc"><a href="#cepat">Kata Cepat</a> / ${name}</p><div class="card section"><h1>${c} benar dari ${i}</h1><div class="stats section"><div><span class="eyebrow">Kecepatan</span><b>${n2(rate,1)}</b> soal/menit</div><div><span class="eyebrow">Ketepatan</span><b>${a}%</b></div><div><span class="eyebrow">Waktu</span><b>${n2(s,1)}</b> detik</div></div><p>${rec?'<b class="okc">Rekor baru.</b> ':''}${a<80?'Pelan dulu. Rekor hanya dicatat kalau ketepatan minimal 80%.':'Tepat. Ulangi beberapa hari sampai terasa otomatis.'}</p>${miss.length?`<h3>Yang perlu diingat</h3><ul>${miss.map(m=>`<li>${m[0]} → <b>${m[1]}</b></li>`).join('')}</ul>`:''}<p class="note">Setiap 5 jawaban benar dihitung sebagai 1 soal di target harian.</p><div class="row"><button class="btn primary" id="ha">Ulangi</button><a class="btn" href="#cepat">Pilih topik lain</a></div></div>`;$('#ha').onclick=()=>viewCepatRun(k)};
  const jawab=j=>{if(end||kunci||!ord[j])return;kunci=true;if(!t0){t0=Date.now();iv=setInterval(()=>{const s=tm();if(mode==='s60'&&s>=60){if(!end)fin();return}const e=$('#ht');if(e)e.textContent=mode==='s60'?`${Math.ceil(60-s)} detik lagi`:`${Math.floor(s)} detik`},200)}
    const ok=ord[j]===q[1];i++;if(ok)c++;else miss.push(q);$$('#ho .opt').forEach((b,z)=>{b.disabled=true;if(ord[z]===q[1])b.classList.add('correct');else if(z===j)b.classList.add('wrong')});$('#hb').innerHTML=ok?'<b class="okc">Benar</b>':`<b class="noc">Belum.</b> Jawabannya <b>${q[1]}</b>`;setTimeout(()=>{if(end||!$('#hq'))return;if(i>=N)fin();else nx()},ok?320:1100)};
  const key=e=>{const j='1234'.indexOf(e.key);if(j>=0&&e.key)jawab(j)};document.addEventListener('keydown',key);cleanup=()=>{end=true;clearInterval(iv);document.removeEventListener('keydown',key)};nx()}

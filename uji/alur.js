const W=+process.argv[2]||1280;require('./base')(W,async(p,go)=>{
const ok=(n,c,x)=>console.log(c?'ok  ':'GAGAL',n,x===undefined?'':JSON.stringify(x));const T=()=>p.evaluate(()=>app.innerText);
const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{const o=periksa;periksa=function(q,z){window.__last=q;return o(q,z)}});
const jawab=async b=>{const inp=await p.$('.qcard .isin');if(inp){await inp.fill(b?await ev(()=>plain(window.__last.o[window.__last.a||0])):'zzz');await p.click('.qcard [data-p]')}else{await p.click(b?'.qcard .opt[data-o="0"]':'.qcard .opt[data-o="1"]');await p.click('.qcard [data-p]')}};
const lanjut=()=>ev(()=>{const b=[...document.querySelectorAll('button')].filter(b=>/Soal berikutnya|Lihat hasil/.test(b.textContent)).pop();if(!b)throw new Error('tidak ada lanjut');b.click()});
// modul ajar
await go('ajar-n10-lembar');await p.fill('[data-k="2"]','Pergi ke pasar membeli ketan\nKetan dibawa dalam peti\nRajin belajar setiap kesempatan\nAgar tercapai cita di hati');await p.fill('[data-k="0"]','saya pergi kepasar');await p.click('#ajc');ok('lembar diperiksa',/ke pasar/.test(await p.innerText('#ajh')));
await go('ajar');await p.click('[data-s="Genap"]');ok('kartu tersimpan 2/3',/Lembar kerja 2\/3/i.test(await T()));await p.fill('#ajq','pantun');ok('cari pantun',(await p.$$('#ajl .modcard')).length>=1);
await go('ajar-g1-latihan');await p.click('#ajg');let n=0;while(await p.$('.qcard')){if(n===3)await jawab(false);await jawab(true);await lanjut();n++}ok('latihan 8 soal',n===8,await p.innerText('.score'));ok('ditandai selesai',await ev(()=>S.drafts.ajdg1)===1);
await go('ajar-n10-guru');const nr=(await p.$$('#ajrs option')).length;await p.selectOption('#ajrs',{index:nr-1});for(const f of await p.$$('#ajrb fieldset'))await (await f.$('input')).check();ok('rubrik maksimal 100',/Nilai 100/.test(await p.innerText('#ajn')),nr);
const rb=await ev(()=>AJAR.map(a=>[a.id,ajRubrik(RPP[a.i]).length]));ok('rubrik terbaca',rb.every(x=>x[1]>0),rb.filter(x=>!x[1]));
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#ajw')]);ok('unduh RPP',/\.doc$/.test(dl.suggestedFilename()),dl.suggestedFilename());
// bacaan
await go('baca-cerpen');while(await p.$('#bcq .opt:not([disabled])')){await ev(()=>{const c=[...document.querySelectorAll('#bcq .qcard')].pop(),k=[...document.querySelectorAll('#bcq .qcard')].length-1;const j=BC.cerpen.s[k][2].findIndex(o=>o[1]);c.querySelector(`[data-j="${j}"]`).click()})}ok('bacaan selesai',/5 dari 5/.test(await T()));
// menulis
await go('tulis-narasi');await p.fill('[data-tb="0"]','kemarin saya pergi kebandung.  aku senang sekali');await p.click('#tup');ok('tulis diperiksa',/ke Bandung|ke bandung/.test(await p.innerText('#tuh')));await go('tulis');await p.fill('#tb','saya beli apotik dirumah sakit');await p.click('#tbp');await p.click('[data-pk]');ok('terapkan',true,await p.inputValue('#tb'));
// tanya
await go('tanya');await p.click('#tygl');for(const q of ['Apa beda fakta dan opini?','baku dari apotik','me- + sapu','sinonim cerdas','arti kambing hitam','periksa: kemarin saya pergi kebandung dengan ibu','Bagaimana menemukan ide pokok?','suku kata khatulistiwa','penulisan dirumah yang benar']){await p.fill('#tyi',q);await p.click('#tys');await p.waitForTimeout(120);const t=await ev(()=>[...document.querySelectorAll('.bubble.them')].pop().innerText);console.log('   ?',q,'→',t.replace(/\s+/g,' ').slice(0,230))}
// kata cepat
for(const k of await ev(()=>KK)){await go('cepat-'+k);let i=0;while(i<12&&await p.$('.kco .opt:not([disabled])')){await p.click('.kco .opt');await p.waitForTimeout(20);i++;const b=await ev(()=>{const b=[...app.querySelectorAll('button')].find(b=>/Lanjut|Berikut/.test(b.textContent)&&b.offsetParent);b&&b.click();return!!b});await p.waitForTimeout(b?20:1200)}if(i<1)ok('cepat '+k,false,i);if(k==='baku')ok('cepat baku',i>=10,(await T()).slice(0,200))
 if(k==='pisah')break}
// lab: sentuh semua kendali
for(const l of await ev(()=>LABS.map(l=>l.id))){await go('lab-'+l);const c=await ev(async()=>{const B=$('#lbox');let n=0;const s=ms=>new Promise(r=>setTimeout(r,ms));for(let k=0;k<6;k++){for(const e of [...B.querySelectorAll('select')]){if(!e.isConnected)continue;e.selectedIndex=(e.selectedIndex+1)%e.options.length;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));n++}
  for(const e of [...B.querySelectorAll('input[type=range]')]){e.value=k%2?e.max:e.min;e.dispatchEvent(new Event('input',{bubbles:true}));n++}for(const b of [...B.querySelectorAll('button:not([disabled])')]){if(!b.isConnected)continue;b.click();n++;if(n>150)break}await s(5)}for(const e of [...B.querySelectorAll('input[type=text],textarea')]){for(const v of ['','khatulistiwa indah','a','123 !!','Pergi ke pasar\nbeli ketan']){if(!e.isConnected)continue;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));n++}}return[n,B.innerText.length,/undefined|NaN|\[object/.test(B.innerText),labDone(LAB[l=location.hash.slice(5)])]});ok('lab '+l,c[0]>0&&c[1]>50&&!c[2],c)}
// kelas
await go('kelas-guru');console.log((await T()).slice(0,300).replace(/\n+/g,' | '));
// cbt
await go('cbt');console.log((await T()).slice(0,400).replace(/\n+/g,' | '));
});

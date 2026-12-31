// uji semua pola soal: node soal.js
const fs=require('fs'),path=require('path'),S=path.join(__dirname,'../src/');
const fl=['data.js','g0.js','b1.js','b2.js','b3.js','b4.js','b5.js','b6.js','b7.js'].filter(f=>fs.existsSync(S+f));
const src=fl.map(f=>fs.readFileSync(S+f,'utf8')).join('\n');
const ctx={};new Function('ctx',src+';Object.assign(ctx,{MODS,GEN,genQ,_SKB})')(ctx);
const {MODS,GEN,genQ,_SKB}=ctx;let bad=0,tot=0,pol=0;
for(const m of MODS){const G=GEN[m.id]||[];const lv=new Set();const per={};pol+=G.length;
 for(const f of ['id','th','jen','t','d','pra','vid','obj','story','core','deep','ex','tan','high','trap','mn','gate'])if(m[f]==null){console.log('KURANG',m.id,f);bad++}
 for(const p of m.pra)if(!MODS.some(x=>x.id===p)){console.log('PRA?',m.id,p);bad++}
 G.forEach((g,i)=>{lv.add(g.l);const set=new Set();let gagal=0;
  for(let s=1;s<=160;s++){let q;try{q=genQ(m.id,i,s)}catch(e){console.log('ERR',m.id,i,g.nama||g.n,e.message);bad++;break}
   if(!q){gagal++;continue}
   const o=q.o||q.opt;if(!o||o.length<4||new Set(o.map(String)).size!==o.length||/undefined|NaN/.test(JSON.stringify(q))){console.log('OPSI',m.id,i,s,JSON.stringify(q).slice(0,300));bad++;break}
   set.add(q.q+'|'+[...o].map(String).sort()[0]+'|'+(q.a!=null?o[q.a]:''))}
  per[i]=set.size;tot+=set.size;if(gagal>40)console.log('BANYAK GAGAL',m.id,i,gagal)});
 if(![1,2,3].every(l=>lv.has(l))){console.log('LEVEL',m.id,[...lv]);bad++}
 console.log(m.id.padEnd(12),G.length,Object.values(per).join(' '))}
console.log('bab',MODS.length,'pola',pol,'butir berbeda≥',tot,'masalah',bad);

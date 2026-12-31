/* ====== KETERAMPILAN: dibuat dari sk() di berkas bab; id = bab.urutan. Jangan ubah urutannya, kode kelas dan progres bergantung padanya. ====== */
const SK=[];{const c={};_SKB.forEach(s=>{const n=c[s.t]=(c[s.t]||0)+1;SK.push({id:s.t+'.'+(n-1),t:s.t,n:s.n,h:s.h,g:s.g})})}
const SKM=Object.fromEntries(SK.map(s=>[s.id,s])),SKQ={};
SK.forEach(s=>s.g.forEach(i=>SKQ[s.t+'.'+i]=s.id));
const skOf=t=>SK.filter(s=>s.t===t);

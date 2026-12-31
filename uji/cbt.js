require('./base')(1280, async (p, go) => {
  await go('cbt');
  await p.click('#app .modcard, #app .rpcard, #app .card button, #app [data-p]');
  for (let k = 0; k < 6; k++) {
    await p.waitForTimeout(150);
    if (await p.$('.cbt-stem')) break;
    console.log(k, await p.evaluate(() => [...app.querySelectorAll('button,input')].map(b => (b.id || b.className) + ':' + (b.textContent || b.type).trim().slice(0, 25)).join(' | ').slice(0, 700)));
    await p.evaluate(() => {
      document.querySelectorAll('#app input[type=text]').forEach(i => { if (!i.value) { i.value = i.id === 'ctok' ? app.innerText.match(/Token ujian: (\w+)/)[1] : 'Uji'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
      document.querySelectorAll('#app input[type=checkbox]').forEach(c => { if (!c.checked) c.click(); });
      const b = [...document.querySelectorAll('#app button')].filter(b => /Mulai|Masuk|Lanjut|Kerjakan/i.test(b.textContent) && !b.disabled).pop();
      if (b) b.click();
    });
  }
  console.log('soal:', (await p.evaluate(() => app.innerText)).replace(/\n+/g, ' | ').slice(0, 500));
  for (let k = 0; k < 5; k++) { const o = await p.$('.cbt-q .opt'); if (!o) break; await o.click(); await p.evaluate(() => { const b = [...document.querySelectorAll('#app button')].find(b => /berikut/i.test(b.textContent)); if (b) b.click(); }); await p.waitForTimeout(40); }
  await p.evaluate(() => { const b = [...document.querySelectorAll('#app button')].find(b => /Selesai|Kumpul|Akhiri/i.test(b.textContent)); if (b) b.click(); });
  await p.waitForTimeout(200);
  for (let k = 0; k < 3; k++) { await p.evaluate(() => { document.querySelectorAll('.cbt-modal input[type=checkbox]').forEach(c => { if (!c.checked) c.click(); }); const b = [...document.querySelectorAll('.cbt-modal button')].filter(b => /Ya|Selesai|Kumpul|Akhiri/i.test(b.textContent) && b.offsetParent && !b.disabled).pop(); if (b) b.click(); }); await p.waitForTimeout(150); }
  console.log('akhir:', (await p.evaluate(() => app.innerText)).replace(/\n+/g, ' | ').slice(0, 500));
});

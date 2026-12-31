require('./base')(1280, async (p, go) => {
  const ok = (n, c, x) => console.log(c ? 'ok  ' : 'GAGAL', n, x || '');
  const teks = () => p.evaluate(() => app.innerText);
  await go('kelas-guru');
  for (const c of (await p.$$('#gs input')).slice(0, 2)) await c.check();
  await p.click('#gg');
  await p.waitForTimeout(100);
  const kode = await p.evaluate(() => kodeKe(KL().buat[0]));
  await go('tugas-' + kode);
  await p.fill('#tw', 'Siswa Uji');
  await p.click('#tm');
  let n = 0;
  while (n < 30 && await p.$('.qcard')) {
    const i = await p.$('.qcard .isin');
    if (i) await i.fill('x'); else await p.click('.qcard .opt[data-o="0"]');
    await p.click('.qcard [data-p]');
    await p.waitForTimeout(20);
    await p.evaluate(() => {
      const b = [...document.querySelectorAll('button')].filter(b => /Soal berikutnya|Lihat hasil/.test(b.textContent)).pop();
      if (b) b.click();
    });
    n++;
  }
  const h = await p.evaluate(() => [...app.querySelectorAll('textarea')].map(t => t.value).find(v => v.length > 20));
  ok('tugas dikerjakan', !!h, n);
  await go('kelas-laporan');
  await p.fill('#lt', h || '');
  await p.click('#lm');
  ok('laporan memuat siswa', /Siswa Uji/.test(await teks()));
});

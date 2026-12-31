const {chromium}=require(process.env.PW||'/opt/node-tools/node_modules/playwright-core');const path=require('path');
module.exports=async(W,fn)=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const c=await b.newContext({viewport:{width:W,height:W<600?844:860},isMobile:W<600,hasTouch:W<600});const p=await c.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(p.url().split('#')[1]+' :: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(p.url().split('#')[1]+' :: '+m.text())});
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));
 const go=async h=>{await p.evaluate(h=>{if(location.hash==='#'+h)route();else location.hash=h},h);await p.waitForTimeout(40)};
 try{await fn(p,go,errs)}catch(e){console.log('BERHENTI',e.stack.slice(0,500))}
 console.log('galat halaman:',errs.length,[...new Set(errs)].slice(0,15));await b.close()}

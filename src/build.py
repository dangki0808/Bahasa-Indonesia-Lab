#!/usr/bin/env python3
"""Menyatukan semua berkas menjadi satu HTML yang berjalan tanpa internet.
Pakai: python3 src/build.py  (dari folder bahasa-lab)"""
import base64,json,os,sys
H=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,H);import pemandangan
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
JS=['data','g0','b1','b2','b3','b4','b5','b6','b7','app','terampil','kuasa','papan','kelas','alatkata','labs','kaidah','cepat','baca','tulis','RPP','ajar','cbt','rencana','tanya','panduan','sound']
rpp=lambda:'const RPP='+json.dumps(json.loads(rd('rpp.json')),ensure_ascii=False,separators=(',',':'))+';'
js='\n'.join(rpp() if f=='RPP' else rd(f+'.js') for f in JS)+'\nroute();'
font=lambda n,f,w:'@font-face{font-family:'+n+';font-weight:'+w+';font-display:swap;src:url(data:font/woff2;base64,'+base64.b64encode(open(os.path.join(H,'..','font',f),'rb').read()).decode()+') format("woff2")}'
shell=rd('shell.html').replace('<!--LANGIT-->',pemandangan.DEFS()).replace('/*TERANG*/',rd('terang.css')).replace('<style>','<style>'+font('Fredoka','fredoka.woff2','300 700')+font('Nunito','nunito.woff2','200 1000'),1);i=shell.index('<header class="top">')
out=('<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="Belajar Bahasa Indonesia SD sampai SMA secara mandiri: 50 bab, latihan, lab, bacaan, ruang menulis, dan modul ajar kelas 5 dan 6."><style>body{margin:0}</style>\n'
 +shell[:i]+'</head><body>\n'+shell[i:]+'<script>\n'+js.replace('</script','<\\/script')+'\n</script></body></html>\n')
p=os.path.join(H,'..','index.html');open(p,'w',encoding='utf-8').write(out);print(p,round(len(out.encode())/1e6,2),'MB')

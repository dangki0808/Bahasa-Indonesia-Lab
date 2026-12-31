"""Menggambar latar aplikasi (langit subuh, tebing, cerobong batu, balon) sebagai SVG. Gambar asli, bukan jiplakan foto."""
import random
R=lambda v:('%.0f'%v)
def kerucut(x,y,w,h,terang,gelap,r):
    p=x+w*r.uniform(.42,.58);k=w*.15;t=y-h
    kiri=f'M{R(x)} {R(y)}Q{R(x+w*.28)} {R(y-h*.45)} {R(p-k)} {R(t+k)}Q{R(p)} {R(t-k*.6)} {R(p+k)} {R(t+k)}Q{R(x+w*.74)} {R(y-h*.42)} {R(x+w)} {R(y)}Z'
    kanan=f'M{R(p+k*.2)} {R(t)}Q{R(p+k)} {R(t)} {R(p+k)} {R(t+k)}Q{R(x+w*.74)} {R(y-h*.42)} {R(x+w)} {R(y)}L{R(x+w*.52)} {R(y)}Q{R(p-k*.4)} {R(y-h*.5)} {R(p+k*.2)} {R(t)}Z'
    return kiri,kanan
def baris(r,y,w,h,terang,gelap,goyang):
    A=[];B=[];x=-30
    while x<1630:
        ww=w*r.uniform(.7,1.35);a,b=kerucut(x,y+r.uniform(-goyang,goyang)+14,ww,h*r.uniform(.6,1.25),terang,gelap,r);A.append(a);B.append(b);x+=ww*r.uniform(.55,.8)
    return f'<path fill="{terang}" d="{"".join(A)}"/><path fill="{gelap}" d="{"".join(B)}"/>'
def lembah():
    r=random.Random(7);o=[]
    o.append('<path fill="#C9B9CF" d="M0 96Q160 58 330 78T640 62T900 92L1600 120V360H0Z"/>')
    o.append('<path fill="#B79BAA" d="M0 118Q240 92 480 112T900 104V360H0Z"/>')
    # tebing berlapis di kanan
    o.append('<path fill="#A98590" d="M760 130L860 92L960 80L1080 52L1210 44L1330 20L1470 26L1600 4V360H760Z"/>')
    o.append('<path fill="#8F6B78" d="M900 126L1010 96L1130 80L1250 74L1370 52L1600 40V64L1380 78L1240 98L1100 106L960 128Z"/><path fill="#C39A93" d="M860 142L1040 118L1240 112L1420 96L1600 88V108L1400 116L1200 132L1000 144Z"/>')
    o.append(baris(r,168,64,40,'#E6CEC6','#BE9A99',6))
    o.append('<path fill="#BE8650" d="M0 176Q200 160 420 172T860 166T1250 174T1600 158V200H0Z"/>')
    o.append(baris(r,224,100,66,'#F6E8DF','#CFAEA4',8))
    o.append('<path fill="#A96F3E" d="M0 236Q180 214 380 232T700 226Q900 214 1100 236T1600 220V262H0Z"/><path fill="#6F7F45" d="M430 236Q560 222 690 234T860 238L820 250H460Z"/>')
    o.append(baris(r,300,150,98,'#F0D9CD','#B98E82',10))
    o.append(baris(r,372,215,112,'#DDB4A2','#9A6A60',12))
    return ''.join(o)
BLN='''<symbol id="bln" viewBox="0 0 100 140"><g fill="none" stroke="#5B3B2A" stroke-width="1.6"><path d="M41 110L44 126M59 110L56 126M50 111V126"/></g><rect x="42.500" y="125" width="15" height="11" rx="2.500" fill="#8A5A34"/><rect x="42.500" y="125" width="15" height="3.500" rx="1.500" fill="#5B3B2A"/>
<path id="blp" fill="var(--a)" d="M50 3C78 3 97 24 97 49C97 76 71 95 61 112H39C29 95 3 76 3 49C3 24 22 3 50 3Z"/><path fill="var(--b)" d="M50 3C71 3 84 24 84 49C84 76 65 95 57.500 112H42.500C35 95 16 76 16 49C16 24 29 3 50 3Z"/><path fill="var(--a)" d="M50 3C63 3 70 24 70 49C70 76 60 95 54.500 112H45.500C40 95 30 76 30 49C30 24 37 3 50 3Z"/><path fill="var(--b)" d="M50 3C54 3 57 24 57 49C57 76 53 95 51.500 112H48.500C47 95 43 76 43 49C43 24 46 3 50 3Z"/>
<path fill="var(--c,#C8322B)" d="M33 100Q50 106 67 100Q63 107 61 112H39Q37 107 33 100Z"/><path fill="url(#blg)" d="M50 3C78 3 97 24 97 49C97 76 71 95 61 112H39C29 95 3 76 3 49C3 24 22 3 50 3Z"/></symbol>
<symbol id="blh" viewBox="0 0 100 140"><g fill="none" stroke="#5B3B2A" stroke-width="1.6"><path d="M41 110L44 126M59 110L56 126"/></g><rect x="42.500" y="125" width="15" height="11" rx="2.500" fill="#8A5A34"/><path fill="var(--a)" d="M50 3C78 3 97 24 97 49C97 76 71 95 61 112H39C29 95 3 76 3 49C3 24 22 3 50 3Z"/><path fill="var(--b)" d="M7 32Q50 44 93 32Q97 40 97 50Q50 62 3 50Q3 40 7 32ZM8 67Q50 79 92 67Q86 78 78 87Q50 95 22 87Q14 78 8 67Z"/><path fill="var(--c,#C8322B)" d="M33 100Q50 106 67 100Q63 107 61 112H39Q37 107 33 100Z"/><path fill="url(#blg)" d="M50 3C78 3 97 24 97 49C97 76 71 95 61 112H39C29 95 3 76 3 49C3 24 22 3 50 3Z"/></symbol>'''.replace('.500','.5')
DEFS=lambda:'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="blg" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#20103A" stop-opacity=".42"/></radialGradient>'+BLN+'<symbol id="lembah" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMin slice">'+lembah()+'</symbol></defs></svg>'

from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
for n,f in [('R','400Regular'),('B','700Bold')]:
 fm.registerFont(TTFont(n,'/usr/share/fonts/truetype/artifacts/inter/Inter_'+f+'.ttf'))
fm.registerFontFamily('R',normal='R',bold='B')
W,H=A4
L=43
w=W-2*L
ink='#25183A';vio='#432377';rose='#A5096D';gray='#534D61';line='#DCD6E5';pale='#F4F1F9';blush='#FDF1F7';white='#FFFFFF'
def init(name,title,k,n):
 global c,kind,total
 c=Canvas(name+'.pdf',pagesize=A4);c.setTitle(title);c.setAuthor('Renato Toi');c.setSubject('Toi32 • Baita Aceleradora');kind=k;total=n
def t(x,y,s,z=11,f='R',col=ink,align='left'):
 c.setFillColor(HexColor(col));c.setFont(f,z)
 a=fm.stringWidth(s,f,z)
 assert (a+x if align=='left' else x if align=='right' else x+a/2)<W-20,(x,y,s)
 {'left':c.drawString,'right':c.drawRightString,'center':c.drawCentredString}[align](x,H-y,s)
def rect(x,y,b,h,fill=pale,r=7):
 c.setFillColor(HexColor(fill));c.roundRect(x,H-y-h,b,h,r,stroke=0,fill=1)
def rule(y,x=L,b=w):
 c.setStrokeColor(HexColor(line));c.setLineWidth(.6);c.line(x,H-y,x+b,H-y)
def p(x,y,b,s,z=11,ld=16,col=gray,end=785):
 a=Paragraph(s,ParagraphStyle('p',fontName='R',fontSize=z,leading=ld,textColor=HexColor(col),splitLongWords=False))
 _,h=a.wrap(b,700);a.drawOn(c,x,H-y-h)
 if y+h>end:print('CHECK',page,y,h,end,s[:55])
 return y+h
def label(x,y,s):t(x,y,s,9,'B',rose)
def link(y,s,url):
 t(L,y,s+'  ↗',9.4,'B',vio);c.linkURL(url,(L,H-y-4,W-L,H-y+11),relative=0,thickness=0)
import os,json,subprocess,tempfile
from pathlib import Path
from xml.sax.saxutils import escape
fm.registerFont(TTFont('D','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
site=str(Path(__file__).resolve().parent)
work=tempfile.TemporaryDirectory()
subprocess.run(['node','notas.cjs',work.name],cwd=site,check=True)
os.chdir(work.name)
data=json.load(open('base.json'))
dest=site+'/dist/notas/'
def one(i,s):
 global page
 a=s['a'];page=i+1
 c.drawImage(site+'/dist/baita.png',L,H-59,width=59,height=39,mask='auto',preserveAspectRatio=True)
 t(W-L,33,'BAITA    /    LABORATÓRIO TOI32',9,'B',vio,'right')
 t(W-L,49,f'NOTA  {i+1:02d}     /     '+a['tipo'].upper(),8.3,'B',gray,'right')
 rule(69)
 t(L,103,a['titulo'],23,'B')
 p(L,113,w,a['pergunta'],10.8,14,gray,144)
 c.drawImage(a['id']+'.jpg',L,H-306,w,w*.3)
 t(L,342,s['formula'],17,'B',vio)
 p(L+145,320,w-145,s['description'],10.2,14,gray,358)
 top=367
 for j,(key,name,expr,desc) in enumerate(a['passos']):
  rule(top)
  rect(L,top+12,33,29,blush if j==2 else pale)
  t(L+16.5,top+31,key,12,'B',rose if j==2 else vio,'center')
  t(L+46,top+21,name,11.1,'B',ink)
  t(L+46,top+38,expr,10.7,'D',vio)
  bot=p(L+46,top+44,w-46,escape(desc),9.65,13.3,gray,690)
  top=bot+12
 print(a['id'],top)
 top=max(top,626)
 last=top+26+Paragraph(escape(a['limite']),ParagraphStyle('l',fontName='R',fontSize=9.45,leading=13)).wrap(w-24,500)[1]
 rect(L,top,w,last-top+10,blush)
 label(L+12,top+17,'ALCANCE')
 p(L+12,top+26,w-24,escape(a['limite']),9.45,13,ink,740)
 assert last<734
 for j,(title,u) in enumerate(a['refs']):link(750+18*j,title,u)
 rule(786)
 t(L,806,'Renato Toi    /    Baita Aceleradora     •     19/12/2026',8,'R',gray)
 t(W-L,806,'Abrir este caso no laboratório  ↗',8.9,'B',vio,'right')
 c.linkURL('https://toi32.baita.ac/#'+a['id'],(W-L-167,25,W-L,50),relative=0,thickness=0)
 c.showPage()
for i,s in enumerate(data):
 init(dest+s['a']['id'],'Toi32 · '+s['a']['titulo'],'',1);one(i,s);c.save()
init(site+'/dist/nota','Laboratório Toi32 | Seis notas ilustradas','',6)
for i,s in enumerate(data):one(i,s)
c.save()

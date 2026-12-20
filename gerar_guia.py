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
fm.registerFont(TTFont('D','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
init('dist/BAITA_Toi32_Guia_Notacao','Como ler e usar a notação Toi32','Guia',3)
site='https://toi32.baita.ac/'
def href(x,y,a,url,z=10):
 t(x,y,a,z,'B',vio)
 c.linkURL(url,(x,H-y-4,x+fm.stringWidth(a,'B',z),H-y+z),relative=0,thickness=0)
def topo(i,sec,titulo):
 global page
 page=i
 c.drawImage('dist/baita.png',L,H-60,width=60,height=39,mask='auto',preserveAspectRatio=True)
 t(W-L,36,'TOI32     /     GUIA DE LEITURA',9,'B',vio,'right')
 t(W-L,53,'20 DE DEZEMBRO DE 2026',8,'B',gray,'right')
 rule(73);label(L,101,sec.upper());t(L,138,titulo,24,'B')
 rule(786);t(L,807,'Renato Toi   /   Baita Aceleradora',9,'B',gray)
 href(272,807,'Guia interativo',site+'notacao.html',9)
 t(W-L,807,str(i)+'   /   3',9,'B',vio,'right')
def sub(y,a):t(L,y,a,15,'B')
topo(1,'A ideia','Como ler e usar a notação Toi32')
p(L,157,w,'<b>De que depende uma conclusão?</b> A notação Toi32, proposta por Renato Toi, usa nomes curtos para identificar afirmações. Ao conectar esses nomes, o leitor vê quais passos precisa consultar para entender um argumento.',11.5,17)
rect(L,232,w,98)
t(W/2,277,'Q  ←  A  +  T',29,'D',vio,'center')
t(W/2,308,'Leia “Q usa A e T”.',12,'B',ink,'center')
for i,(a,b,d) in enumerate([('Q','Conclusão','A soma dos n primeiros ímpares positivos é n².'),('←','Direção','A seta aponta para a afirmação que queremos justificar.'),('A','Primeiro apoio','Cada ímpar mede a borda acrescentada a um quadrado.'),('+','Reunião de apoios','No mapa, liga afirmações. Em 1 + 3, indica adição.'),('T','Segundo apoio','Os termos internos da soma de diferenças se cancelam.'),('…','Omissão','No mapa, indica premissas a consultar na fonte.')]):
 y=361+i*33
 t(52,y,a,13,'D',rose);t(89,y,b,10,'B');t(213,y,d,9.6,'R',gray);rule(y+11)
sub(585,'Duas maneiras de percorrer o mapa')
p(L,601,w,'<b>Para investigar, comece pela conclusão.</b> Pergunte por que a soma dá um quadrado. O mapa indica onde buscar a contagem das peças (A) e onde conferir o cancelamento (T).',10.8,15.5)
p(L,662,w,'<b>Para explicar, comece pelos apoios.</b> Mostre como trocar cada ímpar por uma diferença e depois somar essas diferenças. Essa passagem é a regra que justifica Q. A seta por si só deixa a regra em aberto.',10.8,15.5)
rect(L,730,w,38,blush)
t(L+13,754,'As letras são locais. P designa conclusões diferentes em Pitágoras e Poincaré.',10.2,'B',rose)
c.showPage()
topo(2,'Exemplo calculado','Por que os ímpares formam um quadrado?')
p(L,156,w,'Comece com uma peça. A cada passo, aumente o lado em uma unidade. Conte a borda rosa e confira quantas peças há no quadrado inteiro.',11,16)
for n in range(1,5):
 x=L+64+(n-1)*127
 for a in range(n):
  for b in range(n):
   rect(x-11*n+a*22,307-22*n+b*22,20,20,rose if max(a,b)==n-1 else '#BDAEDD',3)
 t(x,331,' + '.join(str(2*k+1) for k in range(n))+' = '+str(n*n) if n>1 else '1 peça',10.3,'B',vio,'center')
rule(352)
sub(383,'A  ·  Conte a borda')
p(L,397,w,'Para passar do lado 3 ao lado 4, acrescente 4 peças na linha e 3 na coluna. O canto já está na linha. Em geral, para k inteiro positivo, a borda mede k + (k − 1) = 2k − 1. A diferença de áreas dá o mesmo valor, pois k² − (k − 1)² = 2k − 1.',10.8,15.5)
sub(472,'T  ·  Some as diferenças')
p(L,486,w,'Cada quadrado intermediário entra com os dois sinais e se anula. Sobram o último quadrado e a subtração do primeiro valor de partida.',10.8,15.5)
rect(L,528,w,40)
t(W/2,554,'(1² − 0²) + (2² − 1²) + (3² − 2²) + (4² − 3²) = 4² − 0² = 16',12,'D',vio,'center')
sub(602,'Q  ·  Volte à pergunta')
p(L,617,w,'Para qualquer inteiro n ≥ 1, substitua os ímpares pelas diferenças de A e aplique T de 1 a n. Restam n² − 0² = n². O caso n = 0 também vale pela convenção da soma vazia.',10.8,15.5)
rect(L,671,w,73,blush)
p(L+14,682,w-28,'<b>O que muda se começarmos em 3?</b> Mantendo o último termo 7, temos 3 + 5 + 7 = 15. A primeira diferença agora é 2² − 1². Para n ≥ 2, a soma até 2n − 1 passa a valer n² − 1. O mapa ajuda a localizar a condição que mudou.',10.2,14)
href(L,766,'Experimente retirar a primeira peça no guia interativo',site+'notacao.html#exemplo')
c.showPage()
topo(3,'Uso e limites','Como conferir um argumento')
p(L,153,w,'Selecione o nome de um caso para abrir o experimento. Confira os apoios e tente justificar a passagem final antes de consultar a resposta.',11,16)
rows=[
('impares','Ímpares','Q ← A + T','A contagem da borda e o cancelamento explicam por que a soma começa em 1.'),
('triangulares','Triangulares','S ← D + R','Duas escadas iguais formam um retângulo. Dividir sua área por dois recupera a soma.'),
('pitagoras','Pitágoras','P ← C + M','Justifique os ângulos retos do centro antes de calcular sua área como a de um quadrado.'),
('fermat','Fermat','F ← R + W','O esboço usa resultados externos sobre modularidade. Testar exemplos cobre apenas os valores escolhidos.'),
('poincare','Poincaré','P ← H + G','Os laços em superfícies dão uma analogia. O teorema usa hipóteses sobre espaços de dimensão três.'),
('riemann','Riemann','RH ← G + Z','A simetria Z permite pares hipotéticos fora da reta. A conclusão exige G, que o exemplo deixa em aberto.')]
for i,(slug,a,b,d) in enumerate(rows):
 y=211+48*i
 href(L,y,a,site+'#'+slug,10.2);t(146,y,b,10,'D',rose)
 p(241,y-12,310,d,9.7,13,end=y+30);rule(y+26)
sub(513,'Sua vez de escrever um mapa')
p(L,526,w,'Quanto vale 2 + 4 + … + 2n, para n inteiro positivo? Dê o nome E à conclusão, D à retirada do fator comum 2 e S à fórmula dos números triangulares.',10.7,15)
rect(L,570,w,65)
t(L+13,607,'E ← D + S',14,'D',vio)
p(167,580,w-139,'Por D, temos 2(1 + 2 + … + n). Substitua a soma interna por S = n(n + 1)/2. O resultado é n(n + 1). Para n = 4, confira que 2 + 4 + 6 + 8 = 20.',10,14)
p(L,649,w,'<b>Ao revisar</b>, pergunte qual hipótese ficou implícita e onde ela pode ser conferida. Um roteiro seleciona apoios. Para recuperar a prova integral, é preciso preservar o texto ou uma representação reversível. Uma exposição mais curta ainda exige justificativas.',10.2,14.4)
label(L,722,'FONTES E LEITURAS')
href(L,744,'Toi32 · Roteiros e referências dos seis casos','https://github.com/rstoi/Toi32/blob/main/dist/casos.js',9.5)
href(L,764,'Kansas State University · Prova por indução','https://textbooks.cs.ksu.edu/cis301/7-chapter/7_2-algebraex/index.html',9.5)
href(318,764,'NIST · DLMF §25.10, zeros da função zeta','https://dlmf.nist.gov/25.10',9.5)
c.showPage();c.save()

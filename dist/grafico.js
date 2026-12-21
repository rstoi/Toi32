const roxo='#56339b',rosa='#c11b81',cores=['#392071','#57349a','#704bbb','#8e6bce','#a185d7','#b59be2','#c3adeb','#d3bdf3','#c3a8ee','#a78cda','#8467c0']
const decimal=n=>(n/100).toFixed(2).replace('.',',')
const fmt=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:2})
const box=(x,y,w,h,col,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const line=(x,y,u,v,col='#9286af',dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="1.6" stroke-dasharray="'+dash+'"/>'
const tx=(x,y,t,col='#382459',sz=16)=>'<text x="'+x+'" y="'+y+'" fill="'+col+'" text-anchor="middle" font-size="'+sz+'" font-weight="700">'+t+'</text>'
const dot=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
function draw(id,v,toro=false){
 let [n,b,c,e]=v,s='',res='',exp=''
 if(id==='pares'){
 const size=Math.min(152/n,32)
 for(let k=1;k<=n;k++)for(let j=-k;j<k;j++){
  s+=box(180+j*size+1,111+(k-1-n/2)*size+1,size-2,size-2,j<0?roxo:rosa,Math.min(4,size*.15))
 }
 const terms=Array.from({length:n},(_,j)=>2*(j+1))
 res=(n<6?terms.join(' + '):'2 + 4 + … + '+2*n)+' = '+n*(n+1)
 exp='Cada cor tem '+(n*(n+1)/2)+(n===1?' peça. ':' peças. ')+'Total de '+n+' × '+(n+1)+' = '+n*(n+1)+'.'
 }else if(id==='impares'||id==='triangulares'){
 let odd=id==='impares',m=odd?n:n+1,d=Math.min(180/n,265/m),x=180-m*d/2,y=114-n*d/2
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
 let k=Math.max(i,j),col=odd?(k===n-1?rosa:cores[k]):j<=i?roxo:rosa
 s+=box(x+j*d+1,y+i*d+1,d-2,d-2,col,Math.min(4,d*.15))}
 s+=line(x,y-10,x+m*d,y-10)+line(x,y-14,x,y-6)+line(x+m*d,y-14,x+m*d,y-6)+tx(180,y-16,m,roxo,13)
 s+=line(x-13,y,x-13,y+n*d)+line(x-17,y,x-9,y)+line(x-17,y+n*d,x-9,y+n*d)+tx(x-27,119,n,roxo,14)
 let soma=Array.from({length:n},(_,j)=>odd?2*j+1:j+1)
 res=(n<7?soma.join(' + '):soma.slice(0,2).join(' + ')+' + … + '+soma.at(-1))+' = '+(odd?n*n:n*(n+1)/2)
 exp=odd?'Borda rosa com '+(2*n-1)+(n===1?' peça.':' peças.')+' O quadrado anterior tinha '+(n-1)**2+'. Total de '+n+'² = '+n*n+'.':'Cada cor tem '+(n*(n+1)/2)+(n===1?' peça. ':' peças. ')+'Juntas, formam um retângulo de '+n+' × '+(n+1)+'.'
 }else if(id==='pitagoras'){
 let k=178/(n+b),x=91,y=22,a=k*n
 s=box(x,y,178,178,'#cbb9ed',0)+'<polygon points="'+[x+a,y,x+178,y+a,x+178-a,y+178,x,y+178-a].join(' ')+'" fill="'+roxo+'" stroke="white" stroke-width="2"/>'
 s+=tx(x+a/2,16,'a',roxo,15)+tx(x+89+a/2,16,'b',roxo,15)+tx(283,y+a/2+4,'a',roxo,15)+tx(283,y+89+a/2,'b',roxo,15)+tx(180,120,'c² = '+(n*n+b*b),'white',19)
 res=n+'² + '+b+'² = '+(n*n+b*b)
 exp='Área externa '+(n+b)**2+'. Quatro triângulos ocupam '+(2*n*b)+'. A região central tem área '+(n*n+b*b)+'.'
 }else if(id==='fermat'){
 let pot='⁰¹²³⁴⁵⁶⁷⁸'[e],a=n**e,bb=b**e,cc=c**e,k=300/Math.max(a+bb,cc)
 s+=tx(180,34,n+pot+' + '+b+pot,roxo)+box(30,48,a*k,35,roxo,0)+box(30+a*k,48,bb*k,35,'#9875d8',0)+tx(180,130,c+pot,rosa)+box(30,144,cc*k,35,rosa,0)
 res=fmt(a+bb)+(a+bb===cc?' = ':a+bb>cc?' > ':' < ')+fmt(cc)
 exp='Para n = '+e+', a diferença entre os dois lados é '+fmt(a+bb-cc)+'. '+(a+bb===cc?'Esta igualdade ocorre com expoente 2.':'Esta escolha não produz uma igualdade.')
 }else if(id==='poincare'){
 let radius=toro?Math.max(41,76*(1-n/100)):76*(1-n/100)
 s='<defs><radialGradient id="g" cx="32%" cy="25%" r="78%"><stop stop-color="#f3eaff"/><stop offset=".65" stop-color="#b39adf"/><stop offset="1" stop-color="#633faa"/></radialGradient></defs>'
 s+=dot(180,111,96,'url(#g)')
 if(toro)s+=dot(180,111,40,'#faf9fe')+'<circle cx="180" cy="111" r="40" stroke="#57368f" fill="none" stroke-width="2"/>'
 s+='<circle cx="180" cy="111" r="'+Math.max(1,radius)+'" stroke="'+rosa+'" fill="none" stroke-width="5"/>'
 res=toro?'Toro · laço em volta do furo':'Esfera · laço sobre a superfície'
 exp=toro?'Na projeção, o furo impede que esta volta se reduza a um ponto. A barreira visual ilustra a obstrução topológica.':n===100?'O laço chegou ao polo. O ponto rosa marca sua posição.':'O laço desliza pela esfera em direção ao polo. Tente chegar a 100%.'
 }else{
 let x=30+n*3,z=360-x
 s+=box(30,20,300,155,'#ede6fb',0)+line(30,175,330,175)+line(30,20,30,175)+line(330,20,330,175)+line(180,12,180,175,roxo,'5 4')+tx(30,196,0)+tx(180,196,'½')+tx(330,196,1)+tx(304,215,'Re(s)',roxo,13)
 s+=line(x,97,z,97,rosa,'4 3')+dot(z,97,8,rosa)+dot(x,97,n===50?5:8,roxo)+tx(x,76,'σ',roxo)+tx(Math.max(34,Math.min(326,z)),125,'1 − σ',rosa)
 res='σ = '+decimal(n)+' · 1 − σ = '+decimal(100-n)
 exp=n===50?'Na reta crítica, o ponto e seu reflexo coincidem.':'A distância de cada ponto à reta é '+fmt(Math.abs(n-50)/100)+'. Os dois são hipotéticos.'
 }
 return ['<svg viewBox="0 0 360 222" aria-hidden="true">'+s+'</svg>',res,exp]
}

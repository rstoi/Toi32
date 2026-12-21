function noteData(a,vals,surface){
 const v=vals||a.ctrl.map(r=>r[3]),t=a.id==='poincare'&&!!surface
 const [svg,answer,detail]=draw(a.id,v,t)
 const params=a.ctrl.map(([k],i)=>k+' = '+(a.id==='riemann'?decimal(v[i]):v[i])+(a.id==='poincare'?'%':'')).join('  ·  ')
 const [end,x,y]=a.mapa.split(' ')
 const formula=end+' ← '+x+' + '+y
 const description='Para chegar a '+end+', use '+x+' e '+y+'. A seta aponta para a conclusão. O sinal + reúne os apoios.'
 return {a,svg,params,answer,detail,formula,description,torus:t,v}
}
function plate(s){
 const chunks=(str,limit)=>str.split(/\s+/).reduce((a,w)=>{
  if(!a.length||a.at(-1).length+w.length+1>limit)a.push(w)
  else a[a.length-1]+=' '+w
  return a
 },[])
 const type=(x,y,t,size,weight,color)=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+t.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>'
 const info=chunks(s.params,38),ans=chunks(s.answer,29),details=chunks(s.detail,45)
 const line2=56+info.length*17
 return '<svg xmlns="http://www.w3.org/2000/svg" width="2040" height="612" viewBox="0 0 680 204" font-family="DejaVu Sans, sans-serif"><rect width="680" height="204" rx="12" fill="#f6f3fc"/><g transform="translate(-12,12) scale(.81)">'+s.svg.split('aria-hidden="true">')[1].replace('</svg>','')+'</g>'+
 info.map((t,i)=>type(271,34+i*17,t,13,700,'#5c3f91')).join('')+
 ans.map((t,i)=>type(271,line2+i*22,t,18,700,'#341b57')).join('')+
 details.map((t,i)=>type(271,line2+ans.length*22+11+i*19,t,14,400,'#423456')).join('')+'</svg>'
}
// Each PDF contains one figure. Replace only that image by appending a standard incremental PDF update.
function withFigure(src,jpeg){
 const str=new TextDecoder('latin1').decode(src)
 const image=str.match(/(\d+) 0 obj\s*<<(?=[^>]*\/Width 2040\b)(?=[^>]*\/Height 612\b)[^>]*\/Image\b/)
 const prev=str.match(/startxref\s+(\d+)\s+%%EOF\s*$/)
 const root=str.match(/\/Root\s+(\d+ 0 R)/),size=str.match(/\/Size\s+(\d+)/)
 if(!image||!prev||!root||!size)throw Error('Modelo inválido')
 const num=image[1],enc=t=>new TextEncoder().encode(t)
 const h=enc('\n'+num+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 2040 /Height 612 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n')
 const end=enc('\nendstream\nendobj\n')
 const ref=src.length+h.length+jpeg.length+end.length
 const trailer=enc('xref\n'+num+' 1\n'+String(src.length+1).padStart(10,'0')+' 00000 n \ntrailer\n<< /Size '+size[1]+' /Root '+root[1]+' /Prev '+prev[1]+' >>\nstartxref\n'+ref+'\n%%EOF\n')
 return new Blob([src,h,jpeg,end,trailer],{type:'application/pdf'})
}
async function makeNote(s){
 const url=URL.createObjectURL(new Blob([plate(s)],{type:'image/svg+xml;charset=utf-8'}))
 try{
 const img=new Image()
 img.src=url
 const [r]=await Promise.all([fetch('notas/'+s.a.id+'.pdf'),img.decode()])
 if(!r.ok)throw Error('Modelo indisponível')
 const cv=document.createElement('canvas');cv.width=2040;cv.height=612
 const ctx=cv.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,2040,612);ctx.drawImage(img,0,0)
 const jpg=await new Promise(ok=>cv.toBlob(ok,'image/jpeg',.96))
 return withFigure(new Uint8Array(await r.arrayBuffer()),new Uint8Array(await jpg.arrayBuffer()))
 }finally{URL.revokeObjectURL(url)}
}
let lastNoteUrl=''
function releaseNote(){if(lastNoteUrl)URL.revokeObjectURL(lastNoteUrl);lastNoteUrl=''}
function openNote(a){
 const s=noteData(a,db.vals[a.id],db.toro)
 releaseNote()
 const pic=s.svg.replaceAll('id="g"','id="noteGradient"').replaceAll('url(#g)','url(#noteGradient)')
 pop('<small>Nota ilustrada · '+a.tipo+'</small><h2>'+a.titulo+'</h2><div id="notePdf" aria-live="polite">Preparando PDF…</div><p>'+a.pergunta+'</p><div class="paper"><strong>'+s.params+'</strong>'+pic+'<div class="answer">'+esc(s.answer)+'</div><p>'+s.detail+'</p></div><div class="review">'+s.formula+'</div><p>'+s.description+'</p>'+a.passos.map(([key,name,exp,desc])=>'<div class="step"><h3>'+key+' · '+name+'</h3><div class="rule">'+esc(exp)+'</div><p>'+esc(desc)+'</p></div>').join('')+'<div class="limit"><b>Alcance</b> · '+a.limite+'</div><p class="muted">Em roteiros maiores, … pode indicar premissas omitidas. <a href="notacao.html?caso='+a.id+'#mapas">Como interpretar este mapa</a></p><div class="sources">'+a.refs.map(r=>'<a href="'+r[1]+'" target="_blank" rel="noopener">'+r[0]+'</a>').join('')+'</div>')
 $('dialog').classList.add('reading')
 const target=$('#notePdf')
 if(a.id==='pares'){
  target.innerHTML='<button class="outline" onclick="window.print()">Imprimir ou salvar esta nota em PDF</button>'
  return
 }
 makeNote(s).then(blob=>{
 if(!target.isConnected||!$('dialog').open)return
 lastNoteUrl=URL.createObjectURL(blob)
 target.innerHTML='<a class="pdfLink" download="Toi32_'+a.id+'.pdf" href="'+lastNoteUrl+'">Baixar PDF · '+a.nome+'</a>'
 }).catch(()=>{if(target.isConnected)target.innerHTML='<button class="outline" onclick="window.print()">Imprimir ou salvar esta nota em PDF</button>'})
}

const guias={
 impares:'Substitua cada ímpar pela diferença indicada em A. Em T, cancele quadrados de sinais opostos. Confira se o termo inicial é zero.',
 triangulares:'Ao encaixar a segunda cópia de D, o retângulo de R conta cada parcela duas vezes. Divida a área por dois.',
 pitagoras:'Em C, justifique os ângulos retos e os lados iguais do centro. Em M, expanda (a + b)² e retire a área dos quatro triângulos.',
 pares:'Em D, divida cada fileira em duas metades. Em S, inverta a ordem das fileiras de uma das metades e complete um retângulo de n por n + 1. A área total é E.',
 fermat:'Para um expoente primo a partir de 5, a hipótese de solução leva em R a uma curva que teria de ser não modular. W exige que ela seja modular. Essa contradição exclui a solução nesse ramo.',
 poincare:'Confira em H a dimensão 3 e as demais hipóteses. O resultado citado em G dá o caso esférico. A simples conexidade exclui os quocientes não triviais.',
 riemann:'G exclui zeros à direita. Para zeta, Z usa a equação funcional para excluir também os zeros não triviais à esquerda. A figura mostra a reflexão com conjugação, à mesma altura. A edição compacta usa 1 − s. Abra o leitor para investigar como E e L1 sustentam G.'
}
function bordas(n,omitir){
 const termos=Array.from({length:n},(_,i)=>2*i+1).slice(omitir?1:0)
 return {termos,total:n*n-Number(omitir),camadas:Array.from({length:n*n},(_,i)=>Math.max(i%n,Math.floor(i/n))+1)}
}
const el=id=>document.getElementById(id)
function mostrarBordas(){
 const n=Number(el('lado').value),omitir=el('omit').checked
 const {termos,total,camadas}=bordas(n,omitir)
 el('n').textContent='n = '+n
 el('tiles').style.setProperty('--n',n)
 el('tiles').role='img'
 el('tiles').setAttribute('aria-label','Quadrado de lado '+n+' com '+total+' peças, '+(2*n-1)+' na última borda.'+(omitir?' Falta a primeira peça.':''))
 el('tiles').innerHTML=camadas.map(k=>'<span class="'+(k===1&&omitir?'blank':k===n?'edge':k%2?'light':'dark')+'"></span>').join('')
 el('sum').textContent=termos.join(' + ')+' = '+total
 el('why').textContent='A última borda tem '+n+' + '+(n-1)+' = '+(2*n-1)+' peças. '+(omitir?'Falta o quadrado de lado 1. Restam '+n+'² − 1² = '+total+' peças.':'O quadrado completo tem '+n+'² = '+total+' peças.')
}
function mostrarCaso(){
 const a=casos.find(c=>c.id===el('case').value)||casos[0]
 const [q,u,v]=a.mapa.split(' ')
 const url='./#'+a.id
 document.querySelectorAll('.back').forEach(link=>link.href=url)
 el('caseview').innerHTML='<div class="big"><b>'+q+'</b> ← '+u+' + '+v+'</div><div class="caption">'+q+' usa '+u+' e '+v+' · '+a.tipo+'</div>'+
 a.passos.map(([id,name,form,exp])=>'<details><summary>'+id+' · '+name+'</summary><strong>'+form+'</strong><p>'+exp+'</p></details>').join('')+
 '<h3>Como chegar a '+q+'?</h3><p>'+guias[a.id]+'</p><p><b>Alcance.</b> '+a.limite+'</p><div class="links"><a href="'+url+'">Abrir experimento</a><a target="_blank" rel="noopener" href="'+a.refs[0][1]+'">'+a.refs[0][0]+'</a></div>'
}
function iniciarGuia(){
 const picker=el('case'),id=new URLSearchParams(location.search).get('caso')
 for(const a of casos)picker.add(new Option(a.nome,a.id,false,id===a.id))
 picker.onchange=()=>{mostrarCaso();history.replaceState(null,'','?caso='+picker.value+'#mapas')}
 el('lado').oninput=mostrarBordas
 el('omit').onchange=mostrarBordas
 mostrarBordas();mostrarCaso()
}
if(typeof document!=='undefined')iniciarGuia()

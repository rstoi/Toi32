const {readFileSync}=require('node:fs'),assert=require('node:assert/strict')
const {casos,draw}=Function(readFileSync('dist/casos.js','utf8')+'\n'+readFileSync('dist/grafico.js','utf8')+'\nreturn {casos,draw}')()
let count=0
for(const c of casos){
 assert.equal(c.quiz.length,3)
 assert.deepEqual(c.mapa.split(' '),[2,0,1].map(i=>c.passos[i][0]))
 for(const [q,opt,i,h,r] of c.quiz){assert(q&&opt[i]&&h&&r);assert.equal(new Set(opt).size,3)}
 function rec(v){
 if(v.length<c.ctrl.length){let [,lo,hi]=c.ctrl[v.length];for(let j=lo;j<=hi;j++)rec([...v,j]);return}
 for(const tor of c.id==='poincare'?[false,true]:[false]){
 let [svg,ans,exp]=draw(c.id,v,tor);assert(!/undefined|NaN|Infinity/.test(svg+ans+exp));count++
 let [n,b,m,t]=v
 if(c.id==='pares'){
  for(const cor of ['#56339b','#c11b81'])assert.equal(svg.split('fill="'+cor+'"').length-1,n*(n+1)/2)
  assert(ans.endsWith('= '+n*(n+1)))
 }
 if(c.id==='impares')assert.equal((svg.match(/<rect /g)||[]).length,n*n)
 if(c.id==='triangulares')assert.equal((svg.match(/<rect [^>]*fill="#56339b"/g)||[]).length,n*(n+1)/2)
 if(c.id==='pitagoras')assert(ans.endsWith('= '+((n+b)**2-2*n*b)))
 if(c.id==='fermat'){let s=BigInt(n)**BigInt(t)+BigInt(b)**BigInt(t),z=BigInt(m)**BigInt(t);assert(ans.includes(s===z?' = ':s>z?' > ':' < '))}
 if(c.id==='riemann')assert.equal(exp.includes('coincidem'),n===50)
 if(c.id==='poincare'&&n===100)assert.equal(exp.includes('chegou'),!tor)
 }}
 rec([])
}
console.log({count,cartoes:casos.flatMap(c=>c.passos).length,questoes:casos.flatMap(c=>c.quiz).length})
const {noteData,plate}=Function(readFileSync('dist/grafico.js','utf8')+'\n'+readFileSync('dist/notas.js','utf8')+'\nreturn {noteData,plate}')()
let total=0
for(const a of casos){
 function check(v){
  if(v.length<a.ctrl.length){let [,lo,hi]=a.ctrl[v.length];for(let n=lo;n<=hi;n++)check([...v,n]);return}
  for(const tor of a.id==='poincare'?[false,true]:[false]){
    const s=noteData(a,v,tor),pic=plate(s)
    assert.deepEqual([s.svg,s.answer,s.detail],draw(a.id,v,tor))
    assert.equal(s.formula,a.passos[2][0]+' ← '+a.passos[0][0]+' + '+a.passos[1][0])
    assert(!/NaN|undefined|Infinity/.test(pic))
    for(const m of pic.matchAll(/<text x="271" y="(\d+)"/g))assert(+m[1]<198)
    total++
  }
 }
 check([])
}
console.log({notas:total})
// Correspondência dos exemplos do guia com os sete roteiros.
const {guias,bordas}=Function(readFileSync('dist/guia.js','utf8')+'\nreturn {guias,bordas}')()
assert.deepEqual(Object.keys(guias),casos.map(c=>c.id))
for(const c of casos)assert(guias[c.id].length>60)
for(let n=2;n<=7;n++)for(const retirar of [false,true]){
 const {termos,total,camadas}=bordas(n,retirar)
 assert.equal(camadas.length,n*n)
 const visiveis=camadas.filter(k=>!retirar||k!==1)
 assert.equal(visiveis.length,total)
 assert.equal(termos.reduce((a,b)=>a+b,0),total)
 assert.deepEqual([...new Set(visiveis)].map(k=>visiveis.filter(v=>v===k).length),termos)
}
console.log({mapasDoGuia:casos.length,configuracoesDeBorda:12})

const app=readFileSync('dist/app.js','utf8')
Function(app)
const {mapaCaso,emMarkdown}=Function(app.slice(app.indexOf('function mapaCaso('))+'\nreturn {mapaCaso,emMarkdown}')()
for(const c of casos){
 const m=mapaCaso(c)
 assert(!m.justificativa)
 assert.equal(m.etapas.length,3)
 assert(emMarkdown(m).includes(m.alvo+' ← '+c.mapa.split(' ').slice(1).join(' + ')))
 assert.equal(JSON.parse(JSON.stringify(mapaCaso(c,'texto'))).justificativa.texto,'texto')
 assert(emMarkdown(mapaCaso(c,'texto')).includes('    texto'))
}
const leitor=readFileSync('dist/lean.html','utf8').split('<script>')[1].split('</script>')[0]
Function(leitor)
const mapa=JSON.parse(readFileSync('docs/riemann.json','utf8'))
assert.equal(mapa.etapas.length,16)
assert.equal(mapa.teoremas.length,5)
assert.deepEqual(JSON.parse(leitor.split('const rh=')[1].split(',pares=')[0]),mapa)
for(const e of mapa.etapas){
 assert(e.fonte.includes(mapa.revisao))
 assert(e.fonte.includes('#L'+e.linha))
 for(const k of e.apoios)assert(mapa.etapas.some(x=>x.id===k))
}
console.log({exportacoes:casos.length,marcos:mapa.etapas.length})

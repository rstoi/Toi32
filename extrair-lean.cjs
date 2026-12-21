// Uso: node extrair-lean.cjs /caminho/para/grh-compact/src > mapa.json
// Leitura textual específica desta edição. Não invoca o núcleo de Lean.
const fs=require('node:fs'), path=require('node:path')
const raiz=process.argv[2]
if(!raiz)throw Error('Informe a pasta grh-compact/src.')
const ler=nome=>fs.readFileSync(path.join(raiz,nome),'utf8').replace(/\r\n?/g,'\n')
const mapa=JSON.parse(fs.readFileSync(path.join(__dirname,'docs','riemann.json'),'utf8'))
const fonte='https://github.com/lsernau/grh-lean/blob/'+mapa.revisao+'/grh-compact/src/'
const main=ler('Main.lean'),defs=ler('Statements.lean').split('\n')
const nomes=new Map(mapa.etapas.map(e=>[e.declaracao,e.id]))
for(const e of mapa.etapas){
 const linhas=ler(e.modulo).split('\n')
 if(linhas[e.linha-1]?.trim().split(/\s+/)[1]!==e.declaracao||e.fim>linhas.length)
  throw Error('Referência divergente em '+e.modulo+' @'+e.linha)
}
const encontrados=[...main.matchAll(/^theorem\s+(\w+)\s*:\s*(\w+)\s*:=\s*([\s\S]*?)(?=^theorem\s+|(?![\s\S]))/gm)]
if(encontrados.length!==5)throw Error('Esperavam-se cinco teoremas em Main.lean.')
const teoremas=encontrados.map(([trecho,nome,tipo,expressao],i)=>{
 const meta=mapa.teoremas.find(t=>t.nome===nome)
 if(!meta||tipo!==meta.tipo)throw Error('Reveja a declaração '+nome)
 const linha=main.slice(0,encontrados[i].index).split('\n').length
 const apoios=[...new Set((expressao.match(/[A-Za-z_][\w.]*/g)||[]).filter(x=>nomes.has(x)).map(x=>nomes.get(x)))]
 const pos=defs.findIndex(s=>s.startsWith('def '+tipo+' '))+1
 if(!apoios.length||(!pos&&tipo!=='RiemannHypothesis'))throw Error('Reveja os apoios de '+nome)
 nomes.set(nome,meta.id)
 return {id:meta.id,nome,tipo,linha,apoios,url:fonte+'Main.lean#L'+linha,definicao:pos?fonte+'Statements.lean#L'+pos:meta.definicao}
})
if(JSON.stringify(teoremas)!==JSON.stringify(mapa.teoremas))throw Error('As declarações mudaram. Revise o mapa antes de reutilizar os links.')
console.log(JSON.stringify({...mapa,teoremas},null,2))

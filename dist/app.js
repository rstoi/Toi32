const $=s=>document.querySelector(s)
const tamanho=casos.length*3
const icons={
pares:'M3 19h18M6 14h12M9 9h6M11 4h2',
lab:'M9 3h6M10 3v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
cards:'M3 17V4h13M7 8h14v13H7zM10 12h8m-8 4h5',
down:'m6 9 6 6 6-6',
map:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4m-7 4v-4h14v4',
impares:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
triangulares:'M3 21v-6h6V9h6V3h6v18z',
pitagoras:'M3 20V4l18 16zM3 15h5v5',
fermat:'M4 10q4-5 7 4t7 4M5 19q3 2 6-5t5-5M16 4q5-3 4 0l-4 3h5',
poincare:'M2 12a10 8 0 1 0 20 0 10 8 0 1 0-20 0M7 12a5 2 0 1 0 10 0 5 2 0 1 0-10 0',
riemann:'M3 20h18M12 3v17M4 6q3 11 8 5t8 5',
pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
quiz:'M8 4H4v17h16V4h-4M8 2h8v5H8zM8 14l3 3 5-6'
}
const icon=k=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let saved={},local=true
try{saved=JSON.parse(localStorage.getItem('toi32.lab.1'))||{}}catch{local=false}
const db={id:'impares',notes:{},done:{},vals:{},...saved}
function save(){try{localStorage.setItem('toi32.lab.1',JSON.stringify(db))}catch{local=false}}
let mode=0,d,step=0,quiz=0,toro=false,card=0,flip=false,selected=-1,hint=false
function total(){return Object.values(db.done).filter(Boolean).length}
function keys(){return d.mapa.split(' ')}
function current(){return d.id+quiz}
function sidebar(){return ['Fundamentos','Grandes problemas'].map((x,i)=>'<div class="side"><small>'+x+'</small>'+(i?casos.slice(4):casos.slice(0,4)).map(a=>'<button data-case="'+a.id+'" class="'+(a===d?'on':'')+'">'+icon(a.id)+a.nome+(a.quiz.every((_,j)=>db.done[a.id+j])?'<em>✓</em>':'')+'</button>').join('')+'</div>').join('')+'<div class="side"><a href="lean.html">Leitor e verificação Lean</a></div><div class="prog"><b>Seu progresso</b><div class="bar"><div style="width:'+100*total()/tamanho+'%"></div></div>'+total()+' de '+tamanho+' desafios resolvidos</div>'}
function progress(){
 $('aside').innerHTML=sidebar()
 $('.mobile').innerHTML='<button data-do="cases">'+d.nome+icon('down')+'</button><span>'+total()+'/'+tamanho+' desafios</span>'
}
function pop(content){$('dialog').classList.remove('reading');$('#info').innerHTML=content;if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0}
function tutorial(){
 if(mode===2)return pop('<h2>Notas ilustradas</h2><p>Escolha o caso que deseja consultar.</p>'+casos.map(a=>'<button class="outline" data-noteid="'+a.id+'">'+a.nome+'</button>').join(' '))
 openNote(mode===1?casos[Math.floor(card/3)]:d)
}
function choose(id){
 d=casos.find(a=>a.id===id)||casos[0];db.id=d.id;save()
 mode=0;step=0;toro=!!db.toro;quiz=Math.max(0,d.quiz.findIndex((_,i)=>!db.done[d.id+i]));selected=-1;hint=false;render()
}
function render(){
 $('nav').innerHTML=['Laboratório','Cartões','Caderno'].map((x,i)=>'<button data-mode="'+i+'" class="'+(i===mode?'on':'')+'">'+icon(['lab','cards','book'][i])+x+'</button>').join('')
 progress()
 if(mode===0)lab()
 if(mode===1)cards()
 if(mode===2)notebook()
 $('main').insertAdjacentHTML('beforeend','<footer>Renato Toi · Baita Aceleradora &nbsp; / &nbsp; '+(local?'Progresso e notas ficam neste navegador.':'Armazenamento indisponível. Exporte as notas antes de sair.')+'</footer>')
 window.scrollTo(0,0)
}
function lab(){
 $('main').innerHTML='<div class="kicker"><small>'+d.area+'</small><span class="tag">'+d.tipo+'</span></div><h1>'+d.titulo+'</h1><p class="lead">'+d.pergunta+'</p><div class="grid"><article><div class="split"><h2>'+icon('lab')+'Experimento</h2><button class="text" data-do="reset">Restaurar</button></div><p>'+d.intro+'</p>'+(d.id==='poincare'?'<div class="switch"></div>':'')+'<div class="paper"><div id="plot"></div><div class="answer"></div></div><div class="controls"></div><div class="detail" aria-live="polite"></div></article><article><div class="split"><h2>'+icon('map')+'Roteiro Toi32</h2><button class="text" data-do="read">Nota ilustrada</button></div><div id="steps"></div></article></div><article class="bottom" id="quiz"></article><article class="bottom"><h2>'+icon('pen')+'Explique do seu jeito</h2><p>'+d.nota+'</p>'+area(d)+'<div class="actions"><button class="secondary" data-do="tutor">Preparar pergunta para o agente</button><button class="text" data-mode="2">Ver caderno</button><button class="outline" data-do="map">Exportar mapa</button></div></article><article class="bottom sources"><h2>'+icon('book')+'Para aprofundar</h2><button class="secondary" data-do="read">Nota ilustrada · '+d.nome+'</button>'+d.refs.map(r=>'<a target="_blank" rel="noopener" href="'+r[1]+'">'+r[0]+'</a>').join('')+'</article><div class="actions"><button class="primary" data-case="'+next().id+'">Estudar '+next().nome+'</button><button class="text" data-mode="1">Revisar com cartões</button></div>'
 controls();steps();challenge()
}
function next(){return casos[(casos.indexOf(d)+1)%casos.length]}
function area(a){return '<textarea aria-label="Anotações sobre '+a.nome+'" placeholder="Escreva sua explicação ou dúvida…" data-note="'+a.id+'">'+esc(db.notes[a.id])+'</textarea><span class="muted" id="status'+a.id+'">'+(local?'Salvamento automático neste navegador':'Disponível apenas durante a sessão')+'</span>'}
function controls(){
 db.vals[d.id]??=d.ctrl.map(r=>r[3])
 $('.controls').innerHTML=d.ctrl.map(([label,min,max],i)=>'<label>'+label+'<input type="range" min="'+min+'" max="'+max+'" value="'+db.vals[d.id][i]+'" data-value="'+i+'"><output></output></label>').join('')
 graph()
}
function graph(){
 const v=db.vals[d.id]
 if($('.switch'))$('.switch').innerHTML=['Esfera','Toro'].map((s,i)=>'<button class="'+(Boolean(i)===toro?'on':'outline')+'" data-surface="'+i+'">'+s+'</button>').join('')
 document.querySelectorAll('output').forEach((o,i)=>o.textContent=d.id==='riemann'?decimal(v[i]):v[i]+(d.id==='poincare'?'%':''))
 const [svg,ans,detail]=draw(d.id,v,toro)
 $('#plot').innerHTML=svg;$('.answer').textContent=ans;$('.detail').textContent=detail
}
function steps(){
 let seq=[2,0,1]
 $('#steps').innerHTML='<div class="formula">'+seq.map((i,j)=>(j===1?' ← ':j===2?' + ':'')+'<button aria-label="Etapa '+d.passos[i][0]+'" class="'+(step===i?'chosen':'')+'" data-step="'+i+'">'+d.passos[i][0]+'</button>').join('')+'</div><center class="muted">'+keys()[0]+' usa os passos '+keys()[1]+' e '+keys()[2]+'. Selecione uma letra.<br><a href="notacao.html?caso='+d.id+'#mapas">Entenda este roteiro</a>'+(d.id==='riemann'?'<br><a href="lean.html#G">Abrir os 16 marcos e a verificação Lean</a>':'')+'</center><div class="steps">'+d.passos.map(([id,name,form,exp],i)=>'<div class="step"><button data-toggle="'+i+'" aria-expanded="'+(step===i)+'"><span class="key '+(i===2?'last':'')+'">'+id+'</span>'+name+icon('down')+'</button>'+(step===i?'<div class="rule">'+form+'</div><p>'+exp+'</p>':'')+'</div>').join('')+'</div><div class="limit"><b>Alcance</b> · '+d.limite+'</div>'
}
function challenge(){
 const [q,opts,correct,tip,why]=d.quiz[quiz],ok=!!db.done[current()],wrong=selected>=0&&selected!==correct
 $('#quiz').innerHTML='<div class="split"><h2>'+icon('quiz')+'Desafio '+(quiz+1)+' de 3</h2><button class="text" data-do="hint">'+(hint?'Ocultar pista':'Ver pista')+'</button></div><div class="ask">'+q+'</div><div class="choices">'+opts.map((t,i)=>'<button data-answer="'+i+'" '+(ok?'disabled':'')+' class="'+(i===correct&&ok?'right':wrong&&i===selected?'wrong':'')+'">'+t+'</button>').join('')+'</div><div aria-live="polite">'+(ok?'<div class="feedback good"><b>Correto.</b> '+why+'</div>':hint||wrong?'<div class="feedback hint">'+(wrong?'Tente de novo. ':'')+tip+'</div>':'')+'</div><div class="actions">'+(ok?'<button class="secondary" data-do="retry">Refazer</button>':'')+'<button class="outline" data-do="other">'+['Segundo desafio','Desafio de notação','Voltar ao primeiro'][quiz]+'</button>'+(ok&&quiz===2?'<button class="primary" data-case="'+next().id+'">Estudar '+next().nome+'</button>':'')+'</div>'
}
function cards(){
 let a=casos[Math.floor(card/3)],p=a.passos[card%3]
 $('main').innerHTML='<small>Revisão ativa</small><h1>Cartões de estudo</h1><p>Reconstrua o passo antes de conferir a resposta.</p><article><div class="split"><b>'+a.nome+'</b><span class="muted">'+(card+1)+' de '+tamanho+'</span></div><div class="review">'+a.mapa.split(' ')[0]+' ← '+a.mapa.split(' ').slice(1).join(' + ')+'</div><h2>O que o passo '+p[0]+' permite afirmar?</h2><p>'+p[1]+'</p>'+(flip?'<div class="limit"><div class="rule">'+p[2]+'</div><p>'+p[3]+'</p>'+a.limite+'</div>':'')+'<div class="actions"><button class="outline" data-do="read">Nota ilustrada</button><button class="primary" data-do="flip">'+(flip?'Ocultar resposta':'Conferir resposta')+'</button><button class="outline" data-do="prev">Anterior</button><button class="outline" data-do="next">Próximo</button><button class="text" data-case="'+a.id+'">Abrir caso</button></div></article>'
}
function notebook(){
 $('main').innerHTML='<small>Estudo pessoal</small><h1>Meu caderno</h1><p>'+total()+' de '+tamanho+' desafios resolvidos. Exporte suas explicações para consultar ou compartilhar.</p><button data-do="export" class="primary">Exportar caderno (.txt)</button>'+casos.map(a=>'<article class="bottom"><div class="split"><h2>'+a.nome+'</h2><button class="text" data-noteid="'+a.id+'">Nota ilustrada</button><button class="outline" data-case="'+a.id+'">Estudar</button></div><p>'+a.nota+'</p>'+area(a)+'</article>').join('')
}
function tutor(){
 let msg='Agente Toi32, ajude-me a estudar '+d.nome+'. O roteiro é '+keys()[0]+' ← '+keys().slice(1).join(' + ')+'. Minha dúvida ou explicação é “'+(db.notes[d.id]?.trim()||d.nota)+'”. Faça uma pergunta por vez, dê uma pista antes da resposta e indique o que depende de resultados externos.'
 pop('<h2>Consultar o agente</h2><p>Copie a pergunta e cole na conversa com o Agente Toi32. Você pode editar o texto antes de copiá-lo.</p><textarea id="msg" aria-label="Pergunta para o agente">'+esc(msg)+'</textarea><button data-do="copy" class="primary">Copiar pergunta</button><p id="notice" role="status"></p>')
}
document.addEventListener('input',e=>{
 const a=e.target.dataset
 if(a.value!==undefined){db.vals[d.id][a.value]=+e.target.value;graph();save()}
 if(a.note){db.notes[a.note]=e.target.value;save();$('#status'+a.note).textContent=local?'Salvo neste navegador':'Exporte antes de sair'}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 const a=b.dataset,action=a.do
 if(b.id==='close')return $('dialog').close()
 if(a.noteid)return openNote(casos.find(c=>c.id===a.noteid))
 if(b.id==='help'){
   const context=mode===1?casos[Math.floor(card/3)]:d
   location.assign('notacao.html?caso='+context.id)
   return
 }
 if(action==='map')return exportarMapa()
 if(action==='read')return tutorial()
 if(a.case){$('dialog').close();location.hash=a.case;choose(a.case);return}
 if(a.mode!==undefined){mode=+a.mode;if(mode===1){card=casos.indexOf(d)*3;flip=false}render();return}
 if(a.step!==undefined||a.toggle!==undefined){step=a.toggle!==undefined&&step===+a.toggle?-1:+(a.step??a.toggle);steps();$('#steps [data-'+(a.toggle!==undefined?'toggle':'step')+'="'+(a.toggle??a.step)+'"]').focus({preventScroll:true});return}
 if(a.surface!==undefined){toro=!!+a.surface;db.toro=toro;save();graph()}
 if(action==='cases')pop('<h2>Casos de estudo</h2>'+sidebar())
 if(action==='reset'){if(d.id==='poincare'){toro=false;db.toro=false}delete db.vals[d.id];controls();save()}
 if(a.answer!==undefined){selected=+a.answer;if(selected===d.quiz[quiz][2]){db.done[current()]=true;save();progress()}challenge()}
 if(action==='hint'){hint=!hint;challenge()}
 if(action==='retry'||action==='other'){if(action==='retry'){delete db.done[current()];save();progress()}else quiz=(quiz+1)%3;hint=false;selected=-1;challenge()}
 if(action==='tutor')tutor()
 if(action==='copy'){try{await navigator.clipboard.writeText($('#msg').value);$('#notice').textContent='Pergunta copiada.'}catch{$('#msg').select();$('#notice').textContent='Use a opção Copiar do dispositivo.'}}
 if(action==='flip'){flip=!flip;cards()}
 if(action==='prev'||action==='next'){card=(card+(action==='prev'?tamanho-1:1))%tamanho;flip=false;cards()}
 if(action==='export'){
 const text='Toi32 · Caderno de estudo\n\n'+casos.map(a=>[a.nome,a.tipo,a.nota,db.notes[a.id]||'Sem anotação',a.quiz.map((q,i)=>q[0]+'  '+(db.done[a.id+i]?'Resolvido':'A estudar')).join('\n')].join('\n')).join('\n\n')
 const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));l.download='Toi32_Caderno.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)
 }
})
window.addEventListener('hashchange',()=>{if(location.hash.slice(1)!==d.id)choose(location.hash.slice(1)||db.id)})
document.querySelector('main').insertAdjacentHTML('beforebegin','<div class="mobile"></div>')
choose(location.hash.slice(1)||db.id)

function mapaCaso(a,nota=''){
 const [alvo,...apoios]=a.mapa.split(' ')
 const etapas=a.passos.map(([id,nome,formula,regra])=>({id,nome,formula,regra,apoios:id===alvo?apoios:[]}))
 const m={formato:'Toi32-lab/1',caso:a.id,titulo:a.titulo,alvo,escopo:a.limite,etapas,referencias:a.refs.map(([titulo,url])=>({titulo,url:url.startsWith('http')?url:'https://toi32.baita.ac/'+url.replace(/^\.\//,'')}))}
 if(nota.trim())m.justificativa={passo:alvo,texto:nota}
 return m
}
function emMarkdown(m){
 const e=m.etapas.find(p=>p.id===m.alvo)
 const t=['# '+m.titulo,m.alvo+' ← '+e.apoios.join(' + '),m.escopo]
 for(const p of m.etapas)t.push('## '+p.id+' · '+p.nome,p.formula,p.regra)
 t.push('## Referências',...m.referencias.map(x=>'['+x.titulo+']('+x.url+')'))
 if(m.justificativa)t.push('## Minha justificativa',m.justificativa.texto.split(/\r?\n/).map(v=>'    '+v).join('\n'))
 return t.join('\n\n')
}
function exportarMapa(){
 pop('<h2>Exportar mapa · '+d.nome+'</h2><p>O roteiro inclui os três passos do caso e as fontes.</p>'+(d.id==='riemann'?'<p><a href="lean.html">Exportar a leitura ampliada de 16 marcos</a></p>':'')+'<label><input type="checkbox" id="incluir"> Incluir minha explicação do caderno</label><p><label>Formato <select id="formato"><option>Markdown</option><option>JSON</option></select></label></p><textarea id="saida" aria-label="Mapa pronto para copiar" readonly></textarea><div class="actions"><button class="primary" id="baixar">Baixar mapa</button><button class="outline" id="copiarMapa">Copiar</button></div><p role="status" id="retorno"></p>')
 const caixa=$('#saida'),form=$('#formato'),incluir=$('#incluir')
 function atualizar(){
  const m=mapaCaso(d,incluir.checked?db.notes[d.id]||'':'')
  caixa.value=form.value==='JSON'?JSON.stringify(m,null,2):emMarkdown(m)
  $('#retorno').textContent=''
 }
 incluir.onchange=form.onchange=atualizar
 atualizar()
 $('#baixar').onclick=()=>{
  const l=document.createElement('a'),json=form.value==='JSON'
  l.href=URL.createObjectURL(new Blob([caixa.value],{type:json?'application/json':'text/markdown;charset=utf-8'}))
  l.download='Toi32_'+d.id+(json?'.json':'.md')
  l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)
 }
 $('#copiarMapa').onclick=async()=>{
  try{await navigator.clipboard.writeText(caixa.value);$('#retorno').textContent='Mapa copiado.'}
  catch{caixa.select();$('#retorno').textContent='Use a opção Copiar do dispositivo.'}
 }
}

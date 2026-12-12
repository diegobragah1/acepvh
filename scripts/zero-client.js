const el=id=>document.getElementById(id)
const key='ace_logica_zero_diego_v2'
let state={runs:[],start:{},checks:{},cards:{}}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{el('notice').textContent='Histórico temporário. Armazenamento local indisponível.'}
}
const vf=x=>x?'V':'F'
let v=[true,false,true]
function truth(i){
 if(i!==undefined)v[i]=!v[i]
 const [h,l,o]=v
 el('logic').innerHTML='<aside><b>Experimente a Q11</b><p>Toque numa letra. A última coluna usa a troca de sinal que queremos testar. Procure uma linha em que ela divirja da original.</p>'+v.map((x,j)=>'<button onclick="truth('+j+')">'+['H','L','O'][j]+' = '+vf(x)+'</button>').join('')+
 '<p>Primeiro negue O. Obtemos '+vf(!o)+'. Depois leia L ou não O. Isso dá '+vf(l||!o)+'. Assim, a primeira promessa é '+vf(h)+' → '+vf(l||!o)+' e vale '+vf(!h||l||!o)+'.</p><p>Agora H e O valem juntos '+vf(h&&o)+'. A nova seta é '+vf(h&&o)+' → '+vf(l)+' e vale '+vf(!(h&&o)||l)+'.</p><table><tr><th>H</th><th>L</th><th>O</th><th>Original</th><th>(H ∧ O) → L</th><th>E · (H ∧ ¬L) → O</th></tr>'+
 Array.from({length:8},(_,j)=>{const a=j<4,b=j%4<2,c=j%2===0;return '<tr class="'+(a===h&&b===l&&c===o?'active':'')+'">'+[a,b,c,!a||b||!c,!(a&&c)||b,!(a&&!b)||c].map(x=>'<td>'+vf(x)+'</td>').join('')+'</tr>'}).join('')+'</table><p>Leia de cima para baixo. A quarta e a quinta colunas coincidem oito vezes. Na terceira linha, a última coluna já dá um resultado diferente.</p></aside>'
}
truth()
const names=['Diagnóstico','Aplicação','Desafio integrado']
const reasons=['Escolha o motivo','Faltou teoria','Interpretei outra ideia','Errei a conta','Confundi conceitos','Usei a fórmula errada','Li mal o comando','Desatenção','Caí na pegadinha','Faltou estratégia','Acertei com dúvida','Não sei onde travei']
const chapter=i=>'<a href="#c'+(i+1)+'">'+topics[i][0]+'</a>'
const opts=(list,x)=>list.map((t,i)=>'<option value="'+i+'" '+(+x===i?'selected':'')+'>'+t+'</option>').join('')
let level=0
function order(i,j){return [[1,0,2],[2,1,0],[0,2,1],[2,0,1],[0,1,2],[1,2,0]][(i*5+j*2+Math.floor(i/3))%6]}
function start(j){
 level=j
 el('exam').innerHTML=names.map((t,k)=>'<button aria-pressed="'+(k===j)+'" onclick="start('+k+')">'+t+'</button>').join('')+'<form id="paper">'+tests[j].map((s,i)=>{
 const q=s.split('|')
 return '<article><b>'+(i+1)+'. '+q[0]+'</b>'+order(i,j).map((a,k)=>'<label><input type="radio" required name="p'+i+'" value="'+a+'"> '+'ABC'[k]+') '+q[a+1]+'</label>').join('')+'<label><input type="checkbox" name="d'+i+'"> Tive dúvida ou chutei</label></article>'
 }).join('')+'<button class="action">Finalizar e corrigir as oito</button></form>'
 el('paper').onsubmit=e=>{
 e.preventDefault()
 const fd=new FormData(e.target),answers=topics.map((_,i)=>Number(fd.get('p'+i)))
 const run={j,answers,at:Date.now(),score:answers.filter(x=>x===0).length,why:topics.map((_,i)=>fd.has('d'+i)?(answers[i]?11:10):0)}
 state.runs.push(run)
 for(let i=0;i<8;i++)schedule(i,!answers[i]&&!run.why[i])
 save();render();report(state.runs.length-1);el('testes').scrollIntoView()
 }
}
function schedule(i,ok){
 const prev=state.cards[i],at=Date.now(),step=ok&&prev&&at>=prev.due?Math.min(prev.step+1,3):ok&&prev?prev.step:0
 const base=step&&prev?prev.base:at
 state.cards[i]={base,step,due:ok&&prev&&at<prev.due?prev.due:Math.max(at+86400000,base+[1,7,15,30][step]*86400000),ok}
}
function report(k){
 const r=state.runs[k],prev=state.runs.slice(0,k).reverse().find(a=>a.j===r.j)
 const focus=topics.map((_,i)=>r.answers[i]||r.why[i]?chapter(i):'').filter(Boolean)
 el('exam').innerHTML='<h3>'+names[r.j]+' · '+r.score+'/8 · '+(r.score*12.5).toLocaleString('pt-BR')+'%</h3><p>'+(prev?'Tentativa anterior deste nível · '+prev.score+'/8. Variação de '+(r.score-prev.score)+' acerto(s).':'Primeira tentativa deste nível.')+'</p><aside><b>Próxima etapa</b> · '+(focus.length?'Volte aos exemplos de '+focus.join(', ')+'. Tente o reteste de cada erro antes de subir de nível.':'Justifique suas escolhas sem consultar. Depois tente outra rodada e volte amanhã.')+'</aside>'+
 tests[r.j].map((s,i)=>{
 const q=s.split('|'),a=r.answers[i],o=order(i,r.j)
 return '<article><small>'+chapter(i)+' · '+(a?'0/1':'1/1')+'</small><p>'+q[0]+'</p><b>Marcou '+'ABC'[o.indexOf(a)]+' · Resposta '+'ABC'[o.indexOf(0)]+'</b>'+o.map((p,t)=>'<p><b>'+'ABC'[t]+') '+q[1+p]+'</b> · '+q[4+p]+'</p>').join('')+
 '<label>O que aconteceu? <select onchange="reason('+k+','+i+',this.value)">'+opts(reasons,r.why[i])+'</select></label>'+
 (a||r.why[i]?'<aside>'+topics[i][3]+'<p>'+bases['rlm_'+(i+1)][2]+'</p>'+retry(i,k)+'</aside>':'')+'</article>'
 }).join('')+'<button onclick="start('+r.j+');el(\'testes\').scrollIntoView()">Refazer</button><button onclick="start('+((r.j+1)%3)+');el(\'testes\').scrollIntoView()">Trocar de nível</button>'
}
function reason(k,i,x){state.runs[k].why[i]=+x;if(+x)schedule(i,false);save();render()}
function retry(i,k){
 const g=bases['rlm_'+(i+1)],b=k%2?8:4
 return '<p><b>Reteste</b> · '+g[b]+'</p>'+[1,2].sort((a,b)=>(i+k)%2?a-b:b-a).map(n=>'<button onclick="recheck(this,'+i+','+b+','+(n===1)+')">'+g[b+n]+'</button>').join('')+'<p aria-live="polite"></p>'
}
function recheck(btn,i,b,ok){
 btn.parentElement.lastElementChild.textContent=(ok?'Certo. ':'Reveja o exemplo. ')+bases['rlm_'+(i+1)][b+3]
 const parent=btn.closest('#history'),msg=btn.parentElement.lastElementChild.textContent; schedule(i,ok);save();render();if(parent)el('history').querySelectorAll('article')[i].querySelector('aside').lastElementChild.textContent=msg
}
function priority(i){
 const recent=state.runs.slice(-3),hits=recent.filter(r=>!r.answers[i]&&!r.why[i])
 if(new Set(hits.map(r=>r.j)).size>=2&&hits.length===recent.length&&state.checks[i]&&state.cards[i]?.ok&&state.cards[i].step>0)return 'Baixa · manter revisão'
 if(recent.length-hits.length>=2)return 'Alta · retomar'
 if(recent.length&&hits.length===recent.length)return 'Média · confirmar em outro dia'
 if(state.start[i]==='2')return 'Média · acerto com dúvida';if(i===4)return 'Crítica · sinais'
 if([5,6].includes(i))return 'Alta · erros relacionados'
 return state.start[i]==='1'?'Diagnosticar desde a base':'A investigar'
}
function render(){
 el('matrix').innerHTML=topics.map((t,i)=>'<article><b>'+chapter(i)+'</b> · '+priority(i)+'<p>'+t[2]+'</p><select aria-label="Ponto de partida '+(i+1)+'" onchange="state.start['+i+']=this.value;save();render()">'+opts(['Sem registro','Ainda não estudei','Acertei com dificuldade','Já pratiquei'],state.start[i])+'</select></article>').join('')
 const count=reasons.map((_,i)=>state.runs.flatMap(r=>r.why).filter(t=>t===i).length)
 el('history').innerHTML='<p>Faça uma revisão após 24 horas e depois nos dias 7, 15 e 30. Erro ou dúvida reinicia o intervalo em 24 horas. Use os cartões abaixo. A prioridade baixa exige acertos seguros em dois níveis, revisão em outro dia e confirmação da habilidade.</p>'+
 state.runs.map((r,k)=>'<button onclick="report('+k+');el(\'testes\').scrollIntoView()">'+new Date(r.at).toLocaleDateString('pt-BR')+' · '+names[r.j]+' · '+r.score+'/8</button>').join('')+
 '<p>'+count.map((n,i)=>i&&n?reasons[i]+' ('+n+')':'').filter(Boolean).join(' · ')+'</p>'+
 topics.map((t,i)=>{
 const c=state.cards[i],miss=state.runs.map((r,k)=>r.answers[i]||r.why[i]?'<button onclick="report('+k+');el(\'testes\').scrollIntoView()">Tentativa '+(k+1)+' · '+(reasons[r.why[i]]||'rever')+'</button>':'').join('')
 return '<article><b>'+chapter(i)+'</b> · '+priority(i)+'<p>'+(c?(Date.now()>=c.due?'Revisar agora':'Rever em '+new Date(c.due).toLocaleString('pt-BR')):'Faça o diagnóstico')+'</p>'+miss+'<details><summary>'+t[5]+'</summary>'+t[6]+'</details><aside>'+retry(i,c?.step||0)+'</aside><label><input type="checkbox" '+(state.checks[i]?'checked':'')+' onchange="state.checks['+i+']=this.checked;save();render()"> Consigo fazer sem ajuda · '+t[4]+'</label></article>'
 }).join('')
}
start(0);render()


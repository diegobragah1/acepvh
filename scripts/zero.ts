import {banca} from '../src/data/zeroBanca'
import {fotos} from '../src/data/zeroFotos'
import fs from 'node:fs'
import {numeros} from '../src/data/zeroNumeros'
import {logica} from '../src/data/zeroLogica'
import {contagem} from '../src/data/zeroContagem'
import {mapa,provas} from '../src/data/zeroPlano'
import {examReview} from '../src/data/examReview'
import {erros} from '../src/data/fundErros'
import {aulas} from '../src/data/fundAulas'
import {normalizeAppData} from '../src/utils/normalizeData'
import {renderMathInHtml as math} from '../src/utils/math'
const data=normalizeAppData(JSON.parse(fs.readFileSync('data/app_data.json','utf8')))
const chapters={...numeros,...logica,...contagem}
const bank=JSON.parse(fs.readFileSync('public/ibgp824.json','utf8')).filter((q:any)=>q.guide)
const reviews=examReview.filter(q=>erros[q.number])
const topics=[5,7,8,6,2,6,6,6,6]
const causes=['Sinais e equivalência','Restrições de posição','Universo após a condição','Direção da inferência','Tempo e taxa inversa','Estratégia de hipóteses','Dupla contagem','Período e resto','Elemento e inclusão']
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const details=(t:string,b:string)=>'<details><summary>'+t+'</summary>'+b+'</details>'
const card=(s:string,o:string[],k:number,c:string)=>'<article>'+s+'<ol type="A">'+o.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+details('Conferir raciocínio','<b>'+String.fromCharCode(65+k)+'</b> · '+c)+'</article>'
const mini=(g:string[],k:number)=>{const opts=g.slice(k+1,k+3).sort();return card(g[k],opts,opts.indexOf(g[k+1]),g[k+3])}
const link=(n:number)=>'<a href="#c'+n+'">'+n+' · '+mapa[n-1][0]+'</a>'
const parts=mapa.map((m,i)=>{
 const n=i+1,id='rlm_'+n,g=aulas[id],l=data.lessons.find(a=>a.id===id)!
 const lines=chapters[id].split(/\r?\n/).map(t=>t.trim()).filter(Boolean)
 const body=lines.map((t,j)=>{
 if(t.startsWith('## '))return (t.includes('Q11 resolvida')?'<div id="logic"></div>':'')+'<h3 id="s'+n+'-'+j+'">'+esc(t.slice(3))+'</h3>'
 if(t.startsWith('? ')){
 if(!lines[j+1]?.startsWith('! '))throw Error(t)
 return '<article><b>Sua vez</b> · '+esc(t.slice(2))+details('Ver a resolução',esc(lines[j+1].slice(2)))+'</article>'}
 return t.startsWith('! ')?'':'<p>'+esc(t)+'</p>'
 }).join('')
 const items=bank.filter((q:any)=>(['Q3724417','Q2567931','Q1291680'].includes(q.id)?6:+q.guide.slice(-1))===n)
 const drills=l.blocks.flatMap(b=>b.questions||[])
 console.log(id,lines.join(' ').split(/\s+/).length,lines.filter(t=>t.startsWith('?')).length,items.length,drills.length)
 return `<section id="c${n}"><small>CAPÍTULO 0${n} · ACE / IBGP</small><h2>${m[0]}</h2>
 <aside><b>Antes de começar</b> · ${m[1]}.<br><b>Meta</b> · ${m[4]}<br>${m[2]}</aside>
 ${details('Conteúdo do edital e roteiro',esc(l.editalRef)+'<ol>'+lines.map((t,j)=>t.startsWith('## ')?'<li><a href="#s'+n+'-'+j+'">'+esc(t.slice(3))+'</a></li>':'').join('')+'</ol>')}
 ${body}
 ${n===4?details('Q20 · IBGP, Secretaria Escolar · média salarial','A equipe X tem 12 pessoas com média de 2 mil reais. Z tem 5 com média de 4,2 mil. Y tem média de 3 mil. A média geral é 2,8 mil. Entram seis pessoas recebendo 2,2 mil. Só X recebe aumento. Quanto subir para a média geral virar 3 mil?'+details('Ver conta em milhares','X soma 24 e Z soma 21. Chame de y a quantidade em Y. Temos 45 + 3y = 2,8 × (17 + y). Distribua o 2,8. Fica 45 + 3y = 47,6 + 2,8y. Tire 45 e 2,8y dos dois lados. Assim 0,2y = 2,6 e y = 13. Antes eram 30 pessoas, com total 84. As seis novas somam 13,2. Agora são 36 e o alvo é 36 × 3 = 108. Faltam 108 − 84 − 13,2 = 10,8. Só X aumenta. Divida por 24 e obtenha 0,45, ou 45%. A base do percentual é a folha de X.')):''}
 <h3>Exercícios individuais · autorais</h3>${mini(g,4)}${mini(g,8)}
 ${items.length?'<h3>IBGP · questões do acervo com resolução autoral</h3>'+items.map((q:any)=>details(q.id+' · '+q.topic,card(q.stem,q.opts,q.answer.charCodeAt(0)-65,q.note+'<p>'+banca[q.id]+'</p>')+'<a href="'+q.url+'">Consultar registro da questão</a>')).join(''):'<p>Sem questão anterior identificada neste recorte para o tema. Use os exercícios de estudo.</p>'}
 ${reviews.map((q,j)=>{if(topics[j]!==n)return ''
 const e=erros[q.number],p=q.practice
 return `<article id="q${q.number}"><small>CADERNO DE ERROS · PROVA DE SECRETARIA ESCOLAR</small><h3>Q${q.number} · ${q.topic}</h3><p>${q.context}</p><p>Marcada <b>${q.marked}</b> · Preliminar <b>${q.correct}</b></p><aside>${fotos[j]}</aside>${q.number===17?'<svg viewBox="0 0 340 180" role="img" aria-label="44 só no primeiro grupo, 8 comuns e 17 só no segundo"><circle cx="116" cy="90" r="75" fill="#8fdccd"/><circle cx="224" cy="90" r="75" fill="#609cc9" opacity=".6"/><g text-anchor="middle"><text x="94" y="76">Histórico</text><text x="94" y="108">44</text><text x="170" y="94">8</text><text x="246" y="76">R e V</text><text x="246" y="108">17</text></g></svg>':' '}<p>${e[1]}</p><p>${e[2]}</p><p>${e[3]}</p><ol>${q.steps.map(t=>'<li>'+t+'</li>').join('')}</ol><b>Em outra prova</b> · ${q.method}<h4>Refaça por etapas · treino autoral</h4>${mini(e,4)}${mini(e,8)}${card(p.stem,p.options,p.answer,p.explanation+'<p>'+e[12]+'</p>')}</article>`}).join('')}
 <h3>Mapa de revisão</h3><aside>${m[1]} → ${m[0]} → ${m[4]}<p>${m[3]}</p></aside>
 ${details('Cartão · '+m[5],m[6])}
 ${details('Aprofundamento · '+drills.length+' exercícios da apostila',drills.map((q,j)=>details('Exercício de estudo '+(j+1),card(math(q.q),q.options.map(o=>math(o)),q.ans,math(q.comment)))).join(''))}
 <p><a href="#testes">Testar aprendizagem</a> · <a href="#inicio">Voltar ao sumário</a></p></section>`
})
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lógica do zero · Diego · ACE</title><style>${fs.readFileSync('node_modules/katex/dist/katex.min.css','utf8').replace(/url\(([^)]+)\)/g,(_,f)=>f.endsWith('woff2')?'url(data:font/woff2;base64,'+fs.readFileSync('node_modules/katex/dist/'+f).toString('base64')+')':'local("KaTeX")')}
*{box-sizing:border-box}html{scroll-padding-top:68px}body{margin:auto;max-width:830px;padding:0 16px 80px;background:#f6f7f4;color:#192f40;font:17px/1.72 system-ui;overflow-wrap:anywhere}nav{position:sticky;top:0;background:#f6f7f4;display:flex;gap:14px;font-size:14px;padding:12px 0;z-index:4;border-bottom:1px solid #b8cdca}header,section,article,aside,details{border-radius:14px;padding:clamp(12px,3vw,26px);margin:18px 0}header{background:#103643;color:white}h1,h2,h3{line-height:1.23;letter-spacing:-.025em}h1{font-size:clamp(34px,7vw,58px);margin:20px 0}h2{font-size:30px}h3{margin-top:34px;font-size:22px}section,article,details{background:white;border:1px solid #d8e2e3}article article,details details{padding:10px;border:0;border-top:1px solid #ddd}aside,details[open]{background:#e4f4ee}summary,a{font-weight:700;color:#006451;cursor:pointer}summary{line-height:1.45}small{font-size:12px;font-weight:800;letter-spacing:.1em}button,select{font:inherit;font-size:15px;max-width:100%;padding:10px;border-radius:9px;border:1px solid #98b9b4;background:white;color:#16433f;cursor:pointer;margin:4px}button[aria-pressed=true],button.action{background:#075e56;color:white}ol,ul{padding-left:24px}li{margin:8px 0}table{border-collapse:collapse;width:100%;font-size:15px}td,th{padding:6px;border-bottom:1px solid #b9cbc8;text-align:left}tr.active{background:#ffedb9}label{display:block;padding:7px}img,.katex-display{max-width:100%;overflow:auto}p{white-space:pre-line}.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px}.cols a{background:white;border:1px solid #cfdddb;border-radius:10px;padding:12px;text-decoration:none} @media(max-width:500px){body{padding:0 9px;font-size:16px}nav{gap:9px;font-size:13px}td,th{font-size:13px;padding:3px}section article{padding:10px}}@media print{nav,button{display:none}section{break-before:page}body{font-size:12pt}}
</style></head><body id="inicio"><nav><a href="#inicio">Índice</a><a href="#plano">Prioridades</a><a href="#testes">Simulados</a><a href="#rever">Revisar</a></nav>
<header><small>PORTO VELHO · SEMUSA · ACE · IBGP</small><h1>Lógica do zero</h1>Diego · Agente de Combate às Endemias<br>Edital 25/2026 · Anexo IV retificado<p>Comece lendo uma frase. Depois represente a ideia com letras. Só use uma fórmula quando conseguir explicar o que cada parte faz.</p><button onclick="location.hash='c5'">Começar pela Q11 e seus fundamentos</button><button onclick="location.hash='c1'">Começar pelas contas</button></header>
<h2>Sumário</h2><div class="cols">${mapa.map((_,i)=>link(i+1)).join('')}</div>
<section id="plano"><h2>Onde investir seu tempo</h2><p>O <a href="https://novo.ibgpconcursos.com.br/rest/concurso/download/edital/24361?file=site%2Fanexos%2F790%2F04-+ANEXO+IV+-+CONTEUDOS+PROGRAM%C3%81TICOS_Ret+1.pdf#page=3">programa de ensino médio, página 3</a> orienta os capítulos. A divisão em oito é didática. Frações e leitura de sinais são pré-requisitos. Tautologia, contradição e contingência aprofundam tabelas. Quantificadores entram no programa. Não é preciso iniciar um curso separado de lógica de primeira ordem.</p>
<p>Seu registro aponta nove erros em dez questões de lógica de outra prova da IBGP (Secretaria Escolar, tipo C). <a href="https://novo.ibgpconcursos.com.br/rest/concurso/download/edital/25782/">Gabarito preliminar</a>. As correções reconstroem o raciocínio. A dificuldade com símbolos foi relatada por você. Os outros pontos abaixo são hipóteses a testar. Na Q20, a marcação B é compatível com o cálculo. Para verificar se foi um acerto seguro, tente a questão no capítulo 4 sem consultar a solução.</p>
<table><tr><th>Questão</th><th>Marcada → preliminar</th><th>Verificar</th></tr>${reviews.map((q,j)=>'<tr><td><a href="#q'+q.number+'">Q'+q.number+'</a></td><td>'+q.marked+' → '+q.correct+'</td><td>'+causes[j]+'</td></tr>').join('')}</table>
<p><b>Véspera</b> · Reserve 25 minutos para 11, 14 e 16. Depois use 25 para 17, 19 e 18. Faça uma pausa. Use mais 25 para 12, 13 e 15. Tente o primeiro teste e refaça os erros sem olhar. Se não conseguir explicar uma regra, retorne ao exemplo correspondente antes de avançar.</p>
<p><b>Plano completo</b> · Estude 1 a 4 em ordem para construir a base numérica. Depois 5 e 6 para ler regras e organizar informações. Termine com 7 antes de 8 para saber contar o universo de resultados.</p>
<p id="notice"></p><div id="matrix"></div>
<h3>Como ler os comandos da IBGP</h3><p>A amostra intencional inclui 19 registros do caderno exportado do Qconcursos. Há 9 de lógica proposicional, 3 de inferência ou quantificadores, 3 de sequências, 2 de contagem e 2 de probabilidade, agrupados pelo objetivo principal. Não é uma estimativa de frequência na próxima prova. As letras desses registros são resoluções autorais sem confirmação oficial.</p>
<p><b>Entrada</b> · Q3865542 pede identificar o que NÃO é proposição. Circule a negativa antes de ler as opções. Uma afirmação falsa continua sendo proposição. Q2380668 testa a diferença com uma pergunta.</p>
<p><b>Intermediário</b> · Q3707806 pede a quebra de uma condição. Q2380669 pede outra maneira de preservar a condição. Leia o verbo do comando antes de inverter qualquer sinal.</p>
<p><b>Várias etapas</b> · Q4350304 alterna repetição permitida e proibida. Desenhe uma casa por posição. Q2567931 pede soma dentro de limites e a sequência pode voltar à faixa após sair. Q3865549 exige distinguir a ordem das retiradas. Os níveis são avaliações pedagógicas.</p></section>
${parts.join('')}
<section id="testes"><h2>Simulados autorais</h2><p>Um item por capítulo em cada rodada. Distribuição para diagnóstico, sem previsão de pesos da banca. Faça primeiro sem consulta. Se chutou, registre isso na revisão.</p><div id="exam"></div></section>
<section id="rever"><h2>Caderno e reteste</h2><p>Após cada tentativa, indique a dificuldade. Um acerto isolado não encerra o assunto. Refaça com números ou contexto diferentes. Seu histórico fica neste navegador e neste endereço.</p><div id="history"></div></section>
<script>const topics=${JSON.stringify(mapa)},tests=${JSON.stringify(provas)},bases=${JSON.stringify(aulas)},paths=${JSON.stringify(topics)};${fs.readFileSync('scripts/zero-client.js','utf8')}</script></body></html>`
fs.writeFileSync('public/logica.html',html)



fs.writeFileSync('logica.html',html)

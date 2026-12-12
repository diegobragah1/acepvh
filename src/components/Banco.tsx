import {Base} from './Base'
import {useState} from 'react'
type Item={id:string,url:string,stem:string,opts:string[],subject:string,topic:string,answer?:string,note?:string,guide?:string}
export default function Banco(){
 const [items,set]=useState<Item[]>([]),[error,fail]=useState(false)
 const [subject,S]=useState('RLM'),[topic,T]=useState(''),[only,O]=useState(true),[index,I]=useState(0),[pick,P]=useState('')
 const group=items.filter(x=>(!subject||x.subject===subject)&&(!only||x.answer))
 const list=group.filter(x=>!topic||x.topic===topic),q=list[index]
 function go(i:number){I(i);P('')}
 async function load(){
  fail(false)
  try{const r=await fetch('./ibgp824.json');if(!r.ok)throw Error();set(await r.json())}catch{fail(true)}
 }
 const btn='rounded-lg border p-2 font-semibold disabled:opacity-40'
 return <details id="banco824" className="bg-white text-slate-900 rounded-xl border p-4 space-y-3" onToggle={e=>{if(e.currentTarget.open&&!items.length)load()}}>
 <summary className="font-bold cursor-pointer text-teal-800">IBGP · 19 de lógica comentadas · Banco de 824 questões</summary>
 {error?<button onClick={load}>Falha ao carregar. Tentar novamente</button>:!items.length?'Carregando…':<>
 <p className="text-sm">{items.filter(x=>x.answer).length} resoluções autorais, sem confirmação pelo gabarito oficial. A classificação automática das demais pode conter erros. Imagens externas exigem internet.</p>
 <div className="flex flex-wrap items-center gap-2">
 <select className={btn} aria-label="Matéria" value={subject} onChange={e=>{S(e.target.value);T('');go(0)}}><option value="">Todas as matérias</option><option>Português</option><option>RLM</option></select>
 <select className={btn+' max-w-full'} aria-label="Assunto" value={topic} onChange={e=>{T(e.target.value);go(0)}}><option value="">Todos os assuntos</option>{Array.from(new Set(group.map(x=>x.topic))).sort().map(t=><option key={t}>{t}</option>)}</select>
 <label><input type="checkbox" checked={only} onChange={e=>{O(e.target.checked);T('');go(0)}}/> Só comentadas</label></div>
 {q&&<><div className="flex flex-wrap gap-2 items-center"><button className={btn} disabled={!index} onClick={()=>go(index-1)}>Anterior</button>
 <select aria-label="Questão IBGP" className={btn} value={index} onChange={e=>go(+e.target.value)}>{list.map((x,i)=><option key={x.id} value={i}>{i+1} · {x.id}{x.answer?' ✓':''}</option>)}</select> de {list.length}
 <button className={btn} disabled={index===list.length-1} onClick={()=>go(index+1)}>Próxima</button></div>
 {q.guide&&<Base key={q.id} id={q.guide} compact/>}<p className="font-bold">{q.subject} · {q.topic}</p>
 <a className="underline text-teal-800" href={q.url} target="_blank" rel="noreferrer">Abrir {q.id} no Qconcursos</a>
 <div className="break-words overflow-auto leading-relaxed [&_img]:max-w-full [&_p]:mb-2" dangerouslySetInnerHTML={{__html:q.stem}}/>
 {q.opts.map((o,i)=>{const l='ABCDE'[i];return <button key={q.id+l} onClick={()=>P(l)} aria-pressed={pick===l} className={'flex w-full gap-3 p-3 text-left rounded-lg border '+(pick&&q.answer===l?'bg-green-100':pick===l?q.answer?'bg-red-100':'bg-blue-100':'')}><b>{l}</b><div className="min-w-0 overflow-auto break-words" dangerouslySetInnerHTML={{__html:o}}/></button>})}
 <div aria-live="polite" className="rounded-xl p-3 bg-slate-100">{!q.answer?'Resolução pendente. Você pode marcar uma opção para comparar com a fonte.':!pick?'Escolha uma alternativa para ver a resolução.':<><b>{pick===q.answer?'Acertou!':'Você marcou '+pick+'.'} Resposta comentada · {q.answer}</b><p className="mt-2">{q.note}</p><button className={btn} onClick={()=>P('')}>Refazer</button></>}</div></>}
 </>}
 </details>
}

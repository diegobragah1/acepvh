import {useApp} from '../context/AppContext'
import {QuestionCard} from '../features/questions/QuestionCard'
import {useState} from 'react'
import {Base,guides} from './Base'
export function Sprint(){
 const {appData}=useApp()
 const [id,lesson]=useState('rlm_5'),[pos,go]=useState(0),[ans,pick]=useState<number>()
 const all=(appData?.lessons||[]).filter(l=>l.id.startsWith('rlm_'))
 const qs=all.find(l=>l.id===id)?.blocks.flatMap(b=>b.questions||[])||[]
 const q=qs[pos]
 return <details className="bg-white p-4 border rounded-xl space-y-3" id="sprint">
 <summary className="font-bold cursor-pointer text-teal-900">Treinar as 8 aulas de lógica · {all.reduce((n,l)=>n+l.blocks.reduce((t,b)=>t+(b.questions?.length||0),0),0)} questões da apostila</summary>
 <p>Escolha um tema. Comece pelos dois exemplos guiados e tente o nível 3 sem consultar a explicação.</p>
 <div className="flex flex-wrap gap-2">{all.map(l=><button key={l.id} onClick={()=>{lesson(l.id);go(0);pick(undefined)}} className={'text-left text-sm rounded-lg border p-2 '+(id===l.id?'bg-teal-800 text-white':'')}>{l.num} · {guides[l.id]?.[0]}</button>)}</div>
 <Base id={id}/>
 {q&&<><div className="flex gap-2 flex-wrap items-center font-bold">Nível 3 · <select aria-label="Questão da aula" className="rounded border p-2" value={pos} onChange={e=>{go(+e.target.value);pick(undefined)}}>{qs.map((_,i)=><option key={i} value={i}>{i+1} de {qs.length}</option>)}</select></div>
 <QuestionCard key={id+pos} question={q} index={pos} selectedOption={ans} onSelectOption={pick}/>
 {ans!==undefined&&<button className="rounded-lg bg-teal-800 text-white p-2" onClick={()=>{go((pos+1)%qs.length);pick(undefined)}}>{pos+1===qs.length?'Voltar à primeira':'Próxima questão'}</button>}</>}
 </details>
}

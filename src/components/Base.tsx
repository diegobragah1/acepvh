import {extras} from '../data/fundExtras'
import {useState} from 'react'
import {erros} from '../data/fundErros'
import {aulas} from '../data/fundAulas'
import {outras} from '../data/fundOutras'
export const guides:Record<string,string[]>={...aulas,...outras,...erros,...extras}
const btn='border rounded-lg px-3 py-2 text-left bg-white text-slate-800 hover:border-teal-700'
function Truth(){
 const [v,set]=useState([true,false,true])
 const [h,l,o]=v
 const vf=(b:boolean)=>b?'V':'F'
 const rows=[[true,true],[true,false],[false,true],[false,false]]
 return <div className="space-y-3 rounded-xl bg-white p-3 border">
 <h4 className="font-bold">Laboratório da promessa</h4>
 <p>Se passar na prova (P), ganha um livro (Q). Só há promessa quebrada quando você passa e fica sem o livro. Se não passar, ganhar um presente continua permitido.</p>
 <p>V significa verdadeiro e F significa falso. Leia ¬ como “não”, ∧ como “e”, ∨ como “ou, inclusive ambos” e → como “se… então”. Os parênteses juntam uma ideia. O sinal ≡ indica resultados iguais em todos os casos.</p>
 <table className="w-full text-center text-xs sm:text-sm"><caption className="text-left py-2">Compare as duas últimas colunas</caption><thead><tr>{['P','Q','¬P','P ∧ Q','P ∨ Q','P → Q','¬P ∨ Q'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{rows.map(([p,q],i)=><tr key={i} className={i===1?'bg-amber-100':'border-b'}>{[p,q,!p,p&&q,p||q,!p||q,!p||q].map((x,j)=><td key={j} className="py-2">{vf(x)}</td>)}</tr>)}</tbody></table>
 <p>Na linha amarela, P é verdadeiro e Q é falso. Negar P dá falso. Como o “ou” precisa de pelo menos um verdadeiro, as duas últimas colunas dão falso. Nas outras três linhas, as duas dão verdadeiro.</p>
 <h4 className="font-bold">Mude uma letra na Q11</h4>
 <div className="flex flex-wrap gap-2">{['H','L','O'].map((n,i)=><button type="button" className={btn} key={n} aria-pressed={v[i]} onClick={()=>set(v.map((b,j)=>i===j?!b:b))}>{n} = {vf(v[i])}</button>)}</div>
 <div aria-live="polite" className="space-y-2">
 <p>① O vale {vf(o)}, então ¬O vale {vf(!o)}. Junte L com ¬O usando “ou”. Obtemos {vf(l)} ∨ {vf(!o)} = {vf(l||!o)}.</p>
 <p>② H → (L ∨ ¬O) vira {vf(h)} → {vf(l||!o)}. Resultado <b>{vf(!h||l||!o)}</b>.</p>
 <p>③ H ∧ O vale {vf(h&&o)}. Assim, (H ∧ O) → L vira {vf(h&&o)} → {vf(l)}. Resultado <b>{vf(!(h&&o)||l)}</b>.</p>
 <p className="bg-amber-50 p-2">E se você trocasse O por ¬O na segunda fórmula? (H ∧ ¬O) → L daria {vf(!(h&&!o)||l)}. {l||!h?'Experimente H verdadeiro e L falso para ver a diferença.':'Os resultados divergem. Um único exemplo já elimina essa troca.'}</p></div>
 </div>
}
function Mini({g,k,id}:{g:string[],k:number,id:string}){
 const [choice,set]=useState(-1)
 const flip=(id.split('').reduce((n,c)=>n+c.charCodeAt(0),0)+(k===8?1:0))%2
 return <div className="rounded-xl bg-white border p-3 space-y-2" data-stage={k}>
 <p className="font-bold text-teal-800">{k===4?'Nível 1 · Reconheça a regra':'Nível 2 · Aplique em outro caso'}</p>
 <p>{g[k]}</p>
 {[0,1].map(i=><button type="button" key={i} aria-pressed={choice===i} className={btn+' block w-full '+(choice>=0&&i===flip?'border-teal-700 font-bold':'')} onClick={()=>set(i)}>{i?'B':'A'}) {g[k+(i===flip?1:2)]}</button>)}
 {choice>=0&&<div aria-live="polite"><b>{choice===flip?'Acertou!':'Vamos corrigir.'} Resposta {flip?'B':'A'}.</b> {g[k+3]} <button className="underline" onClick={()=>set(-1)}>Refazer</button></div>}
 </div>
}
export function Base({id,compact=false}:{id:string,compact?:boolean}){
 const g=guides[id]
 if(!g)return null
 const body=<div key={id} className="min-w-0 break-words space-y-3 text-sm sm:text-base leading-relaxed font-normal text-slate-800 bg-teal-50 p-3 sm:p-5 rounded-xl" data-guide={id}>
 <h3 className="text-lg font-extrabold text-teal-900">{g[0]}</h3>
 <p className="whitespace-pre-line">{g[1]}</p>
 {(id==='11'||id==='rlm_5')&&<Truth/>}
 <div className="bg-white border-l-4 border-teal-600 p-3"><b>Imagine esta situação</b><p className="whitespace-pre-line">{g[2]}</p></div>
 <p className="whitespace-pre-line">{g[3]}</p>
 <Mini id={id} g={g} k={4}/><Mini id={id} g={g} k={8}/>
 </div>
 return compact?<details key={id} className="my-3"><summary className="cursor-pointer text-teal-800 font-bold py-2">Aprender do zero · {g[0]}</summary>{body}</details>:body
}


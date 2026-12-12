import {Sprint} from './Sprint'
import {Base,guides} from './Base'
import Banco from './Banco'
import React, { useMemo, useState } from 'react';
import { examReview, REVIEW_KEY_URL, REVIEW_NOTICE } from '../data/examReview';

const STORAGE_KEY = 'ace_exam_review_343_c_v1';
type Progress = { reviewed: number[]; answers: Record<number, number> };
function loadProgress(): Progress {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      reviewed: Array.isArray(raw.reviewed) ? [...new Set<number>(raw.reviewed.filter((n: unknown) => examReview.some(q => q.number === n)))] : [],
      answers: Object.fromEntries(Object.entries(raw.answers || {}).filter(([n, a]) => examReview.some(q => q.number === Number(n) && Number.isInteger(a) && Number(a) >= 0 && Number(a) < q.practice.options.length)).map(([n, a]) => [Number(n), Number(a)])),
    };
  } catch { return { reviewed: [], answers: {} }; }
}
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
function offline(n:number){
 const g=guides[n]
 if(!g)return ''
 return g.slice(0,4).map(t=>'<p>'+esc(t)+'</p>').join('')+[4,8].map(k=>'<p>'+esc(g[k])+'</p><ol>'+g.slice(k+1,k+3).sort().map(o=>'<li>'+esc(o)+'</li>').join('')+'</ol><details><summary>Conferir</summary>'+esc(g[k+1])+' — '+esc(g[k+3])+'</details>').join('')
}
function downloadGuide() {
  const content = examReview.map(q => `<article><h2>Q${q.number} — ${esc(q.topic)}</h2><p>${esc(q.subject)} · Marcada ${q.marked} → gabarito preliminar ${q.correct}</p><p>${esc(q.context)}</p>${offline(q.number)}<h3>Entenda o conceito</h3><p>${esc(q.concept)}</p><h3>Onde a escolha se afasta da regra</h3><p>${esc(q.confusion)}</p><h3>Resolução passo a passo</h3><ol>${q.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><h3>Como resolver questões parecidas</h3><p>${esc(q.method)}</p><h3>Treino autoral</h3><p>${esc(q.practice.stem)}</p><ol type="A">${q.practice.options.map(s => `<li>${esc(s)}</li>`).join('')}</ol><details><summary>Gabarito e explicação</summary><p>${String.fromCharCode(65+q.practice.answer)}. ${esc(q.practice.explanation)}</p><p>${esc(guides[q.number]?.[12]||"")}</p></details>${q.source ? `<p><a href="${esc(q.source.url)}">${esc(q.source.label)}</a></p>` : ''}</article>`).join('');
  const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aprender com os erros — IBGP</title><style>body{font:17px/1.7 system-ui;color:#172033;max-width:950px;margin:auto;padding:24px}article{border-top:2px solid #cbd5e1;padding:20px 0}li{margin:8px 0}a{color:#0f766e}h1,h2,h3{line-height:1.3}@media print{details{display:block}details>*{display:block!important}}</style><h1>Aprender com os erros — 28 questões</h1><p>${esc(REVIEW_NOTICE)}</p><p><a href="${REVIEW_KEY_URL}">Gabarito preliminar oficial</a></p>${content}</html>`;
  const url = URL.createObjectURL(new Blob([html], {type:'text/html;charset=utf-8'}));
  const a = document.createElement('a'); a.href = url; a.download = 'analise-didatica-ibgp-28-erros.html'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const TabExamReview: React.FC = () => {
  const [subject, setSubject] = useState('Todas');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(11);
  const [onlyPending, setOnlyPending] = useState(false);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [storageError, setStorageError] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const subjects = [...new Set(examReview.map(q => q.subject))];
  const filtered = useMemo(() => examReview.filter(q =>
    (subject === 'Todas' || q.subject === subject) &&
    (!onlyPending || !progress.reviewed.includes(q.number)) &&
    `${q.number} ${q.topic} ${q.concept}`.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))
  ), [subject, query, onlyPending, progress.reviewed]);
  const item = filtered.find(q => q.number === selected) || filtered[0];
  const score = examReview.filter(q => progress.answers[q.number] === q.practice.answer).length;
  function update(next: Progress) {
    setProgress(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setStorageError(false); } catch { setStorageError(true); }
  }
  function choose(n: number) { setSelected(n); setShowExplanation(false); }
  const answered = item ? progress.answers[item.number] : undefined;
  return <section className="space-y-4" aria-label="Análise didática da prova">
    <div className="rounded-2xl bg-slate-900 text-white p-4 sm:p-6 space-y-3">
      <p className="text-xs font-bold text-teal-300 uppercase tracking-wide">Caderno de erros · IBGP</p>
      <h2 className="text-xl sm:text-2xl font-extrabold">Aprender com os erros</h2>
      <p className="text-sm text-slate-200">28 correções explicadas e 28 exercícios novos. Entenda a regra, refaça a resolução e teste se consegue aplicá-la em outra situação.</p>
      <div className="flex flex-wrap gap-3 text-sm"><span>{progress.reviewed.length}/28 correções revisadas</span><span>{score}/28 treinos corretos</span></div>
      <button onClick={downloadGuide} className="rounded-lg bg-teal-600 px-3 py-2 font-bold text-sm hover:bg-teal-500">Baixar guia completo</button>
      <a href="https://www.qconcursos.com/questoes-de-concursos/questoes?notebook_ids%5B%5D=15901685" target="_blank" rel="noreferrer" className="inline-block text-sm underline ml-3">Caderno IBGP: Português e Lógica</a>
    </div>

    <div className="p-4 bg-white rounded-xl border space-y-2">
      <h3 className="font-extrabold">Revisão de véspera · 3 blocos de 25 minutos</h3>
      <p className="text-sm">Escolha uma questão. Antes de ver o gabarito, explique em voz alta por que escolheu a resposta. No fim, refaça sem ajuda as que errou.</p>
      {[[11,14,16],[17,19,18],[12,13,15]].map((row,j)=><div key={j} className="flex flex-wrap gap-2 items-center"><b className="text-sm">{['1 · Condições e dedução','2 · Grupos e ciclos','3 · Contagem, chance e produção'][j]}</b>{row.map(n=><button className="rounded-lg px-3 py-2 bg-teal-50 text-teal-900 font-bold" key={n} onClick={()=>{setOnlyPending(false);setQuery('');setSubject('Raciocínio Lógico');choose(n);requestAnimationFrame(()=>document.getElementById('review-current')?.scrollIntoView())}}>Q{n}</button>)}</div>)}
    </div>
    <a href="./logica.html" className="block text-center rounded-xl bg-teal-800 text-white p-3 font-bold my-2">Lógica do zero · Apostila e simulados</a>
<Sprint/><Banco/>
    <details className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm">
      <summary className="font-bold cursor-pointer">Sobre esta prova e o resultado</summary>
      <p className="mt-2">{REVIEW_NOTICE}</p>
      <p className="mt-2">Se a lista dos 28 erros estiver completa, o resultado é de 22/50 acertos (44%), sem pesos. Acertos presumidos: Português 7/10; RLM 1/10; Gerais 1/5; Legislação 7/10; Específicos 6/15. Priorize RLM, começando por equivalências, conjuntos, contagem e taxas.</p>
      <p className="mt-2">Na foto, Q3 e Q46 têm marcações diferentes da lista informada. As letras da lista foram preservadas; a folha de respostas é o registro definitivo. A análise identifica diferenças conceituais, sem presumir a causa pessoal do erro.</p>
      <a href={REVIEW_KEY_URL} target="_blank" rel="noreferrer" className="text-teal-800 underline inline-block mt-2">Consultar gabarito preliminar oficial</a>
    </details>
    <div className="bg-white border border-slate-200 rounded-xl p-3 grid sm:grid-cols-2 gap-3">
      <label className="text-sm font-semibold">Matéria<select aria-label="Matéria da análise" value={subject} onChange={e => {setSubject(e.target.value);setShowExplanation(false);}} className="mt-1 block w-full rounded-lg border border-slate-300 p-2 bg-white"><option>Todas</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label>
      <label className="text-sm font-semibold">Buscar assunto ou número<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setShowExplanation(false);}} className="mt-1 block w-full rounded-lg border border-slate-300 p-2" placeholder="Ex.: condicional, estoque, 33" /></label>
      <label className="text-sm flex gap-2 items-center"><input type="checkbox" checked={onlyPending} onChange={e=>setOnlyPending(e.target.checked)} />Mostrar somente revisões pendentes</label>
      <p className="text-xs text-slate-500">Seu progresso fica salvo neste navegador. Refaça o treino em outro dia antes de considerar o assunto dominado.</p>
    </div>
    {storageError && <p role="alert" className="text-sm text-amber-800">O navegador não permitiu salvar o progresso. As respostas continuam disponíveis nesta sessão.</p>}
    <nav aria-label="Questões da análise" className="flex flex-wrap gap-2">{filtered.map(q=><button key={q.number} onClick={()=>choose(q.number)} aria-pressed={q.number===item?.number} className={`px-3 py-2 rounded-lg border text-sm font-bold ${q.number===item?.number?'bg-teal-700 border-teal-700 text-white':'bg-white border-slate-300 text-slate-700'}`}>Q{q.number}{progress.reviewed.includes(q.number)?' ✓':''}</button>)}</nav>
    {!item ? <p className="p-5 bg-white rounded-xl">Nenhuma questão corresponde ao filtro. Altere a busca ou desmarque o filtro de pendências.</p> : <article id="review-current" style={{scrollMarginTop:110}} key={item.number} className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-5 break-words">
      <header className="border-b border-slate-200 pb-4 space-y-2">
        <p className="text-xs font-bold text-teal-700">{item.subject}</p><h3 className="text-lg sm:text-xl font-extrabold">Q{item.number} — {item.topic}</h3>
        <p className="text-sm">Resposta informada: <b>{item.marked}</b> · Gabarito preliminar: <b className="text-teal-700">{item.correct}</b></p>
        <p className="text-sm leading-relaxed text-slate-600">{item.context}</p>
      </header>
      <Base id={String(item.number)}/>
      <div><h4 className="font-extrabold mb-2">1. Entenda o conceito</h4><p className="text-sm leading-relaxed">{item.concept}</p></div>
      <div className="rounded-xl p-3 bg-rose-50"><h4 className="font-extrabold text-rose-900 mb-2">2. Onde a escolha se afasta da regra</h4><p className="text-sm leading-relaxed">{item.confusion}</p></div>
      <div><h4 className="font-extrabold mb-2">3. Resolução passo a passo</h4><ol className="list-decimal pl-5 space-y-3 text-sm leading-relaxed">{item.steps.map((s,i)=><li key={i}>{s}</li>)}</ol></div>
      <div className="rounded-xl p-3 bg-teal-50"><h4 className="font-extrabold text-teal-900 mb-2">4. Como resolver questões parecidas</h4><p className="text-sm leading-relaxed">{item.method}</p></div>
      {item.source && <a className="inline-block text-sm text-teal-800 underline" href={item.source.url} target="_blank" rel="noreferrer">Fonte: {item.source.label}</a>}
      <fieldset className="border border-slate-200 rounded-xl p-3 sm:p-4 space-y-3">
        <legend className="font-extrabold px-1">5. Agora resolva uma nova questão</legend>
        <p className="text-xs font-bold text-slate-500">Treino autoral — não é uma questão oficial da prova</p><p className="text-sm font-semibold leading-relaxed">{item.practice.stem}</p>
        <div className="space-y-2">{item.practice.options.map((o,i)=><button key={i} aria-pressed={answered===i} onClick={()=>{update({...progress,answers:{...progress.answers,[item.number]:i}});setShowExplanation(true);}} className={`block text-left w-full rounded-lg border p-3 text-sm ${answered===i?'border-teal-700 bg-teal-50':'border-slate-300 hover:bg-slate-50'}`}>{String.fromCharCode(65+i)}) {o}</button>)}</div>
        {answered!==undefined && <p role="status" className={`text-sm font-bold ${answered===item.practice.answer?'text-teal-800':'text-rose-800'}`}>{answered===item.practice.answer?'Você acertou.':'Reveja o raciocínio.'} Resposta: {String.fromCharCode(65+item.practice.answer)}.</p>}
        <button className="text-sm text-teal-800 underline" onClick={()=>setShowExplanation(!showExplanation)} aria-expanded={showExplanation}>{showExplanation?'Ocultar explicação':'Ver gabarito explicado'}</button>
        {showExplanation && <p className="text-sm leading-relaxed bg-slate-50 rounded-lg p-3">{String.fromCharCode(65+item.practice.answer)}) {item.practice.explanation}</p>}
        {showExplanation && guides[item.number]?.[12] && <p className="text-sm whitespace-pre-line">{guides[item.number][12]}</p>}
        {answered!==undefined&&<button className="ml-2 text-sm underline" onClick={()=>{const answers={...progress.answers};delete answers[item.number];update({...progress,answers});setShowExplanation(false)}}>Refazer treino</button>}
      </fieldset>
      <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={progress.reviewed.includes(item.number)} onChange={e=>update({...progress,reviewed:e.target.checked?[...progress.reviewed,item.number]:progress.reviewed.filter(n=>n!==item.number)})} />Marcar esta correção como revisada</label>
    </article>}
  </section>;
};


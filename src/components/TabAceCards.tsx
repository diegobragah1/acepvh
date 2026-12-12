import React, { useState } from 'react';

const pageCounts = [24, 24, 24, 24, 30, 36, 30, 30, 24, 18];
const cards = pageCounts.flatMap((count, index) =>
  Array.from({ length: count }, (_, page) => ({ module: index + 1, page: page + 1 })),
);

export function TabAceCards() {
  const [index, setIndex] = useState(0);
  const card = cards[index];
  const imagePath = `cards-ace/${card.module}/${String(card.page).padStart(3, '0')}.webp`;
  const imageUrl = new URL(imagePath, document.baseURI).href;
  const buttonStyle = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-40';

  return (
    <section className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-xl font-extrabold text-slate-900">ACE em Cards</h1>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold">
          Módulo
          <select
            value={card.module}
            className="rounded-lg border border-slate-300 bg-white p-2"
            onChange={event => {
              const module = Number(event.target.value);
              setIndex(cards.findIndex(item => item.module === module));
            }}
          >
            {pageCounts.map((count, i) => (
              <option key={i} value={i + 1}>{String(i + 1).padStart(2, '0')} · {count} cards</option>
            ))}
          </select>
        </label>
        <p aria-live="polite" className="text-sm text-slate-700">
          Card {card.page} de {pageCounts[card.module - 1]} · {index + 1}/{cards.length} no total
        </p>
      </div>
      <nav aria-label="Navegação dos cards" className="flex justify-between gap-2">
        <button type="button" className={buttonStyle} disabled={index === 0}
          onClick={() => setIndex(index - 1)}>Anterior</button>
        <button type="button" className={buttonStyle} disabled={index === cards.length - 1}
          onClick={() => setIndex(index + 1)}>Próximo</button>
      </nav>
      <a href={imageUrl} target="_blank" rel="noreferrer" className="block">
        <img src={imageUrl} width={1013} height={1432}
          alt={`Card ilustrado ${card.page} do módulo ${card.module}. Abrir imagem ampliada.`}
          className="mx-auto h-auto w-full rounded-xl border border-slate-200 bg-white" />
      </a>
    </section>
  );
}

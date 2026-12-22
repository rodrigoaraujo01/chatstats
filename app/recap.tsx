'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { SiteLocale } from './site';

// The app's own recap of its built-in sample chat, one picture per card, in the order the pack deals them.
const copy = {
  en: {
    dir: 'en', overline: 'NEW IN CHATSTATS', title: 'Recap',
    text: 'Your WhatsApp group’s year, in a pack of cards.', more: 'Who never stopped talking, who was up after 10 PM, who sent all those voice notes.',
    pack: 'Sealed pack of recap cards. Tear it open.', tear: 'Tear it open', prev: 'Previous card', next: 'Next card', again: 'Deal again', sample: 'SAMPLE CHAT',
    facts: ['The first two cards are free', 'Opens right inside WhatsApp', 'Your chat never leaves your iPhone'],
    wallTitle: ['Who gets', 'which card?'], wallText: 'Send the pack to the group. Everyone flips through it inside WhatsApp, with nothing to install.',
    cards: ['The Whole Year', 'The Big Talker', 'The Group Novel', 'The Icebreaker', 'The Podcaster', 'The Novelist', 'The Biggest Day', 'The Photographer', 'The GIF Dealer', 'The Sticker Book', 'The Usual Time', 'The Web Surfer', 'The Good News', 'The Director', 'The Group’s Face', 'The Lunch Breaker', 'The Librarian', 'The Night Owl', 'Never Missed a Day', 'The Early Bird'],
  },
  'pt-BR': {
    dir: 'pt', overline: 'NOVIDADE NO CHATSTATS', title: 'Retrospectiva',
    text: 'O ano do seu grupo do WhatsApp em um pacote de cartas.', more: 'Quem não parou de falar, quem virou coruja, quem mandou aquele monte de áudio.',
    pack: 'Pacote fechado de cartas da retrospectiva. Rasgue para abrir.', tear: 'Rasgue o pacote', prev: 'Carta anterior', next: 'Próxima carta', again: 'Ver de novo', sample: 'CONVERSA DE EXEMPLO',
    facts: ['As duas primeiras cartas são grátis', 'Abre dentro do próprio WhatsApp', 'A conversa não sai do seu iPhone'],
    wallTitle: ['Quem leva', 'qual carta?'], wallText: 'Mande o pacote no grupo. Todo mundo abre dentro do WhatsApp, sem instalar nada.',
    cards: ['O ano inteiro', 'Matraca do grupo', 'O livro do grupo', 'Quebrador de gelo', 'Podcaster', 'Romancista', 'O dia mais cheio', 'Paparazzi', 'Traficante de GIFs', 'Álbum de figurinhas', 'A hora do grupo', 'Surfista da web', 'Boas notícias', 'Cineasta', 'A cara do grupo', 'Rei do almoço', 'Bibliotecário', 'Coruja da noite', 'Sem pular um dia', 'Madrugador'],
  },
} as const;

const fan = [17, 1, 8, 11]; // the cards that peek out from behind the sealed pack

export function Recap({ locale, store }: { locale: SiteLocale; store: React.ReactNode }) {
  const t = copy[locale];
  const total = t.cards.length;
  const src = (index: number) => `/recap/${t.dir}/card${String(index + 1).padStart(2, '0')}.webp`;
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const last = at === total - 1;
  const go = (step: number) => setAt(now => Math.min(total - 1, Math.max(0, now + step)));

  return <>
    <section className="recap-hero wrap" id="recap">
      <div className="recap-copy">
        <div className="overline"><span className="live-dot" /> {t.overline}</div>
        <h1>{t.title}<br /><em>2026</em></h1>
        <p>{t.text} <span>{t.more}</span></p>
      </div>
      <div className={`recap-stage ${open ? 'is-open' : ''}`}>
        <div className="recap-table">
          {fan.map((card, index) => <img className={`fan-card fan-${index}`} src={src(card)} alt="" width="480" height="704" key={card} />)}
          <div className="deck" aria-hidden={!open}
            onPointerDown={event => { startX.current = event.clientX; swiped.current = false; }}
            onPointerUp={event => {
              const moved = startX.current === null ? 0 : event.clientX - startX.current;
              startX.current = null;
              if (Math.abs(moved) > 35) { swiped.current = true; go(moved < 0 ? 1 : -1); }
            }}
            onPointerCancel={() => { startX.current = null; }}
            onClick={() => { if (open && !swiped.current) go(1); }}>
            {t.cards.map((name, index) => {
              const offset = index - at;
              if (offset < -1 || offset > 3) return null;
              return <img className="deck-card" data-offset={offset} src={src(index)} alt={offset === 0 ? name : ''} width="480" height="704" draggable={false} key={name} />;
            })}
          </div>
          <button type="button" className="pack" onClick={() => setOpen(true)} aria-label={t.pack} tabIndex={open ? -1 : 0} aria-hidden={open}>
            <span className="pack-top" style={{ backgroundImage: `url(/recap/${t.dir}/pack.webp)` }} />
            <span className="pack-body" style={{ backgroundImage: `url(/recap/${t.dir}/pack.webp)` }} />
          </button>
          <i className="spark s1" /><i className="spark s2" /><i className="spark s3" /><i className="spark s4" />
        </div>
        <div className="deck-bar">
          {open ? <>
            <button type="button" onClick={() => go(-1)} disabled={at === 0} aria-label={t.prev}><ArrowLeft size={20} /></button>
            <span aria-live="polite"><b>{t.cards[at]}</b><small>{at + 1} / {total} · {t.sample}</small></span>
            <button type="button" onClick={() => last ? setAt(0) : go(1)} aria-label={last ? t.again : t.next}><ArrowRight size={20} /></button>
          </> : <button type="button" className="tear" onClick={() => setOpen(true)}>{t.tear} <ArrowRight size={18} /></button>}
        </div>
      </div>
      <div className="recap-cta">{store}<ul>{t.facts.map(fact => <li key={fact}><Check size={15} />{fact}</li>)}</ul></div>
    </section>
    <section className="recap-wall">
      <div className="wrap wall-copy"><h2>{t.wallTitle[0]} <em>{t.wallTitle[1]}</em></h2><p>{t.wallText}</p></div>
      <div className="wall-rows" aria-hidden="true">
        {[0, 10].map(from => <div className="wall-row" key={from}>{[0, 1].map(copyNo => <div key={copyNo}>{t.cards.slice(from, from + 10).map((name, index) => <img src={src(from + index)} alt="" width="480" height="704" loading="lazy" key={name} />)}</div>)}</div>)}
      </div>
    </section>
  </>;
}

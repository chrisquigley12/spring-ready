import { useEffect, useRef, useState } from 'react';
import { plural } from '../lib/dates.ts';
import { contentDayOn } from '../lib/plan.ts';
import { buildQueue, GRADES, gradeCard, nextBox, WAITS, type Grade, type ReviewItem } from '../lib/scheduler.ts';
import type { State } from '../lib/state.ts';
import { Page } from '../ui/bits.tsx';
import { plan } from '../ui/data.ts';
import { deck, getState, getToday, update, useApp, useToday } from '../ui/store.ts';

const NAMES: Record<Grade, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' };
/** Backticks in a card become code. Everything else is plain text. */
const CardText = ({ text }: { text: string }) => <>{text.split(/(```[\s\S]*?```|`[^`]+`)/g).map((t, i) => t.startsWith('```') ? <pre key={i} tabIndex={0}><code>{t.replace(/^```\w*\n?|\n?```$/g, '')}</code></pre>
  : t.startsWith('`') && t.length > 1 ? <code key={i}>{t.slice(1, -1)}</code> : t)}</>;

export default function Review() {
  const s = useApp(), today = useToday(), queue = buildQueue(deck, s, today, contentDayOn(plan, s, today));
  // "Again" sends a card to the back of this session's line.
  const [later, setLater] = useState<string[]>([]), [flipped, setFlipped] = useState(false), [undo, setUndo] = useState<{ cards: State['cards']; reviews: State['reviews']; later: string[] } | null>(null);
  const item: ReviewItem | undefined = queue.find((c) => !later.includes(c.id)) ?? later.map((id) => queue.find((c) => c.id === id)).find(Boolean);
  const card = useRef<HTMLDivElement>(null), seen = useRef(0), box = item ? s.cards[item.id]?.box ?? 0 : 0;
  const count = s.reviews[today]?.n ?? 0;

  function grade(g: Grade) {
    if (!item || !flipped) return;
    const st = getState(), day = getToday(), was = st.reviews[day] ?? { n: 0, again: 0, fresh: 0 }, first = !st.cards[item.id]?.last;
    setUndo({ cards: st.cards, reviews: st.reviews, later });
    update((x) => ({ ...x, cards: { ...x.cards, [item.id]: gradeCard(x.cards[item.id], g, day) },
      reviews: { ...x.reviews, [day]: { n: was.n + 1, again: was.again + (g === 'again' && !first ? 1 : 0), fresh: was.fresh + (first ? 1 : 0) } } }));
    const rest = later.filter((id) => id !== item.id);
    setLater(g === 'again' ? [...rest, item.id] : rest);
    setFlipped(false);
    seen.current++;
  }
  const back = () => { if (undo) { update((x) => ({ ...x, cards: undo.cards, reviews: undo.reviews })); setLater(undo.later); setUndo(null); setFlipped(true); } };

  const act = useRef({ grade, flip: () => {} });
  act.current = { grade, flip: () => { if (item) setFlipped(true); } };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || el.closest?.('input, textarea, select') || document.querySelector('dialog[open]')) return;
      if (e.key === ' ') {
        // A grade button in focus keeps its own Space.
        if (el.closest('button:not(.flip)')) return;
        e.preventDefault();
        if (!e.repeat) act.current.flip();
      } else if (/^[1-4]$/.test(e.key)) act.current.grade(GRADES[Number(e.key) - 1]);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => { if (seen.current || flipped) card.current?.focus({ preventScroll: true }); }, [item?.id, flipped]);

  if (!item) return (
    <Page className="review" title="Review" lead={count ? `Done for today. ${plural(count, 'card')} reviewed.` : 'No cards are due. New ones arrive with each day\'s lessons, and anything you needed help with comes back here.'}>
      <div className="row"><a className="btn primary" href="#/">Back to today</a>{undo && <button className="btn" onClick={back}>Undo last</button>}</div></Page>
  );
  return (
    <Page className="review" title="Review" lead={<><span className="num">{queue.length}</span> to go. Say the answer out loud, then flip.</>}>
      <div className="card" ref={card} tabIndex={-1} aria-live="polite">
        <p className="card-label">{item.label}{item.fresh && ' · New'}</p>
        <div className="card-front"><CardText text={item.front} /></div>
        {flipped && <div className="card-back"><CardText text={item.back} />{item.href && <p><a href={item.href}>Open the problem</a></p>}</div>}
      </div>
      <div className="card-actions">
        {!flipped ? <button className="btn primary flip" onClick={() => setFlipped(true)}>Show answer<kbd>Space</kbd></button>
          : <div className="grades" role="group" aria-label="How well did you know it?">{GRADES.map((g, i) => {
            const d = WAITS[nextBox(box, g)];
            return <button key={g} className={`btn grade is-${g}`} onClick={() => grade(g)}><span>{NAMES[g]}<kbd>{i + 1}</kbd></span><small className="num">{d ? plural(d, 'day') : 'Today'}</small></button>;
          })}</div>}
      </div>
      {undo && <p className="center"><button className="link" onClick={back}>Undo last grade</button></p>}
    </Page>
  );
}

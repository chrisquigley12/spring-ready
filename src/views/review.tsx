import { useEffect, useRef, useState } from 'react';
import { plural, shortDate } from '../lib/dates.ts';
import { aheadCards, gradeAhead, GRADES, gradeCard, nextBox, WAITS, type Grade, type ReviewItem } from '../lib/scheduler.ts';
import type { State } from '../lib/state.ts';
import { Page } from '../ui/bits.tsx';
import { AREAS } from '../ui/data.ts';
import { useRoute } from '../ui/router.ts';
import { deck, getState, getToday, queueOn, update, useApp, useToday } from '../ui/store.ts';

const NAMES: Record<Grade, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' };
/** Backticks in a card become code. Everything else is plain text. */
const CardText = ({ text }: { text: string }) => <>{text.split(/(```[\s\S]*?```|`[^`]+`)/g).map((t, i) => t.startsWith('```') ? <pre key={i} tabIndex={0}><code>{t.replace(/^```\w*\n?|\n?```$/g, '')}</code></pre>
  : t.startsWith('`') && t.length > 1 ? <code key={i}>{t.slice(1, -1)}</code> : t)}</>;

const COURSES = ['cs61b', 'data8', 'interview', 'ethics', 'logistics'] as const;

export default function Review() {
  const { query } = useRoute(), want = query.get('ahead');
  const ahead = want === 'all' || COURSES.some((c) => c === want) ? want! : '';
  return <Session key={ahead} ahead={ahead} />;
}

interface Undo { cards: State['cards']; reviews: State['reviews']; later: string[]; passed: string[] }
/** Due cards first. With `ahead` ("all" or a course), cards that aren't due yet follow, without touching their dates. */
function Session({ ahead }: { ahead: string }) {
  const s = useApp(), today = useToday(), queue = queueOn(s, today);
  // "Again" sends a card to the back of this session's line. `passed` holds early cards already gone over.
  const [later, setLater] = useState<string[]>([]), [passed, setPassed] = useState<string[]>([]), [flipped, setFlipped] = useState(false), [undo, setUndo] = useState<Undo | null>(null);
  const inLine = (xs: ReviewItem[]) => xs.find((c) => !later.includes(c.id)) ?? later.map((id) => xs.find((c) => c.id === id)).find(Boolean);
  const extra = ahead ? aheadCards(deck, s, today, ahead === 'all' ? undefined : ahead).filter((c) => !passed.includes(c.id)) : [];
  const due = inLine(queue), early = !due, item: ReviewItem | undefined = due ?? inLine(extra);
  const card = useRef<HTMLDivElement>(null), seen = useRef(0), box = item ? s.cards[item.id]?.box ?? 0 : 0;
  const count = s.reviews[today]?.n ?? 0;

  function grade(g: Grade) {
    if (!item || !flipped) return;
    const st = getState(), day = getToday(), was = st.reviews[day] ?? { n: 0, again: 0, fresh: 0 }, first = !st.cards[item.id]?.last;
    setUndo({ cards: st.cards, reviews: st.reviews, later, passed });
    if (early) {
      update((x) => ({ ...x, cards: { ...x.cards, [item.id]: gradeAhead(x.cards[item.id], g, day) } }));
      if (g !== 'again') setPassed([...passed, item.id]);
    } else update((x) => ({ ...x, cards: { ...x.cards, [item.id]: gradeCard(x.cards[item.id], g, day) },
      reviews: { ...x.reviews, [day]: { n: was.n + 1, again: was.again + (g === 'again' && !first ? 1 : 0), fresh: was.fresh + (first ? 1 : 0) } } }));
    const rest = later.filter((id) => id !== item.id);
    setLater(g === 'again' ? [...rest, item.id] : rest);
    // A card just graded on time doesn't need going over again.
    if (!early && g !== 'again') setPassed([...passed, item.id]);
    setFlipped(false);
    seen.current++;
  }
  const back = () => { if (undo) { update((x) => ({ ...x, cards: undo.cards, reviews: undo.reviews })); setLater(undo.later); setPassed(undo.passed); setUndo(null); setFlipped(true); } };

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

  const name = ahead && ahead !== 'all' ? `${AREAS[ahead as (typeof COURSES)[number]]} ` : '';
  const choices = COURSES.map((c) => [c, aheadCards(deck, s, today, c).length] as const).filter(([, n]) => n > 0);
  if (!item) return (
    <Page className="review" title="Review" lead={ahead ? passed.length ? `That was every ${name}card you've started.` : `You haven't started any other ${name}cards yet.` : count ? `Done for today. ${plural(count, 'card')} reviewed.` : 'No cards are due. New ones arrive with each day\'s lessons, and anything you needed help with comes back here.'}>
      <div className="row"><a className="btn primary" href="#/">Back to today</a>{undo && <button className="btn" onClick={back}>Undo last</button>}</div>
      {choices.length > 0 && <section className="section"><h2>Review ahead</h2>
        <p className="muted">Go over cards that aren't due yet. Remembering one leaves its date alone. Forgetting one brings it back tomorrow.</p>
        <ul className="plain ahead"><li><a href="#/review?ahead=all">All courses</a> <span className="muted num">{choices.reduce((t, [, n]) => t + n, 0)}</span></li>
          {choices.map(([c, n]) => <li key={c}><a href={`#/review?ahead=${c}`}>{AREAS[c]}</a> <span className="muted num">{n}</span></li>)}</ul></section>}</Page>
  );
  return (
    <Page className="review" title="Review" lead={early ? <><span className="num">{extra.length}</span> {name}cards to go over early. Their dates stay unless you pick Again.</>
      : <><span className="num">{queue.length}</span> to go. Say the answer out loud, then flip.{ahead && ` ${name || 'Other '}cards that aren't due come after these.`}</>}>
      <div className="card" ref={card} tabIndex={-1} aria-live="polite">
        <p className="card-label">{item.label}{item.fresh && ' · New'}</p>
        <div className="card-front"><CardText text={item.front} /></div>
        {flipped && <div className="card-back"><CardText text={item.back} />{item.href && <p><a href={item.href}>Open the problem</a></p>}</div>}
      </div>
      <div className="card-actions">
        {!flipped ? <button className="btn primary flip" onClick={() => setFlipped(true)}>Show answer<kbd>Space</kbd></button>
          : <div className="grades" role="group" aria-label="How well did you know it?">{GRADES.map((g, i) => {
            const d = WAITS[nextBox(box, g)];
            return <button key={g} className={`btn grade is-${g}`} onClick={() => grade(g)}><span>{NAMES[g]}<kbd>{i + 1}</kbd></span><small className="num">{early ? g === 'again' ? 'Tomorrow' : `Stays ${shortDate(s.cards[item.id].due)}` : d ? plural(d, 'day') : 'Today'}</small></button>;
          })}</div>}
      </div>
      {undo && <p className="center"><button className="link" onClick={back}>Undo last grade</button></p>}
    </Page>
  );
}

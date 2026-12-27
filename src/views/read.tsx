import { useMemo } from 'react';
import type { LessonBody } from '../../scripts/schema.ts';
import { Html, Icon, LinkRow, Loading, NotFound, Page } from '../ui/bits.tsx';
import { AREAS, core, found, lessonOf, linkOf, neighbours, referenceOf, useBody } from '../ui/data.ts';
import { getToday, update, useApp, useToday } from '../ui/store.ts';

const slug = (s: string) => 'h-' + s.toLowerCase().replace(/<[^>]+>|&\w+;/g, '').replace(/[^a-z0-9]+/g, '-');

export default function Read({ kind, id }: { kind: 'lesson' | 'reference'; id: string }) {
  const s = useApp(), today = useToday();
  const lesson = kind === 'lesson' ? lessonOf(id) : undefined, meta = lesson ?? (kind === 'reference' ? referenceOf(id) : undefined);
  const got = useBody<LessonBody>(kind === 'lesson' ? 'lessons' : 'reference', meta && id);
  const body = got.status === 'ready' ? got.body.html : '';
  const { html, toc } = useMemo(() => {
    const toc: { id: string; text: string }[] = [];
    const html = body.replace(/<h2>(.*?)<\/h2>/g, (_, t: string) => { const h = slug(t); toc.push({ id: h, text: t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&') }); return `<h2 id="${h}" tabindex="-1">${t}</h2>`; });
    return { html, toc };
  }, [body]);
  if (!meta) return <NotFound what={kind} />;
  const near = lesson ? neighbours(s, today, 'lesson', id) : null;
  const same = (lesson ? core.lessons : core.references).filter((x) => x.area === meta.area);
  const order = lesson ? [...core.lessons].filter((x) => x.area === meta.area).sort((a, b) => a.day - b.day) : same;
  const at = order.findIndex((x) => x.id === id), prev = order[at - 1], next = order[at + 1];
  const links = lesson ? found(lesson.links, linkOf) : [], read = !!s.lessons[id];
  const mark = () => update((st) => { const { [id]: _, ...rest } = st.lessons; return { ...st, lessons: read ? rest : { ...rest, [id]: getToday() } }; });
  const jump = (h: string) => { const el = document.getElementById(h); el?.scrollIntoView(); el?.focus({ preventScroll: true }); };
  return (
    <Page className="read" title={meta.title} lead={meta.summary}
      above={<><a href={near ? '#/' : `#/course/${meta.area}`}>{near ? 'Today' : AREAS[meta.area]}</a> · {lesson ? <>Lesson · <span className="num">Day {lesson.day} · {lesson.minutes} min</span></> : 'Reference sheet'}</>}>
      {got.status !== 'ready' ? <Loading status={got.status} what={kind} retry={got.retry} /> : (
        <div className="read-cols">
          <article>
            <Html html={html} className="long" />
            {links.length > 0 && <section className="section"><h2>Links</h2><ul className="plain links">{links.map((l) => <LinkRow key={l.id} link={l} />)}</ul></section>}
            {lesson && <div className="row section"><button className="btn" aria-pressed={read} onClick={mark}><Icon name={read ? 'check' : 'ring'} />{read ? 'Read' : 'Mark as read'}</button>
              {near?.next && <a className="btn primary" href={near.next.href} onClick={() => { if (!read) mark(); }}>Next: {near.next.title}<Icon name="next" /></a>}
              {near && !near.next && <a className="btn primary" href="#/" onClick={() => { if (!read) mark(); }}>Back to today</a>}</div>}
            <nav className="pager" aria-label={lesson ? 'Lessons' : 'Sheets'}>
              {prev ? <a href={`#/${kind}/${prev.id}`}><Icon name="prev" />{prev.title}</a> : <span />}
              {next && <a href={`#/${kind}/${next.id}`}>{next.title}<Icon name="next" /></a>}</nav>
          </article>
          {toc.length > 2 && <nav className="toc" aria-label="On this page"><p>On this page</p>{toc.map((t) => <button key={t.id} onClick={() => jump(t.id)}>{t.text}</button>)}</nav>}
        </div>)}
    </Page>
  );
}

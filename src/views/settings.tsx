import { useRef, useState } from 'react';
import { dateWithYear, isoOf, shortDate } from '../lib/dates.ts';
import { BEFORE_IMPORT_KEY, blankState, exportText, MAX_CHARS, readImport, summarize, type State, type Theme } from '../lib/state.ts';
import { confirm, Icon, Page } from '../ui/bits.tsx';
import { getState, getToday, replaceState, update, useApp } from '../ui/store.ts';
import { applyTheme } from '../ui/theme.ts';
import { toast } from '../ui/toast.ts';

const THEMES: [Theme, string][] = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']];
const ROWS: [keyof ReturnType<typeof summarize>, string][] = [['blocks', 'Blocks done'], ['problems', 'Problems with a result'], ['cards', 'Cards started'], ['errors', 'Error-log entries'], ['checkins', 'Check-ins']];
const readCopy = (): { state: unknown; at: string } | null => { try { return JSON.parse(localStorage.getItem(BEFORE_IMPORT_KEY) ?? 'null'); } catch { return null; } };

export default function Settings() {
  const s = useApp(), file = useRef<HTMLInputElement>(null), [preview, setPreview] = useState<{ state: State; exportedAt: string | null; name: string } | null>(null), [error, setError] = useState('');
  const [copy, setCopy] = useState(readCopy);
  const download = () => {
    const a = document.createElement('a'), today = getToday();
    update((st) => ({ ...st, lastExport: today }));
    a.href = URL.createObjectURL(new Blob([exportText(getState(), new Date().toISOString())], { type: 'application/json' }));
    a.download = `spring-ready-${today}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const pick = async (f?: File) => {
    setError(''); setPreview(null);
    if (!f) return;
    const r = readImport(await f.text());
    if (!r.ok) setError(r.error);
    else if (JSON.stringify(r.state).length > MAX_CHARS) setError(`This file holds more than this browser can store for one site (about 5 MB). Nothing was changed.`);
    else setPreview({ state: r.state, exportedAt: r.exportedAt, name: f.name });
    file.current!.value = '';
  };
  const replace = (next: State, text: string) => {
    const before = getState(), r = replaceState(next);
    setPreview(null); setCopy(readCopy());
    if (!r.ok) { setError(r.error); return; }
    setError('');
    applyTheme(next.theme);
    toast(`${text} A copy of what was here is kept below.`, { label: 'Undo', run: () => { const back = replaceState(before); if (back.ok) applyTheme(before.theme); else setError(back.error); setCopy(readCopy()); } });
  };
  const mine = summarize(s), theirs = preview && summarize(preview.state);
  return (
    <Page className="narrow" title="Settings">
      <section className="section"><h2>Backup</h2>
        <p>Progress is saved only in this browser. Clearing site data deletes it. {s.lastExport ? <>Last backup: <span className="num">{dateWithYear(s.lastExport)}</span>.</> : 'No backup yet.'}</p>
        <div className="row"><button className="btn primary" onClick={download}><Icon name="load" />Export progress</button>
          <button className="btn" onClick={() => file.current?.click()}>Import a file</button>
          <input ref={file} type="file" accept="application/json,.json" className="sr" tabIndex={-1} aria-label="Import file" onChange={(e) => pick(e.target.files?.[0])} /></div>
        {error && <p role="alert" className="bad-text">{error}</p>}
        {preview && theirs && <div className="note" role="region" aria-label="Import preview"><div><h3>Replace your progress with this file?</h3><p className="muted">{preview.name}{preview.exportedAt && Number.isFinite(Date.parse(preview.exportedAt)) && `, exported ${dateWithYear(isoOf(new Date(preview.exportedAt)))}`}</p>
          <table className="compare"><thead><tr><td /><th>Now</th><th>In the file</th></tr></thead><tbody>{ROWS.map(([k, label]) => <tr key={k}><th scope="row">{label}</th><td className="num">{mine[k]}</td><td className="num">{theirs[k]}</td></tr>)}</tbody></table>
          <div className="row"><button className="btn primary" onClick={() => replace(preview.state, 'Imported.')}>Replace</button><button className="btn" onClick={() => setPreview(null)}>Cancel</button></div></div></div>}
        {copy && <p className="muted">A copy from before the last import or reset ({shortDate(copy.at)}) is kept. <button className="link" onClick={async () => {
          const r = readImport(JSON.stringify({ app: 'spring-ready', state: copy.state }));
          if (r.ok && await confirm({ title: 'Bring back the earlier copy?', body: 'It replaces what is here now. What is here now becomes the kept copy.', action: 'Bring it back' })) replace(r.state, 'Restored.');
        }}>Bring it back</button></p>}
      </section>
      <section className="section"><h2 id="theme">Theme</h2><div className="segmented" role="group" aria-labelledby="theme">{THEMES.map(([t, label]) => (
        <button key={t} aria-pressed={s.theme === t} onClick={() => { update((st) => ({ ...st, theme: t })); applyTheme(t); }}>{label}</button>))}</div></section>
      {s.startFrom && <section className="section"><h2>Start date</h2><p>Day 1 starts on {dateWithYear(s.startFrom)} instead of the planned date.</p><button className="btn" onClick={() => update((st) => ({ ...st, startFrom: null }))}>Go back to the planned dates</button></section>}
      <section className="section"><h2>Reset</h2><p>Deletes all progress, cards, attempts and the error log from this browser.</p>
        <button className="btn danger" onClick={async () => { if (await confirm({ title: 'Delete all progress?', body: 'One copy is kept in this browser so you can bring it back from this page. Export first if you want a file.', action: 'Delete everything', danger: true })) replace({ ...blankState(), firstUse: getToday(), theme: s.theme }, 'Progress deleted.'); }}>Reset everything</button></section>
    </Page>
  );
}

import { useId, useLayoutEffect, useRef, type KeyboardEvent } from 'react';

/** Inserts text so the browser's own undo still works. */
function insert(el: HTMLTextAreaElement, text: string) {
  if (!document.execCommand('insertText', false, text)) {
    el.setRangeText(text, el.selectionStart, el.selectionEnd, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

/** Tab indents, Shift+Tab outdents, Enter keeps the indent. Escape, then Tab, leaves the box. */
export function CodeBox({ value, onChange, label, name, minRows = 10 }: { value: string; onChange: (v: string) => void; label: string; name?: string; minRows?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null), free = useRef(false), id = useId();
  useLayoutEffect(() => {
    const el = ref.current!;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    if (e.key === 'Escape') { free.current = true; return; }
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (free.current) return;
      e.preventDefault();
      const start = el.value.lastIndexOf('\n', el.selectionStart - 1) + 1, { selectionStart: a, selectionEnd: b } = el;
      if (!e.shiftKey && a === b) { insert(el, ' '.repeat(4 - ((a - start) % 4))); return; }
      const lines = el.value.slice(start, b).split('\n');
      const next = lines.map((l) => e.shiftKey ? l.replace(/^ {1,4}/, '') : l ? '    ' + l : l);
      el.setSelectionRange(start, b);
      insert(el, next.join('\n'));
      el.setSelectionRange(Math.max(start, a + next[0].length - lines[0].length), start + next.join('\n').length);
    } else if (e.key === 'Enter' && !e.nativeEvent.isComposing && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const line = el.value.slice(el.value.lastIndexOf('\n', el.selectionStart - 1) + 1, el.selectionStart);
      insert(el, '\n' + /^ */.exec(line)![0] + (/[:{]\s*$/.test(line) ? '    ' : ''));
    }
    if (e.key !== 'Shift') free.current = false;
  }
  return (
    <div className="codebox">
      <div className="codebox-head"><label htmlFor={id}>{label}</label>{name && <code>{name}</code>}</div>
      <textarea ref={ref} id={id} value={value} rows={minRows} onChange={(e) => onChange(e.target.value)} onKeyDown={onKey} onBlur={() => { free.current = false; }}
        spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" aria-describedby={`${id}-help`} />
      <p id={`${id}-help`} className="codebox-help">Saved as you type. Tab indents. Press Esc, then Tab, to move on.</p>
    </div>
  );
}

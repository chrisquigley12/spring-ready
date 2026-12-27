import { useSyncExternalStore } from 'react';

export interface Toast { id: number; text: string; action?: { label: string; run: () => void } }
let current: Toast | null = null, n = 0, timer = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());
export const dismissToast = () => { current = null; emit(); };
/** One message at a time, bottom of the screen. Stays longer when it offers an action. */
export function toast(text: string, action?: Toast['action']) {
  current = { id: ++n, text, action };
  clearTimeout(timer);
  timer = window.setTimeout(dismissToast, action ? 12_000 : 6_000);
  emit();
}
export const useToast = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f); }; }, () => current);

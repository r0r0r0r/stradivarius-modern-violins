import { useSyncExternalStore } from 'react';

export interface BagItem { id: number; size: string }

const KEY = 'bag';
const listeners = new Set<() => void>();

function load(): BagItem[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

let items = load();

function save(next: BagItem[]) {
  items = next;
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage blocked */ }
  listeners.forEach((l) => l());
}

export const addToBag = (item: BagItem) => save([...items, item]);
export const removeFromBag = (index: number) => save(items.filter((_, i) => i !== index));

export function useBag() {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
    () => items,
  );
}

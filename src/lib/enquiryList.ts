"use client";

import { useSyncExternalStore } from "react";
import { PRODUCTS } from "@/lib/catalogue";

/**
 * The visitor's enquiry list: which pieces, and how many of each.
 *
 * A tiny store read with useSyncExternalStore, so the server render and the
 * first client render are both empty (no hydration mismatch) and the saved list
 * from the last visit appears right after. Kept in localStorage so a refresh or
 * a trip back to the main page doesn't lose it; storage can be blocked, so every
 * access is guarded and the list simply lives in memory then.
 */

/** Most products one enquiry may carry, and most of any one product. */
export const MAX_LINES = 20;
export const MAX_QTY = 10;

export type Lines = Readonly<Record<string, number>>;

const KEY = "jt-enquiry-list-v2";
/** A list left untouched this long is dropped; it was only ever a scratchpad. */
const TTL_MS = 15 * 60 * 1000;
const EMPTY: Lines = {};
const known = new Set(PRODUCTS.map((p) => p.id));

let state: Lines = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as {
      t?: number;
      lines?: Record<string, unknown>;
    };
    if (!saved.t || Date.now() - saved.t > TTL_MS) {
      localStorage.removeItem(KEY);
      return;
    }
    const raw = saved.lines ?? {};
    const next: Record<string, number> = {};
    for (const [id, q] of Object.entries(raw)) {
      const qty = Math.floor(Number(q));
      if (known.has(id) && qty >= 1 && qty <= MAX_QTY) next[id] = qty;
    }
    if (Object.keys(next).length) state = next;
  } catch {
    // Blocked or corrupt storage: start with an empty list.
  }
}

function commit(next: Lines) {
  state = Object.keys(next).length ? next : EMPTY;
  try {
    if (state === EMPTY) localStorage.removeItem(KEY);
    else
      localStorage.setItem(
        KEY,
        JSON.stringify({ t: Date.now(), lines: state }),
      );
  } catch {
    // Blocked storage: the list lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useEnquiryList(): Lines {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
}

export const enquiry = {
  add(id: string) {
    load();
    if (state[id] || Object.keys(state).length >= MAX_LINES) return;
    commit({ ...state, [id]: 1 });
  },
  setQty(id: string, qty: number) {
    load();
    if (!state[id]) return;
    if (qty < 1) return enquiry.remove(id);
    commit({ ...state, [id]: Math.min(qty, MAX_QTY) });
  },
  remove(id: string) {
    load();
    const { [id]: _gone, ...rest } = state;
    void _gone;
    commit(rest);
  },
  clear() {
    commit(EMPTY);
  },
};

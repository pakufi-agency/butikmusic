"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

/**
 * BUTIK sound engine — one Web Audio graph for the whole site.
 *
 *   ambient ─┐
 *            ├─► master ─► speakers
 *   preview ─┘
 *
 * Sound is OFF until the visitor turns it on (browsers block audio before a
 * click anyway). The choice is remembered; after a reload it resumes on the
 * first click or key press.
 *
 * Ambient: if `site.ambientSrc` is set, that file loops. Otherwise a muffled
 * "club next door" is synthesised: a low pad, a soft four-on-the-floor thump
 * and off-beat hats, all behind a low-pass filter. No files needed.
 *
 * Previews: artist cards call playPreview(src) on hover; the ambient fades
 * out completely and comes back when the preview stops.
 */

type State = {
  /** The visitor's choice. */
  enabled: boolean;
  /** Audio is actually running (false while waiting for a first gesture). */
  running: boolean;
  /** Preview currently playing, if any. */
  current: string | null;
  /** 0..1 progress of the current preview. */
  progress: number;
};

const STORAGE_KEY = "butik:sound";
const AMBIENT_LEVEL = 0.55;
/** Ambient level while an artist preview plays: silent, so only the artist is heard. */
const DUCKED_LEVEL = 0;

let state: State = { enabled: false, running: false, current: null, progress: 0 };
const listeners = new Set<() => void>();
const SERVER_STATE: State = { enabled: false, running: false, current: null, progress: 0 };

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

// ——— audio graph (created lazily, inside a user gesture) ———
let ctx: AudioContext | null = null;
let master: GainNode;
let ambientGain: GainNode;
let previewGain: GainNode;
let stopAmbient: (() => void) | null = null;
const previewEls = new Map<string, HTMLAudioElement>();
let rafId = 0;

function ramp(param: AudioParam, to: number, seconds: number) {
  if (!ctx) return;
  const now = ctx.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(to, now + seconds);
}

function ensureGraph() {
  if (ctx) return ctx;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);
  ambientGain = ctx.createGain();
  ambientGain.gain.value = 0;
  ambientGain.connect(master);
  previewGain = ctx.createGain();
  previewGain.gain.value = 0;
  previewGain.connect(master);
  return ctx;
}

/* ——— ambient: file loop ——— */
function startAmbientFile(src: string) {
  const c = ensureGraph();
  const el = new Audio(src);
  el.loop = true;
  el.crossOrigin = "anonymous";
  const node = c.createMediaElementSource(el);
  node.connect(ambientGain);
  void el.play().catch(() => {});
  return () => {
    el.pause();
    node.disconnect();
  };
}

/* ——— ambient: synthesised club-next-door ——— */
function startAmbientSynth() {
  const c = ensureGraph();
  const out = c.createBiquadFilter(); // the "wall"
  out.type = "lowpass";
  out.frequency.value = 900;
  out.Q.value = 0.7;
  out.connect(ambientGain);

  const nodes: AudioNode[] = [out];

  // Pad: A minor-ish drone, detuned saws through a slowly breathing filter.
  const padFilter = c.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 380;
  padFilter.Q.value = 5;
  const padGain = c.createGain();
  padGain.gain.value = 0.05;
  padFilter.connect(padGain).connect(out);
  const oscs = [55, 82.41, 110.6, 130.81].map((f, i) => {
    const o = c.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = f;
    o.detune.value = (i % 2 ? 1 : -1) * 7;
    o.connect(padFilter);
    o.start();
    return o;
  });
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.06;
  const lfoDepth = c.createGain();
  lfoDepth.gain.value = 260;
  lfo.connect(lfoDepth).connect(padFilter.frequency);
  lfo.start();
  nodes.push(padFilter, padGain, lfo, lfoDepth, ...oscs);

  // Noise buffer for hats.
  const noise = c.createBuffer(1, c.sampleRate * 0.25, c.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  // Beat scheduler: 122 BPM, kick on every beat, hat on the off-beat.
  const bpm = 122;
  const beat = 60 / bpm;
  let next = c.currentTime + 0.1;
  const kick = (t: number) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.4);
  };
  const hat = (t: number) => {
    const s = c.createBufferSource();
    s.buffer = noise;
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 6000;
    const g = c.createGain();
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    s.connect(hp).connect(g).connect(out);
    s.start(t);
    s.stop(t + 0.08);
  };
  const timer = window.setInterval(() => {
    while (next < c.currentTime + 0.25) {
      kick(next);
      hat(next + beat / 2);
      next += beat;
    }
  }, 50);

  return () => {
    window.clearInterval(timer);
    oscs.forEach((o) => o.stop());
    lfo.stop();
    nodes.forEach((nd) => nd.disconnect());
  };
}

/** Starts audio. Never rejects: if the browser refuses, sound is switched off. */
async function start(): Promise<boolean> {
  try {
    const c = ensureGraph();
    if (c.state === "suspended") await c.resume();
    if (!stopAmbient) {
      stopAmbient = site.ambientSrc ? startAmbientFile(site.ambientSrc) : startAmbientSynth();
    }
    ramp(ambientGain.gain, state.current ? DUCKED_LEVEL : AMBIENT_LEVEL, 2.2);
    set({ running: true });
    return true;
  } catch (err) {
    console.warn("[sound] audio could not start", err);
    set({ enabled: false, running: false });
    return false;
  }
}

function stop() {
  if (!ctx) return set({ running: false });
  stopPreview();
  ramp(ambientGain.gain, 0, 0.6);
  const c = ctx;
  window.setTimeout(() => {
    if (state.enabled) return; // turned back on meanwhile
    stopAmbient?.();
    stopAmbient = null;
    void c.suspend();
  }, 700);
  set({ running: false });
}

/* ——— public API ——— */

export function toggleSound() {
  const enabled = !state.enabled;
  set({ enabled });
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {}
  if (enabled) void start();
  else stop();
}

/**
 * Explicit play/stop from a button: turns sound on if needed (the click is the
 * gesture browsers ask for), then plays.
 */
export async function togglePreview(src: string) {
  if (state.current === src) return stopPreview(src);
  if (!state.enabled) {
    set({ enabled: true });
    try {
      localStorage.setItem(STORAGE_KEY, "on");
    } catch {}
  }
  if (!state.running && !(await start())) return;
  playPreview(src);
}

export function playPreview(src: string) {
  if (!state.running || !ctx) return false;
  if (state.current === src) return true;
  if (state.current) stopPreview();
  let el = previewEls.get(src);
  if (!el) {
    el = new Audio(src);
    el.preload = "auto";
    // A missing or undecodable file must not leave the card on "Playing".
    el.addEventListener("error", () => stopPreview(src));
    ctx.createMediaElementSource(el).connect(previewGain);
    previewEls.set(src, el);
  }
  el.currentTime = 0;
  el.play().catch(() => stopPreview(src));
  ramp(previewGain.gain, 1, 0.35);
  ramp(ambientGain.gain, DUCKED_LEVEL, 0.25);
  set({ current: src, progress: 0 });
  const tick = () => {
    const e = previewEls.get(src);
    if (!e || state.current !== src) return;
    const p = e.duration ? e.currentTime / e.duration : 0;
    if (e.ended) return stopPreview(src);
    if (Math.abs(p - state.progress) > 0.005) set({ progress: p });
    rafId = requestAnimationFrame(tick);
  };
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(tick);
  return true;
}

export function stopPreview(src?: string) {
  const cur = state.current;
  if (!cur || (src && src !== cur) || !ctx) return;
  cancelAnimationFrame(rafId);
  ramp(previewGain.gain, 0, 0.35);
  if (state.running) ramp(ambientGain.gain, AMBIENT_LEVEL, 1.2);
  const el = previewEls.get(cur);
  window.setTimeout(() => {
    if (state.current !== cur) el?.pause();
  }, 400);
  set({ current: null, progress: 0 });
}

// ——— boot: restore the visitor's choice, resume on first gesture ———
let booted = false;
function boot() {
  if (booted || typeof window === "undefined") return;
  booted = true;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {}
  if (saved === "on") {
    state = { ...state, enabled: true };
    const resume = (e: Event) => {
      // the toggle itself handles its own click
      if ((e.target as HTMLElement | null)?.closest?.("[data-sound-toggle]")) return;
      window.removeEventListener("pointerdown", resume, true);
      window.removeEventListener("keydown", resume, true);
      if (state.enabled && !state.running) void start();
    };
    window.addEventListener("pointerdown", resume, true);
    window.addEventListener("keydown", resume, true);
  }
  // Pause everything while the tab is hidden.
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !state.running) return;
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  });
}

function subscribe(l: () => void) {
  boot();
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useSound(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER_STATE,
  );
}

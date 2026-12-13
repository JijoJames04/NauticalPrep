import { computed, ref, shallowRef } from 'vue';
import { defineStore } from 'pinia';
import type { PublicSet } from '@shared/types/schemas';
import type { StoredResponse } from '@features/results/types';
import { loadAttempt, saveAttempt, type AttemptRecord } from './attempt';

export type PaletteState = 'not-visited' | 'not-answered' | 'answered' | 'marked' | 'answered-marked';
export type LoadState = 'loading' | 'ready' | 'missing' | 'submitted' | 'error';

const blank = (): StoredResponse => ({ selected: null, timeSpent: 0, marked: false, visited: false });

export const useAttemptStore = defineStore('attempt', () => {
  const set = shallowRef<PublicSet | null>(null);
  const attempt = ref<AttemptRecord | null>(null);
  const responses = ref<Record<string, StoredResponse>>({});
  const index = ref(0);
  const state = ref<LoadState>('loading');
  let enteredAt: number | null = null;
  let saveTimer: ReturnType<typeof setTimeout> | undefined;

  const questions = computed(() => set.value?.questions ?? []);
  const current = computed(() => questions.value[index.value]);
  const sectionStart = computed(() => {
    const map: Record<string, number> = {};
    questions.value.forEach((q, i) => {
      if (!(q.section in map)) map[q.section] = i;
    });
    return map;
  });

  function responseOf(id: string): StoredResponse {
    return (responses.value[id] ??= blank());
  }

  function stateOf(id: string): PaletteState {
    const r = responses.value[id];
    if (!r || !r.visited) return 'not-visited';
    if (r.selected !== null) return r.marked ? 'answered-marked' : 'answered';
    return r.marked ? 'marked' : 'not-answered';
  }

  const counts = computed(() => {
    let answered = 0;
    let marked = 0;
    let visited = 0;
    for (const q of questions.value) {
      const r = responses.value[q.id];
      if (r?.selected !== null && r?.selected !== undefined) answered++;
      if (r?.marked) marked++;
      if (r?.visited) visited++;
    }
    return { total: questions.value.length, answered, unanswered: questions.value.length - answered, marked, notVisited: questions.value.length - visited };
  });

  function commitTime(): void {
    const q = current.value;
    if (!q || enteredAt === null) return;
    const now = performance.now();
    responseOf(q.id).timeSpent += (now - enteredAt) / 1000;
    enteredAt = now;
  }

  function persist(immediate = false): void {
    const run = () => {
      if (!attempt.value) return;
      commitTime();
      saveAttempt({ ...attempt.value, currentIndex: index.value, responses: responses.value });
    };
    if (immediate) {
      clearTimeout(saveTimer);
      run();
      return;
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(run, 400);
  }

  async function load(attemptId: string): Promise<void> {
    state.value = 'loading';
    const rec = loadAttempt(attemptId);
    if (!rec) {
      state.value = 'missing';
      return;
    }
    if (rec.status === 'submitted') {
      attempt.value = rec;
      state.value = 'submitted';
      return;
    }
    try {
      const res = await fetch(rec.setFile);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as PublicSet;
      if (data.contentHash !== rec.contentHash) throw new Error('hash');
      set.value = data;
      attempt.value = rec;
      responses.value = rec.responses ?? {};
      index.value = Math.min(rec.currentIndex ?? 0, data.questions.length - 1);
      responseOf(data.questions[index.value]!.id).visited = true;
      enteredAt = performance.now();
      state.value = 'ready';
    } catch {
      state.value = 'error';
    }
  }

  function goTo(i: number): void {
    if (!set.value || i < 0 || i >= questions.value.length) return;
    commitTime();
    index.value = i;
    responseOf(questions.value[i]!.id).visited = true;
    enteredAt = performance.now();
    persist();
  }

  const next = () => goTo(index.value + 1);
  const prev = () => goTo(index.value - 1);

  function select(option: number): void {
    const q = current.value;
    if (!q) return;
    responseOf(q.id).selected = option;
    persist();
  }

  function clear(): void {
    const q = current.value;
    if (!q) return;
    responseOf(q.id).selected = null;
    persist();
  }

  function toggleMark(): void {
    const q = current.value;
    if (!q) return;
    const r = responseOf(q.id);
    r.marked = !r.marked;
    persist();
  }

  /** Pause per-question timing while the tab is hidden. */
  function onVisibility(hidden: boolean): void {
    if (hidden) {
      commitTime();
      enteredAt = null;
      persist(true);
    } else if (state.value === 'ready') {
      enteredAt = performance.now();
    }
  }

  function finishTiming(): AttemptRecord | null {
    commitTime();
    enteredAt = null;
    persist(true);
    return attempt.value ? { ...attempt.value, currentIndex: index.value, responses: responses.value } : null;
  }

  return { set, attempt, responses, index, state, questions, current, sectionStart, counts, stateOf, responseOf, load, goTo, next, prev, select, clear, toggleMark, persist, onVisibility, finishTiming };
});

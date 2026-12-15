<script setup lang="ts">
import { computed, ref } from 'vue';
import MathText from '@features/math/MathText.vue';
import QuestionFigure from '@features/math/QuestionFigure.vue';
import RouteMap from '@features/navigation/RouteMap.vue';
import { formatSeconds } from '@features/analysis/analysis';
import type { StoredResult } from '@features/results/types';

const props = defineProps<{ result: StoredResult }>();
type Filter = 'all' | 'wrong' | 'unattempted' | 'correct' | 'marked' | 'slow';
const filter = ref<Filter>('all');
const section = ref('');
const open = ref<Set<string>>(new Set());
const letters = ['A', 'B', 'C', 'D'];

const rows = computed(() => {
  const byId = new Map(props.result.questions.map((q, i) => [q.id, { q, n: i + 1 }]));
  return props.result.score.questions.map((r) => ({ r, ...byId.get(r.id)!, sol: props.result.solutions[r.id] }));
});
const filtered = computed(() =>
  rows.value.filter(({ r }) => {
    if (section.value && r.section !== section.value) return false;
    if (filter.value === 'all') return true;
    if (filter.value === 'marked') return r.marked;
    if (filter.value === 'slow') return r.timeSpent > r.idealSeconds * 1.5;
    return r.status === filter.value;
  }),
);
const filterCounts = computed<Record<Filter, number>>(() => {
  const counts: Record<Filter, number> = { all: rows.value.length, wrong: 0, unattempted: 0, correct: 0, marked: 0, slow: 0 };
  for (const { r } of rows.value) {
    counts[r.status]++;
    if (r.marked) counts.marked++;
    if (r.timeSpent > r.idealSeconds * 1.5) counts.slow++;
  }
  return counts;
});
const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'wrong', label: 'Wrong' },
  { key: 'unattempted', label: 'Unattempted' },
  { key: 'correct', label: 'Correct' },
  { key: 'marked', label: 'Marked' },
  { key: 'slow', label: 'Slow' },
];
const tone = { correct: 'border-good bg-good-soft text-good', wrong: 'border-bad bg-bad-soft text-bad', unattempted: 'border-line bg-surface-2 text-muted' } as const;
const word = { correct: 'Correct', wrong: 'Wrong', unattempted: 'Not attempted' } as const;
const toggle = (id: string) => {
  const s = new Set(open.value);
  if (s.has(id)) s.delete(id);
  else s.add(id);
  open.value = s;
};
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');
const jump = (id: string) => {
  open.value = new Set(open.value).add(id);
  requestAnimationFrame(() => document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
};
</script>

<template>
  <section class="grid gap-4" aria-labelledby="review-h">
    <h2 id="review-h" class="text-[length:var(--text-xl)] font-extrabold">Review every question</h2>

    <div class="flex flex-wrap items-center gap-2">
      <div class="chip-strip -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap" role="group" aria-label="Filter questions">
        <button v-for="f in filters" :key="f.key" type="button" class="chip min-h-9 shrink-0" :class="filter === f.key ? '!border-accent !bg-accent-soft !text-ink' : ''" :aria-pressed="filter === f.key" @click="filter = f.key">
          {{ f.label }} <span class="num">{{ filterCounts[f.key] }}</span>
        </button>
      </div>
      <label class="ms-auto flex items-center gap-2 text-sm">
        <span class="sr-only sm:not-sr-only text-muted">Subject</span>
        <select v-model="section" class="min-h-9 rounded-lg border border-line bg-surface px-2">
          <option value="">All subjects</option>
          <option v-for="s in result.sections" :key="s.name" :value="s.name">{{ s.name }}</option>
        </select>
      </label>
    </div>

    <div class="grid gap-4 lg:grid-cols-[11rem_minmax(0,1fr)]">
      <nav class="hidden lg:block" aria-label="Question index">
        <div class="sticky top-20 flex max-h-[80dvh] flex-wrap content-start gap-1.5 overflow-y-auto">
          <button v-for="{ r, n } in rows" :key="r.id" type="button" class="num grid size-9 place-items-center rounded-lg border-2 text-xs font-bold" :class="tone[r.status]" :aria-label="`Question ${n}, ${word[r.status]}`" @click="jump(r.id)">{{ n }}</button>
        </div>
      </nav>

      <div class="grid content-start gap-3">
        <p v-if="filtered.length === 0" class="card p-4 text-muted">No questions match this filter.</p>
        <article v-for="{ r, q, n, sol } in filtered" :id="`q-${r.id}`" :key="r.id" class="card cv-item scroll-mt-20 overflow-hidden">
          <button type="button" class="flex w-full flex-wrap items-center gap-2 p-4 text-left" :aria-expanded="open.has(r.id)" @click="toggle(r.id)">
            <span class="num grid size-8 place-items-center rounded-full border-2 text-sm font-bold" :class="tone[r.status]" aria-hidden="true">{{ n }}</span>
            <span class="font-semibold">Question {{ n }}</span>
            <span class="chip">{{ q.section }} · {{ q.topic }}</span>
            <span class="chip" :class="tone[r.status]">{{ word[r.status] }} · {{ sign(r.marks) }}</span>
            <span class="num ms-auto text-sm text-muted">{{ formatSeconds(r.timeSpent) }} <span v-if="r.timeSpent > r.idealSeconds * 1.5" class="text-warn">(ideal {{ formatSeconds(r.idealSeconds) }})</span></span>
            <span aria-hidden="true">{{ open.has(r.id) ? '▴' : '▾' }}</span>
          </button>

          <div v-if="open.has(r.id) && sol" class="grid min-w-0 gap-4 border-t border-line p-4">
            <div class="min-w-0 max-w-prose"><MathText :text="q.text" as="div" /></div>
            <div v-if="q.figure || q.route" class="grid min-w-0 max-w-3xl gap-3">
              <QuestionFigure v-if="q.figure" :figure="q.figure" />
              <RouteMap v-if="q.route" :route="q.route" :reveal="true" />
            </div>

            <ul class="grid gap-2">
              <li v-for="(opt, i) in q.options" :key="i" class="flex flex-wrap items-start gap-2 rounded-xl border-2 p-3 sm:flex-nowrap sm:gap-3" :class="i === sol.answer ? 'border-good bg-good-soft' : i === r.selected ? 'border-bad bg-bad-soft' : 'border-line'">
                <span class="grid size-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold" aria-hidden="true">{{ letters[i] }}</span>
                <span class="min-w-0 flex-1 break-words"><MathText :text="opt" /></span>
                <span v-if="i === sol.answer" class="chip ms-auto shrink-0 !border-good !text-good">✓ Correct answer</span>
                <span v-else-if="i === r.selected" class="chip ms-auto shrink-0 !border-bad !text-bad">✗ Your answer</span>
              </li>
            </ul>
            <p v-if="r.status === 'unattempted'" class="text-sm text-muted">You did not answer this question.</p>

            <section aria-label="Step-by-step solution" class="min-w-0">
              <h3 class="mb-2 font-bold">Solution, step by step</h3>
              <div v-if="sol.figure" class="mb-3 max-w-3xl"><QuestionFigure :figure="sol.figure" /></div>
              <ol class="grid gap-3">
                <li v-for="(s, i) in sol.steps" :key="i" class="min-w-0 rounded-xl border border-line bg-surface-2 p-3">
                  <div class="min-w-0 leading-relaxed"><span class="font-semibold"><span class="num text-muted">{{ i + 1 }}.</span> <MathText :text="s.title" /></span><template v-if="s.explain">: <MathText :text="s.explain" /></template></div>
                  <div v-if="s.math" class="mt-1"><MathText :text="`$$${s.math}$$`" as="div" /></div>
                </li>
              </ol>
            </section>

            <aside v-if="sol.shortcut" class="min-w-0 rounded-xl border-2 border-accent bg-accent-soft p-3" aria-label="Faster method">
              <p class="font-bold">⚡ Faster method <span v-if="sol.shortcut.timeSavedSeconds" class="num inline-block whitespace-nowrap font-normal text-muted">· saves about {{ sol.shortcut.timeSavedSeconds }} s</span></p>
              <p class="mt-1"><MathText :text="sol.shortcut.explain" /></p>
              <div v-if="sol.shortcut.math"><MathText :text="`$$${sol.shortcut.math}$$`" as="div" /></div>
            </aside>
            <aside v-if="sol.mistake" class="min-w-0 rounded-xl border-2 border-warn bg-warn-soft p-3" aria-label="Common mistake">
              <p class="font-bold">⚠ Common mistake</p>
              <p class="mt-1"><MathText :text="sol.mistake" /></p>
            </aside>
            <p class="min-w-0 text-xs text-muted">Source: <MathText :text="sol.source" /></p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

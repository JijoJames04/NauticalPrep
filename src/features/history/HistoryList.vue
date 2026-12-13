<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { formatSeconds } from '@features/analysis/analysis';
import { listAttempts } from '@features/exam-runner/attempt';
import type { HistoryEntry } from '@features/results/types';
import { formatMarks } from '@shared/lib/format';
import { listHistory } from './history';

const entries = ref<HistoryEntry[]>([]);
const inProgress = ref<{ id: string; setId: string; answered: number; left: number }[]>([]);
const exam = ref('');
const ready = ref(false);

onMounted(() => {
  entries.value = listHistory();
  const now = Date.now();
  inProgress.value = listAttempts()
    .filter((a) => a.status === 'in-progress' && a.endsAt > now)
    .map((a) => ({ id: a.id, setId: a.setId, answered: Object.values(a.responses).filter((r) => r.selected !== null).length, left: Math.ceil((a.endsAt - now) / 60000) }));
  ready.value = true;
});

const exams = computed(() => [...new Set(entries.value.map((e) => e.examName))]);
const shown = computed(() => entries.value.filter((e) => !exam.value || e.examName === exam.value));
const stats = computed(() => {
  const list = shown.value;
  const pcts = list.map((e) => e.percentage);
  return { n: list.length, best: pcts.length ? Math.max(...pcts) : 0, avg: pcts.length ? pcts.reduce((a, b) => a + b, 0) / pcts.length : 0 };
});
const spark = computed(() => {
  const pts = [...shown.value].reverse().map((e) => e.percentage);
  if (pts.length < 2) return '';
  const lo = Math.min(...pts, 0);
  const hi = Math.max(...pts, 100);
  return pts.map((p, i) => `${(i / (pts.length - 1)) * 100},${40 - ((p - lo) / (hi - lo || 1)) * 36 - 2}`).join(' ');
});
const marks = formatMarks;
const date = (t: number) => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
</script>

<template>
  <div v-if="!ready" class="p-6 text-muted" role="status">Loading…</div>
  <div v-else class="grid gap-6">
    <section v-if="inProgress.length" class="card grid gap-2 border-accent p-4" aria-label="Unfinished attempts">
      <h2 class="font-bold">Unfinished attempts</h2>
      <a v-for="a in inProgress" :key="a.id" class="btn justify-between" :href="`/attempt?a=${encodeURIComponent(a.id)}`">
        <span>{{ a.setId }}</span><span class="num text-sm text-muted">{{ a.answered }} answered · {{ a.left }} min left → Resume</span>
      </a>
    </section>

    <div v-if="entries.length === 0" class="card grid gap-3 p-8 text-center">
      <h2 class="text-lg font-bold">No tests taken yet</h2>
      <p class="text-muted">Finish a test and your marks, subject-wise scores and review will appear here.</p>
      <a class="btn btn-primary mx-auto" href="/">Choose a test</a>
    </div>

    <template v-else>
      <dl class="num grid grid-cols-[repeat(auto-fit,minmax(6.5rem,1fr))] gap-2 sm:gap-3">
        <div class="card p-3 sm:p-4"><dt class="text-xs text-muted sm:text-sm">Tests taken</dt><dd class="text-xl font-extrabold sm:text-2xl">{{ stats.n }}</dd></div>
        <div class="card p-3 sm:p-4"><dt class="text-xs text-muted sm:text-sm">Best</dt><dd class="text-xl font-extrabold sm:text-2xl">{{ stats.best.toFixed(1) }}%</dd></div>
        <div class="card p-3 sm:p-4"><dt class="text-xs text-muted sm:text-sm">Average</dt><dd class="text-xl font-extrabold sm:text-2xl">{{ stats.avg.toFixed(1) }}%</dd></div>
      </dl>

      <figure v-if="spark" class="card p-4">
        <figcaption class="mb-2 text-sm font-semibold">Score trend (percentage, oldest to newest)</figcaption>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" class="h-24 w-full" role="img" aria-label="Score trend"><polyline :points="spark" fill="none" stroke="var(--accent)" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" /></svg>
      </figure>

      <label v-if="exams.length > 1" class="flex flex-wrap items-center gap-2 text-sm"><span class="text-muted">Exam</span>
        <select v-model="exam" class="min-h-10 max-w-full rounded-lg border border-line bg-surface px-2"><option value="">All exams</option><option v-for="e in exams" :key="e" :value="e">{{ e }}</option></select>
      </label>

      <ul class="grid gap-3">
        <li v-for="e in shown" :key="e.id" class="card grid gap-3 p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div class="grid gap-1">
            <p class="font-bold">{{ e.title }}</p>
            <p class="text-sm text-muted">{{ e.examName }}<template v-if="e.year"> · {{ e.year }}</template> · {{ date(e.submittedAt) }} · {{ formatSeconds(e.timeSpent) }}</p>
            <ul class="num mt-1 flex flex-wrap gap-1.5"><li v-for="s in e.sections" :key="s.name" class="chip">{{ s.name }} {{ marks(s.score) }}/{{ marks(s.max) }}</li></ul>
          </div>
          <div class="num flex flex-wrap items-center gap-3 lg:justify-end">
            <p class="text-2xl font-extrabold">{{ marks(e.score) }}<span class="text-sm font-normal text-muted"> / {{ marks(e.max) }} · {{ e.percentage }}%</span></p>
            <a class="btn btn-primary" :href="`/results?id=${encodeURIComponent(e.id)}`">View report</a>
            <a class="btn" :href="`/sets/${e.setId}`">Retake</a>
          </div>
        </li>
      </ul>
    </template>
  </div>
</template>

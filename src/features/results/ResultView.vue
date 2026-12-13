<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import ImprovementReport from '@features/analysis/ImprovementReport.vue';
import { formatSeconds } from '@features/analysis/analysis';
import { loadResult } from '@features/history/history';
import SolutionReview from '@features/solutions/SolutionReview.vue';
import ScoreBars from './ScoreBars.vue';
import SubjectTable from './SubjectTable.vue';
import type { StoredResult } from './types';

const result = ref<StoredResult | null>(null);
const status = ref<'loading' | 'ready' | 'missing'>('loading');

onMounted(() => {
  const id = new URLSearchParams(location.search).get('id') ?? '';
  result.value = loadResult(id);
  status.value = result.value ? 'ready' : 'missing';
});

const o = computed(() => result.value!.score.overall);
const marks = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, ''));
const marksBars = computed(() =>
  result.value!.score.sections.map((s) => ({ label: s.name, value: s.max > 0 ? Math.max(0, (s.score / s.max) * 100) : 0, text: `${marks(s.score)} / ${marks(s.max)}`, tone: (s.score / s.max >= 0.6 ? 'good' : s.score / s.max >= 0.35 ? 'accent' : 'bad') as 'good' | 'accent' | 'bad' })),
);
const accBars = computed(() => result.value!.score.sections.map((s) => ({ label: s.name, value: s.accuracy * 100, text: s.attempted ? `${Math.round(s.accuracy * 100)}% of ${s.attempted} attempted` : 'none attempted' })));
const timeBars = computed(() =>
  result.value!.score.sections.map((s) => ({ label: s.name, value: s.idealTime > 0 ? (s.timeSpent / s.idealTime) * 50 : 0, text: `${formatSeconds(s.timeSpent)} vs ${formatSeconds(s.idealTime)} ideal`, tone: (s.timeSpent > s.idealTime * 1.2 ? 'bad' : 'good') as 'good' | 'bad' })),
);
const when = computed(() => new Date(result.value!.submittedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }));
</script>

<template>
  <div v-if="status === 'loading'" class="grid min-h-[50dvh] place-items-center text-muted" role="status">Loading your results…</div>

  <div v-else-if="status === 'missing' || !result" class="mx-auto grid max-w-md gap-4 p-6 text-center">
    <h1 class="text-xl font-bold">Result not found</h1>
    <p class="text-muted">Results are stored on the device where the test was taken.</p>
    <a class="btn btn-primary" href="/history">Go to history</a>
  </div>

  <div v-else class="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-8 px-4 py-6">
    <header class="card grid grid-cols-[minmax(0,1fr)] gap-4 p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-8">
      <div class="num">
        <p class="text-sm font-semibold text-muted">Your score</p>
        <p class="text-5xl font-extrabold leading-none text-brand sm:text-6xl">{{ marks(o.score) }}<span class="text-2xl font-semibold text-muted"> / {{ marks(o.max) }}</span></p>
        <p class="mt-1 text-lg font-bold">{{ o.percentage }}%</p>
      </div>
      <div class="grid gap-2">
        <h1 class="text-[length:var(--text-xl)] font-extrabold">{{ result.title }}</h1>
        <p class="text-sm text-muted">{{ result.examName }}<template v-if="result.year"> · {{ result.year }}</template> · {{ when }}</p>
        <ul class="num mt-1 flex flex-wrap gap-2">
          <li class="chip !border-good !text-good">{{ o.correct }} correct</li>
          <li class="chip !border-bad !text-bad">{{ o.wrong }} wrong</li>
          <li class="chip">{{ o.unattempted }} skipped</li>
          <li class="chip">{{ Math.round(o.accuracy * 100) }}% accuracy</li>
          <li class="chip">{{ formatSeconds(o.timeSpent) }} used of {{ formatSeconds(result.timeLimitSeconds) }}</li>
        </ul>
        <p class="text-sm text-muted">
          Marked on the current basis: +{{ result.marking.correct }} correct, −{{ result.marking.negative }} wrong, {{ result.marking.unattempted }} unanswered (pattern verified {{ result.patternVerifiedOn }}).
          <template v-if="o.negativeMarks > 0">Negative marking cost you {{ marks(o.negativeMarks) }}; leaving wrong answers blank would have given {{ marks(o.scoreIfWrongSkipped) }}.</template>
        </p>
        <nav class="mt-1 flex flex-wrap gap-2" aria-label="On this page">
          <a class="btn" href="#subjects">Subject marks</a><a class="btn" href="#review">Review questions</a><a class="btn" href="#improve">Areas to improve</a>
          <a class="btn btn-primary" :href="`/sets/${result.setId}`">Retake</a>
        </nav>
      </div>
    </header>

    <section id="subjects" class="grid scroll-mt-20 gap-4" aria-labelledby="subj-h">
      <h2 id="subj-h" class="text-[length:var(--text-xl)] font-extrabold">Marks by subject</h2>
      <SubjectTable :sections="result.score.sections" :overall="o" />
      <div class="grid gap-4 md:grid-cols-3">
        <ScoreBars title="Marks scored" :items="marksBars" />
        <ScoreBars title="Accuracy" :items="accBars" />
        <ScoreBars title="Time used vs ideal" :items="timeBars" />
      </div>
    </section>

    <div id="review" class="scroll-mt-20"><SolutionReview :result="result" /></div>
    <div id="improve" class="scroll-mt-20"><ImprovementReport :report="result.report" /></div>
  </div>
</template>

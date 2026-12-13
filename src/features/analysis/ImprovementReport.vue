<script setup lang="ts">
import type { ImprovementReport } from './analysis';
import { formatSeconds } from './analysis';

defineProps<{ report: ImprovementReport }>();
const pct = (n: number) => `${Math.round(n * 100)}%`;
</script>

<template>
  <section class="grid gap-5" aria-labelledby="improve-h">
    <h2 id="improve-h" class="text-[length:var(--text-xl)] font-extrabold">Areas to improve</h2>

    <p v-if="report.weakAreas.length === 0" class="card p-4">No weak topics stood out in this attempt. Keep practising and retake the set to confirm.</p>

    <ol class="grid gap-3">
      <li v-for="(w, i) in report.weakAreas" :key="w.section + w.topic" class="card p-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="num grid size-7 place-items-center rounded-full bg-brand text-sm font-bold text-brand-contrast">{{ i + 1 }}</span>
          <h3 class="text-lg font-bold">{{ w.topic }}</h3>
          <span class="chip">{{ w.section }}</span>
          <span class="num ms-auto text-sm text-muted">{{ w.correct }} of {{ w.total }} correct · {{ formatSeconds(w.avgSeconds) }} avg</span>
        </div>
        <div class="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" role="img" :aria-label="`Weakness ${pct(w.weakness)}`"><div class="h-full rounded-full bg-bad" :style="{ width: pct(w.weakness) }" /></div>
        <ul v-if="w.reasons.length" class="mt-3 flex flex-wrap gap-2"><li v-for="r in w.reasons" :key="r" class="chip">{{ r }}</li></ul>
        <p class="mt-3 font-semibold">{{ w.action }}</p>
      </li>
    </ol>

    <div v-if="report.insights.length" class="grid gap-3 md:grid-cols-2">
      <article v-for="ins in report.insights" :key="ins.title" class="card p-4">
        <h3 class="font-bold">{{ ins.title }}</h3>
        <p class="mt-1 text-sm text-muted">{{ ins.detail }}</p>
      </article>
    </div>

    <details class="card p-4" open>
      <summary class="cursor-pointer font-bold">Your 7-day plan</summary>
      <ol class="mt-3 grid gap-3">
        <li v-for="d in report.plan" :key="d.day" class="grid gap-1 sm:grid-cols-[6rem_1fr]">
          <p class="num font-bold">Day {{ d.day }}<span class="block text-sm font-normal text-muted">{{ d.focus }}</span></p>
          <ul class="list-disc ps-5 text-sm"><li v-for="t in d.tasks" :key="t">{{ t }}</li></ul>
        </li>
      </ol>
    </details>
  </section>
</template>

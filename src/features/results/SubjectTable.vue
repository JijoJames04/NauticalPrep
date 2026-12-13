<script setup lang="ts">
import type { SectionScore, Tally } from '@features/scoring/scoring';
import { formatSeconds } from '@features/analysis/analysis';
import { formatMarks } from '@shared/lib/format';

defineProps<{ sections: SectionScore[]; overall: Tally }>();
const pct = (n: number) => `${Math.round(n * 100)}%`;
const marks = formatMarks;
</script>

<template>
  <!-- Desktop: full table -->
  <div class="card hidden overflow-x-auto lg:block">
    <table class="num w-full min-w-[40rem] text-left text-sm">
      <caption class="sr-only">Subject-wise marks</caption>
      <thead class="bg-surface-2 text-muted">
        <tr>
          <th scope="col" class="p-3">Subject</th>
          <th scope="col" class="p-3 text-right">Marks</th>
          <th scope="col" class="p-3 text-right">Attempted</th>
          <th scope="col" class="p-3 text-right">Correct</th>
          <th scope="col" class="p-3 text-right">Wrong</th>
          <th scope="col" class="p-3 text-right">Skipped</th>
          <th scope="col" class="p-3 text-right">Accuracy</th>
          <th scope="col" class="p-3 text-right">Lost to −ve</th>
          <th scope="col" class="p-3 text-right">Time</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in sections" :key="s.name" class="border-t border-line">
          <th scope="row" class="p-3 font-semibold">{{ s.name }}</th>
          <td class="p-3 text-right font-bold">{{ marks(s.score) }} <span class="font-normal text-muted">/ {{ marks(s.max) }}</span></td>
          <td class="p-3 text-right">{{ s.attempted }}/{{ s.total }}</td>
          <td class="p-3 text-right text-good">{{ s.correct }}</td>
          <td class="p-3 text-right text-bad">{{ s.wrong }}</td>
          <td class="p-3 text-right">{{ s.unattempted }}</td>
          <td class="p-3 text-right">{{ s.attempted ? pct(s.accuracy) : '–' }}</td>
          <td class="p-3 text-right">{{ s.negativeMarks ? '−' + marks(s.negativeMarks) : '0' }}</td>
          <td class="p-3 text-right">{{ formatSeconds(s.timeSpent) }}</td>
        </tr>
      </tbody>
      <tfoot class="border-t-2 border-line bg-surface-2 font-bold">
        <tr>
          <th scope="row" class="p-3">Total</th>
          <td class="p-3 text-right">{{ marks(overall.score) }} <span class="font-normal text-muted">/ {{ marks(overall.max) }}</span></td>
          <td class="p-3 text-right">{{ overall.attempted }}/{{ overall.total }}</td>
          <td class="p-3 text-right text-good">{{ overall.correct }}</td>
          <td class="p-3 text-right text-bad">{{ overall.wrong }}</td>
          <td class="p-3 text-right">{{ overall.unattempted }}</td>
          <td class="p-3 text-right">{{ overall.attempted ? pct(overall.accuracy) : '–' }}</td>
          <td class="p-3 text-right">{{ overall.negativeMarks ? '−' + marks(overall.negativeMarks) : '0' }}</td>
          <td class="p-3 text-right">{{ formatSeconds(overall.timeSpent) }}</td>
        </tr>
      </tfoot>
    </table>
  </div>

  <!-- Phone & tablet: responsive cards per subject -->
  <ul class="grid gap-3 sm:grid-cols-2 lg:hidden" aria-label="Subject-wise marks">
    <li v-for="s in sections" :key="s.name" class="card num p-4">
      <div class="flex items-baseline justify-between gap-2">
        <h3 class="font-bold">{{ s.name }}</h3>
        <p class="text-lg font-extrabold">{{ marks(s.score) }}<span class="text-sm font-normal text-muted"> / {{ marks(s.max) }}</span></p>
      </div>
      <p class="mt-1 text-sm text-muted">
        <span class="text-good">{{ s.correct }} correct</span> · <span class="text-bad">{{ s.wrong }} wrong</span> · {{ s.unattempted }} skipped
        <template v-if="s.attempted"> · {{ pct(s.accuracy) }} accuracy</template>
      </p>
      <p v-if="s.negativeMarks" class="text-sm text-muted">Lost {{ marks(s.negativeMarks) }} to negative marking · {{ formatSeconds(s.timeSpent) }}</p>
    </li>
    <li class="card num flex items-baseline justify-between bg-surface-2 p-4 font-bold sm:col-span-2">
      <span>Total</span><span class="text-lg">{{ marks(overall.score) }} <span class="text-sm font-normal text-muted">/ {{ marks(overall.max) }}</span></span>
    </li>
  </ul>
</template>

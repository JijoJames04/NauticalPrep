<script setup lang="ts">
import { computed } from 'vue';
import type { PublicSet } from '@shared/types/schemas';
import type { PaletteState } from './useAttemptStore';

const props = defineProps<{
  set: PublicSet;
  current: number;
  stateOf: (id: string) => PaletteState;
  counts: { total: number; answered: number; unanswered: number; marked: number; notVisited: number };
}>();
const emit = defineEmits<{ go: [index: number] }>();

const groups = computed(() => {
  let offset = 0;
  return props.set.sections.map((s) => {
    const g = { name: s.name, items: s.ids.map((id, i) => ({ id, index: offset + i, state: props.stateOf(id) })) };
    offset += s.ids.length;
    return g;
  });
});

const look: Record<PaletteState, string> = {
  'not-visited': 'border-line bg-surface-2 text-muted',
  'not-answered': 'border-bad bg-bad-soft text-bad',
  answered: 'border-good bg-good-soft text-good',
  marked: 'border-mark bg-mark-soft text-mark',
  'answered-marked': 'border-mark bg-mark-soft text-mark',
};
const label: Record<PaletteState, string> = {
  'not-visited': 'not visited',
  'not-answered': 'not answered',
  answered: 'answered',
  marked: 'marked for review',
  'answered-marked': 'answered and marked for review',
};
const legend: { state: PaletteState; text: string }[] = [
  { state: 'answered', text: 'Answered' },
  { state: 'not-answered', text: 'Not answered' },
  { state: 'marked', text: 'Marked' },
  { state: 'answered-marked', text: 'Answered + marked' },
  { state: 'not-visited', text: 'Not visited' },
];
</script>

<template>
  <div class="grid gap-4">
    <dl class="num grid grid-cols-[repeat(auto-fit,minmax(5rem,1fr))] gap-2 text-center text-xs sm:text-sm">
      <div class="min-w-0 rounded-lg bg-good-soft p-1.5 sm:p-2"><dt class="text-good">Answered</dt><dd class="text-lg font-bold">{{ counts.answered }}</dd></div>
      <div class="min-w-0 rounded-lg bg-bad-soft p-1.5 sm:p-2"><dt class="text-bad">Left</dt><dd class="text-lg font-bold">{{ counts.unanswered }}</dd></div>
      <div class="min-w-0 rounded-lg bg-mark-soft p-1.5 sm:p-2"><dt class="text-mark">Marked</dt><dd class="text-lg font-bold">{{ counts.marked }}</dd></div>
    </dl>

    <section v-for="g in groups" :key="g.name" :aria-label="g.name">
      <h3 class="mb-2 text-sm font-semibold text-muted">{{ g.name }}</h3>
      <div class="grid gap-1.5" style="grid-template-columns: repeat(auto-fill, minmax(2.75rem, 1fr))">
        <button
          v-for="item in g.items"
          :key="item.id"
          type="button"
          class="num relative flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 text-sm font-bold"
          :class="[look[item.state], item.index === current ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface' : '']"
          :aria-label="`Question ${item.index + 1}, ${label[item.state]}`"
          :aria-current="item.index === current ? 'true' : undefined"
          @click="emit('go', item.index)"
        >
          {{ item.index + 1 }}
          <span v-if="item.state === 'answered'" class="absolute right-0.5 top-0 text-[10px]" aria-hidden="true">✓</span>
          <span v-else-if="item.state === 'marked' || item.state === 'answered-marked'" class="absolute right-0.5 top-0 text-[10px]" aria-hidden="true">⚑</span>
        </button>
      </div>
    </section>

    <ul class="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted" aria-label="Legend">
      <li v-for="l in legend" :key="l.state" class="flex items-center gap-1.5">
        <span class="inline-block size-3.5 rounded border-2" :class="look[l.state]" aria-hidden="true" />{{ l.text }}
      </li>
    </ul>
  </div>
</template>

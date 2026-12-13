<script setup lang="ts">
import type { PublicQuestion } from '@shared/types/schemas';
import MathText from '@features/math/MathText.vue';
import QuestionFigure from '@features/math/QuestionFigure.vue';
import RouteMap from '@features/navigation/RouteMap.vue';

defineProps<{ question: PublicQuestion; number: number; total: number; selected: number | null; marked: boolean }>();
const emit = defineEmits<{ select: [option: number] }>();
const letters = ['A', 'B', 'C', 'D'];
</script>

<template>
  <article class="card p-3.5 sm:p-6" :aria-label="`Question ${number} of ${total}`">
    <header class="mb-2.5 flex flex-wrap items-center gap-2 sm:mb-4">
      <span class="num text-sm font-semibold text-muted">Question {{ number }} of {{ total }}</span>
      <span class="chip">{{ question.section }}</span>
      <span v-if="marked" class="chip border-mark bg-mark-soft text-mark">Marked for review</span>
    </header>

    <div class="mb-3.5 min-w-0 max-w-prose text-[length:var(--text-lg)] leading-relaxed sm:mb-5">
      <MathText :text="question.text" as="div" />
    </div>

    <div v-if="question.figure || question.route" class="mb-4 grid min-w-0 max-w-3xl gap-3 sm:mb-5">
      <QuestionFigure v-if="question.figure" :figure="question.figure" eager />
      <RouteMap v-if="question.route" :key="question.id" :route="question.route" :reveal="false" />
    </div>

    <div role="radiogroup" :aria-label="`Answer options for question ${number}`" class="grid gap-2 sm:gap-3">
      <button
        v-for="(opt, i) in question.options"
        :key="i"
        type="button"
        role="radio"
        :aria-checked="selected === i"
        class="flex min-h-12 w-full items-center gap-3 rounded-xl border-2 p-2.5 text-left transition-colors sm:min-h-14 sm:p-3"
        :class="selected === i ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:bg-surface-2'"
        @click="emit('select', i)"
      >
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold"
          :class="selected === i ? 'border-accent bg-accent text-brand-contrast' : 'border-line text-muted'"
          aria-hidden="true"
        >{{ selected === i ? '✓' : letters[i] }}</span>
        <span class="min-w-0 flex-1 break-words"><span class="sr-only">Option {{ letters[i] }}: </span><MathText :text="opt" /></span>
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';

const props = defineProps<{
  open: boolean;
  submitting: boolean;
  error: string;
  counts: { total: number; answered: number; unanswered: number; marked: number };
  negative: number;
}>();
const emit = defineEmits<{ confirm: []; cancel: [] }>();
const el = ref<HTMLDialogElement | null>(null);

watch(
  () => props.open,
  async (open) => {
    await nextTick();
    if (open && el.value && !el.value.open) el.value.showModal();
    if (!open && el.value?.open) el.value.close();
  },
);
</script>

<template>
  <dialog ref="el" class="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/50" @cancel.prevent="!submitting && emit('cancel')">
    <div class="grid gap-4 p-5 sm:p-6">
      <h2 class="text-xl font-bold">Submit this test?</h2>
      <dl class="num grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-2 text-center">
        <div class="min-w-0 rounded-lg bg-good-soft p-2"><dt class="text-xs text-good sm:text-sm">Answered</dt><dd class="text-xl font-bold sm:text-2xl">{{ counts.answered }}</dd></div>
        <div class="min-w-0 rounded-lg bg-bad-soft p-2"><dt class="text-xs text-bad sm:text-sm">Unanswered</dt><dd class="text-xl font-bold sm:text-2xl">{{ counts.unanswered }}</dd></div>
        <div class="min-w-0 rounded-lg bg-mark-soft p-2"><dt class="text-xs text-mark sm:text-sm">Marked</dt><dd class="text-xl font-bold sm:text-2xl">{{ counts.marked }}</dd></div>
      </dl>
      <p class="text-sm text-muted">
        Unanswered questions score 0.<span v-if="negative > 0"> Each wrong answer costs {{ negative }} mark{{ negative === 1 ? '' : 's' }}.</span>
        You cannot change your answers after submitting.
      </p>
      <p v-if="error" class="rounded-lg bg-bad-soft p-3 text-sm text-bad" role="alert">{{ error }}</p>
      <div class="flex flex-wrap justify-end gap-2">
        <button class="btn" type="button" :disabled="submitting" @click="emit('cancel')">Keep working</button>
        <button class="btn btn-primary" type="button" :disabled="submitting" @click="emit('confirm')">{{ submitting ? 'Scoring…' : error ? 'Try again' : 'Submit now' }}</button>
      </div>
    </div>
  </dialog>
</template>

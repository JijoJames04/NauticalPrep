<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { createAttempt, findInProgress, deleteAttempt } from './attempt';

const props = defineProps<{ id: string; file: string; contentHash: string; durationMinutes: number }>();
const resume = ref<{ id: string; answered: number; minutesLeft: number } | null>(null);

onMounted(() => {
  const a = findInProgress(props.id, props.contentHash);
  if (a) resume.value = { id: a.id, answered: Object.values(a.responses).filter((r) => r.selected !== null).length, minutesLeft: Math.max(1, Math.ceil((a.endsAt - Date.now()) / 60000)) };
});

function start(): void {
  if (resume.value) deleteAttempt(resume.value.id);
  const a = createAttempt({ id: props.id, file: props.file, contentHash: props.contentHash, durationMinutes: props.durationMinutes });
  location.assign(`/attempt?a=${encodeURIComponent(a.id)}`);
}
</script>

<template>
  <div class="grid gap-3">
    <div v-if="resume" class="card grid gap-2 border-accent p-4">
      <p class="font-semibold">You have an unfinished attempt</p>
      <p class="num text-sm text-muted">{{ resume.answered }} answered · about {{ resume.minutesLeft }} min left on the clock</p>
      <a class="btn btn-primary" :href="`/attempt?a=${encodeURIComponent(resume.id)}`">Resume attempt</a>
    </div>
    <button class="btn" :class="resume ? '' : 'btn-primary'" type="button" @click="start">{{ resume ? 'Discard it and start again' : 'Start the test' }}</button>
  </div>
</template>

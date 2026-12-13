<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps<{ endsAt: number }>();
const emit = defineEmits<{ expire: [] }>();

const remaining = ref(Math.max(0, props.endsAt - Date.now()));
let timer: ReturnType<typeof setInterval> | undefined;
let fired = false;

function tick(): void {
  // Always derived from the absolute end time, so it never drifts and survives refresh and tab sleep.
  remaining.value = Math.max(0, props.endsAt - Date.now());
  if (remaining.value === 0 && !fired) {
    fired = true;
    emit('expire');
  }
}

onMounted(() => {
  tick();
  timer = setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick);
});
onBeforeUnmount(() => {
  clearInterval(timer);
  document.removeEventListener('visibilitychange', tick);
});

const text = computed(() => {
  const s = Math.ceil(remaining.value / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
});
const low = computed(() => remaining.value <= 5 * 60_000);
const announce = computed(() => {
  const m = Math.ceil(remaining.value / 60_000);
  return m <= 5 && remaining.value > 0 ? `${m} minute${m === 1 ? '' : 's'} remaining` : '';
});
</script>

<template>
  <div class="num rounded-xl border px-2.5 py-1.5 font-mono text-base font-bold leading-none sm:px-3 sm:text-lg" :class="low ? 'border-bad bg-bad-soft text-bad' : 'border-line bg-surface text-ink'" role="timer" aria-label="Time remaining">
    <span aria-hidden="true">⏱ </span>{{ text }}
    <span class="sr-only" aria-live="polite">{{ announce }}</span>
  </div>
</template>

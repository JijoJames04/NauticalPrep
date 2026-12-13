<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { createPinia, setActivePinia } from 'pinia';
import { submitAttempt, SubmitError } from '@features/results/finalize';
import QuestionPane from './QuestionPane.vue';
import QuestionPalette from './QuestionPalette.vue';
import SubmitDialog from './SubmitDialog.vue';
import TimerBar from './TimerBar.vue';
import { useAttemptStore } from './useAttemptStore';

// Each island hydrates on its own, so it owns its Pinia instance.
setActivePinia(createPinia());
const store = useAttemptStore();

const attemptId = ref('');
const showSubmit = ref(false);
const showPalette = ref(false);
const submitting = ref(false);
const submitError = ref('');
const paletteEl = ref<HTMLDialogElement | null>(null);

const q = computed(() => store.current);
const sel = computed(() => (q.value ? store.responses[q.value.id]?.selected ?? null : null));
const isMarked = computed(() => (q.value ? Boolean(store.responses[q.value.id]?.marked) : false));
const isLast = computed(() => store.index === store.questions.length - 1);

async function doSubmit(): Promise<void> {
  if (submitting.value || !store.set || !store.attempt) return;
  submitting.value = true;
  submitError.value = '';
  const rec = store.finishTiming();
  try {
    if (!rec) throw new SubmitError('Attempt not found.', false);
    await submitAttempt(rec, store.set);
    location.assign(`/results?id=${encodeURIComponent(rec.id)}`);
  } catch (e) {
    submitError.value = e instanceof Error ? e.message : 'Something went wrong. Try again.';
    submitting.value = false;
    showSubmit.value = true;
  }
}

function saveAndNext(): void {
  if (!isLast.value) store.next();
}
function markAndNext(): void {
  store.toggleMark();
  if (!isLast.value) store.next();
}

function openPalette(): void {
  showPalette.value = true;
  paletteEl.value?.showModal();
}
function closePalette(): void {
  showPalette.value = false;
  paletteEl.value?.close();
}
function goFromPalette(i: number): void {
  store.goTo(i);
  closePalette();
}

function onKey(e: KeyboardEvent): void {
  if (showSubmit.value || showPalette.value || e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const k = e.key.toLowerCase();
  if (['1', '2', '3', '4'].includes(k)) store.select(Number(k) - 1);
  else if (['a', 'b', 'c', 'd'].includes(k)) store.select('abcd'.indexOf(k));
  else if (k === 'n' || k === 'arrowright') store.next();
  else if (k === 'p' || k === 'arrowleft') store.prev();
  else if (k === 'm') store.toggleMark();
  else if (k === 'backspace' || k === 'delete' || k === '0') store.clear();
  else return;
  e.preventDefault();
}
const onVis = () => store.onVisibility(document.hidden);
const onHide = () => store.persist(true);

onMounted(async () => {
  attemptId.value = new URLSearchParams(location.search).get('a') ?? '';
  await store.load(attemptId.value);
  if (store.state === 'submitted') location.replace(`/results?id=${encodeURIComponent(attemptId.value)}`);
  window.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('pagehide', onHide);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  document.removeEventListener('visibilitychange', onVis);
  window.removeEventListener('pagehide', onHide);
});
</script>

<template>
  <main v-if="store.state === 'loading' || store.state === 'submitted'" class="grid min-h-[60dvh] place-items-center p-6 text-muted" role="status">Loading your test…</main>

  <main v-else-if="store.state !== 'ready'" class="mx-auto grid max-w-md gap-4 p-6 text-center">
    <h1 class="text-xl font-bold">{{ store.state === 'missing' ? 'This attempt was not found' : 'This test could not be loaded' }}</h1>
    <p class="text-muted">{{ store.state === 'missing' ? 'It may have been started on another device or browser. Attempts are stored on the device where you started them.' : 'The test may have been updated, or you may be offline. Start it again from the library.' }}</p>
    <a class="btn btn-primary" href="/">Back to tests</a>
  </main>

  <div v-else-if="store.set && store.attempt && q" class="mx-auto grid max-w-[96rem] grid-cols-[minmax(0,1fr)] gap-3 px-4 pb-32 pt-3 sm:gap-4 sm:px-6 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,22rem)] lg:px-8 lg:pb-6">
    <header class="sticky top-0 z-20 -mx-4 col-span-full flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-surface/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div class="min-w-0 basis-full sm:basis-0 sm:flex-1">
        <h1 class="truncate text-base font-bold">{{ store.set.title }}</h1>
        <p class="num text-xs text-muted">Marking +{{ store.set.marking.correct }} / −{{ store.set.marking.negative }} · {{ store.counts.answered }}/{{ store.counts.total }} answered</p>
      </div>
      <TimerBar :ends-at="store.attempt.endsAt" @expire="doSubmit" />
      <button class="btn lg:hidden" type="button" @click="openPalette">Questions</button>
      <button class="btn btn-primary" type="button" @click="showSubmit = true">Submit</button>
      <nav class="chip-strip -mb-1 flex w-full gap-2 overflow-x-auto pb-1 sm:flex-wrap" aria-label="Sections">
        <button
          v-for="(start, name) in store.sectionStart"
          :key="name"
          type="button"
          class="chip shrink-0"
          :class="q.section === name ? '!border-accent !bg-accent-soft !text-ink' : ''"
          :aria-current="q.section === name ? 'true' : undefined"
          @click="store.goTo(start)"
        >{{ name }}</button>
      </nav>
    </header>

    <main class="grid min-w-0 content-start gap-4">
      <QuestionPane :question="q" :number="store.index + 1" :total="store.questions.length" :selected="sel" :marked="isMarked" @select="store.select" />

      <div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:static lg:border-0 lg:bg-transparent lg:p-0">
        <div class="mx-auto grid max-w-[1440px] grid-cols-2 gap-2 sm:grid-cols-4">
          <button class="btn" type="button" :disabled="store.index === 0" @click="store.prev">← Previous</button>
          <button class="btn" type="button" :disabled="sel === null" @click="store.clear">Clear</button>
          <button class="btn" :class="isMarked ? '!border-mark !text-mark' : ''" type="button" @click="markAndNext">{{ isMarked ? 'Unmark' : 'Mark' }} &amp; next</button>
          <button class="btn btn-primary" type="button" :disabled="isLast" @click="saveAndNext">Save &amp; next →</button>
        </div>
      </div>
      <p class="hidden text-xs text-muted lg:block">Shortcuts: 1–4 or A–D choose · N next · P previous · M mark · Backspace clear</p>
    </main>

    <aside class="card hidden h-fit max-h-[calc(100dvh-9rem)] overflow-y-auto p-4 lg:sticky lg:top-24 lg:block" aria-label="Question palette">
      <QuestionPalette :set="store.set" :current="store.index" :state-of="store.stateOf" :counts="store.counts" @go="store.goTo" />
    </aside>

    <dialog ref="paletteEl" class="m-0 mt-auto max-h-[85dvh] w-full max-w-none rounded-t-2xl border border-line bg-surface p-4 text-ink backdrop:bg-black/50 lg:hidden" @close="showPalette = false">
      <div class="mb-3 flex items-center justify-between">
        <h2 class="text-lg font-bold">Questions</h2>
        <button class="btn" type="button" @click="closePalette">Close</button>
      </div>
      <QuestionPalette v-if="showPalette" :set="store.set" :current="store.index" :state-of="store.stateOf" :counts="store.counts" @go="goFromPalette" />
    </dialog>

    <SubmitDialog :open="showSubmit" :submitting="submitting" :error="submitError" :counts="store.counts" :negative="store.set.marking.negative" @cancel="showSubmit = false" @confirm="doSubmit" />
  </div>
</template>

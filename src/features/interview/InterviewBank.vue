<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import MathText from '@features/math/MathText.vue';
import RouteMap from '@features/navigation/RouteMap.vue';
import type { Interview } from '@shared/types/schemas';

type Item = Omit<Interview, 'review' | 'route'> & { reviewed: boolean; route?: import('@shared/types/schemas').PublicRoute };
const props = defineProps<{ items: Item[]; categories: string[] }>();

const q = ref('');
const category = ref('');
const company = ref('');
const practice = ref(false);
const open = ref<Set<string>>(new Set());
const done = ref<Set<string>>(new Set());
const KEY = 'np.interview.done';

onMounted(() => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) done.value = new Set(JSON.parse(raw) as string[]);
  } catch {
    /* private mode: progress simply is not saved */
  }
});
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify([...done.value]));
  } catch {
    /* ignore */
  }
};
const toggleDone = (id: string) => {
  const s = new Set(done.value);
  if (s.has(id)) s.delete(id);
  else s.add(id);
  done.value = s;
  save();
};
const toggleOpen = (id: string) => {
  const s = new Set(open.value);
  if (s.has(id)) s.delete(id);
  else s.add(id);
  open.value = s;
};

const companies = computed(() => [...new Set(props.items.map((i) => i.company).filter((c): c is string => Boolean(c)))].sort());
const label = (c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
const rank = { often: 0, sometimes: 1, rarely: 2 } as const;
const shown = computed(() => {
  const term = q.value.trim().toLowerCase();
  return props.items
    .filter((i) => (!category.value || i.category === category.value) && (!company.value || i.company === company.value))
    .filter((i) => !term || `${i.question} ${i.answer} ${i.tags.join(' ')}`.toLowerCase().includes(term))
    .sort((a, b) => rank[a.asked] - rank[b.asked] || a.id.localeCompare(b.id));
});
const countIn = (c: string) => props.items.filter((i) => i.category === c).length;
const paragraphs = (t: string) => t.split(/\n{2,}/).map((p) => p.split('\n'));
const isBullet = (l: string) => /^\s*[-*]\s+/.test(l);
const bullet = (l: string) => l.replace(/^\s*[-*]\s+/, '');
const tone = { easy: 'text-good', medium: 'text-warn', hard: 'text-bad' } as const;
const askedWord = { often: 'Asked often', sometimes: 'Asked sometimes', rarely: 'Asked rarely' } as const;
</script>

<template>
  <section class="grid gap-4">
    <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-end">
      <label class="grid gap-1 text-sm">
        <span class="text-muted">Search questions and answers</span>
        <input v-model="q" type="search" class="min-h-11 rounded-lg border border-line bg-surface px-3" placeholder="e.g. EEXI, free surface, Rule 15" />
      </label>
      <label class="grid gap-1 text-sm">
        <span class="text-muted">Company</span>
        <select v-model="company" class="min-h-11 rounded-lg border border-line bg-surface px-2">
          <option value="">Any</option>
          <option v-for="c in companies" :key="c" :value="c">{{ label(c) }}</option>
        </select>
      </label>
      <label class="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm">
        <input v-model="practice" type="checkbox" class="size-4" />
        Practice mode (answers hidden)
      </label>
    </div>

    <div class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
      <button type="button" class="chip min-h-9 shrink-0" :class="!category ? '!border-accent !bg-accent-soft !text-ink' : ''" :aria-pressed="!category" @click="category = ''">All <span class="num">{{ items.length }}</span></button>
      <button v-for="c in categories" :key="c" type="button" class="chip min-h-9 shrink-0" :class="category === c ? '!border-accent !bg-accent-soft !text-ink' : ''" :aria-pressed="category === c" @click="category = category === c ? '' : c">
        {{ c }} <span class="num">{{ countIn(c) }}</span>
      </button>
    </div>

    <p class="text-sm text-muted" role="status">{{ shown.length }} question{{ shown.length === 1 ? '' : 's' }} shown · {{ done.size }} marked as practised</p>
    <p v-if="shown.length === 0" class="card p-4 text-muted">Nothing matches. Clear the search or the filters.</p>

    <ul class="grid gap-3">
      <li v-for="it in shown" :key="it.id" class="card overflow-hidden">
        <div class="grid gap-2 p-4">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="chip">{{ it.category }}</span>
            <span v-if="it.company" class="chip">{{ label(it.company) }}</span>
            <span class="chip" :class="tone[it.difficulty]">{{ it.difficulty }}</span>
            <span class="chip">{{ askedWord[it.asked] }}</span>
            <span v-if="!it.reviewed" class="chip text-warn">not yet reviewed</span>
          </div>
          <h2 class="text-lg font-bold leading-snug"><MathText :text="it.question" /></h2>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="btn btn-primary min-h-10" :aria-expanded="open.has(it.id)" :aria-controls="`a-${it.id}`" @click="toggleOpen(it.id)">
              {{ open.has(it.id) ? 'Hide answer' : practice ? 'Reveal answer' : 'Show answer' }}
            </button>
            <label class="flex min-h-10 items-center gap-2 text-sm">
              <input type="checkbox" class="size-4" :checked="done.has(it.id)" @change="toggleDone(it.id)" />
              Practised
            </label>
          </div>
        </div>

        <div v-if="open.has(it.id)" :id="`a-${it.id}`" class="grid gap-4 border-t border-line p-4">
          <section aria-label="Model answer" class="grid max-w-prose gap-2">
            <h3 class="font-bold">Model answer</h3>
            <template v-for="(p, pi) in paragraphs(it.answer)" :key="pi">
              <ul v-if="p.every(isBullet)" class="grid list-disc gap-1 ps-5">
                <li v-for="(l, li) in p" :key="li"><MathText :text="bullet(l)" /></li>
              </ul>
              <p v-else><MathText :text="p.join(' ')" /></p>
            </template>
          </section>
          <RouteMap v-if="it.route" :route="it.route" :reveal="true" class="max-w-3xl" />
          <section aria-label="Key points" class="rounded-xl border-2 border-accent bg-accent-soft p-3">
            <h3 class="font-bold">What the examiner listens for</h3>
            <ul class="mt-1 grid list-disc gap-1 ps-5">
              <li v-for="(k, ki) in it.keyPoints" :key="ki"><MathText :text="k" /></li>
            </ul>
          </section>
          <section v-if="it.followUps.length" aria-label="Likely follow-up questions">
            <h3 class="font-bold">Likely follow-ups</h3>
            <ul class="mt-1 grid list-disc gap-1 ps-5 text-muted">
              <li v-for="(f, fi) in it.followUps" :key="fi"><MathText :text="f" /></li>
            </ul>
          </section>
          <aside v-if="it.tip" class="rounded-xl border-2 border-warn bg-warn-soft p-3" aria-label="Delivery tip">
            <p class="font-bold">Tip</p>
            <p class="mt-1"><MathText :text="it.tip" /></p>
          </aside>
          <p class="text-xs text-muted">Source: {{ it.source }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
/** Lightweight horizontal bars (plain CSS, zero chart JS). Value is 0..100. */
defineProps<{ title: string; items: { label: string; value: number; text: string; tone?: 'good' | 'bad' | 'accent' }[] }>();
const fill: Record<string, string> = { good: 'bg-good', bad: 'bg-bad', accent: 'bg-accent' };
</script>

<template>
  <figure class="card p-4">
    <figcaption class="mb-3 font-bold">{{ title }}</figcaption>
    <ul class="grid gap-3">
      <li v-for="it in items" :key="it.label">
        <div class="mb-1 flex items-baseline justify-between gap-2 text-sm"><span class="font-semibold">{{ it.label }}</span><span class="num text-muted">{{ it.text }}</span></div>
        <div class="h-3 overflow-hidden rounded-full bg-surface-2" role="img" :aria-label="`${it.label}: ${it.text}`">
          <div class="h-full rounded-full" :class="fill[it.tone ?? 'accent']" :style="{ width: `${Math.max(2, Math.min(100, it.value))}%` }" />
        </div>
      </li>
    </ul>
  </figure>
</template>

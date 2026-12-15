<script setup lang="ts">
import MathText from '@features/math/MathText.vue';
import type { Figure } from '@shared/types/schemas';
defineProps<{ figure: Figure; eager?: boolean }>();
</script>

<template>
  <figure class="grid justify-items-center gap-1 rounded-xl border border-line bg-white p-3">
    <!-- fixed width and height reserve the space, so the page does not jump when the picture loads -->
    <img :src="figure.src" :alt="figure.alt" :width="figure.width" :height="figure.height" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async" class="h-auto max-h-80 w-full max-w-md object-contain" />
    <figcaption v-if="figure.caption" class="min-w-0 text-center text-xs text-slate-600"><MathText :text="figure.caption" /></figcaption>
  </figure>
</template>

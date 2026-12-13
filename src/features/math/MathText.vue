<script setup lang="ts">
import 'katex/dist/katex.min.css';
import { computed, watch } from 'vue';
import { splitMath } from './macros';
import { loadKatex, mathReady, renderMath } from './katexLoader';

const props = defineProps<{ text: string; as?: 'span' | 'div' }>();

const segments = computed(() => (props.text.includes('$') ? splitMath(props.text) : null));
const hasMath = computed(() => Boolean(segments.value?.some((s) => s.type === 'math')));

// Reactive, not onMounted: Vue reuses this component when the question changes, so the text can gain math after mount.
watch(hasMath, (has) => { if (has) void loadKatex(); }, { immediate: true, flush: 'post' });
</script>

<template>
  <component :is="as ?? 'span'" class="math-text">
    <template v-if="!segments">{{ text }}</template>
    <template v-else v-for="(seg, i) in segments" :key="i">
      <template v-if="seg.type === 'text'">{{ seg.value }}</template>
      <template v-else-if="mathReady">
        <div v-if="seg.display" class="math-block" v-html="renderMath(seg.value, true)" />
        <span v-else v-html="renderMath(seg.value, false)" />
      </template>
      <!-- until KaTeX has loaded, keep the layout stable with muted source text -->
      <span v-else class="text-muted">{{ seg.display ? '…' : seg.value }}</span>
    </template>
  </component>
</template>

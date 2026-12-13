<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import type { PublicRoute } from '@shared/types/schemas';
import { computeView, fmtCourse, fmtNm, graticuleStep, greatCirclePoints, invMercY, legsOf, mercY, unwrapLons, wrap180 } from './geo';

/**
 * Sea route on a real coastline (Natural Earth 1:50m, clipped per question at build time).
 * No map tiles and no third-party requests. During a test `reveal` is false so computed courses and
 * distances (which can be the answer) stay hidden; the review screen sets it to true.
 */
const props = defineProps<{ route: PublicRoute; reveal?: boolean }>();

const W = 800;
const pts = computed(() => unwrapLons(props.route.waypoints));
const view = computed(() => computeView(pts.value));
const H = computed(() => Math.round((W * (view.value.y1 - view.value.y0)) / (view.value.x1 - view.value.x0)));
const sx = (lon: number) => ((lon - view.value.x0) / (view.value.x1 - view.value.x0)) * W;
const sy = (lat: number) => ((view.value.y1 - mercY(lat)) / (view.value.y1 - view.value.y0)) * H.value;

const land = ref<number[][] | null>(null);
const failed = ref(false);
onMounted(async () => {
  if (!props.route.map) return;
  try {
    const r = await fetch(props.route.map);
    if (!r.ok) throw new Error(String(r.status));
    land.value = ((await r.json()) as { rings: number[][] }).rings;
  } catch {
    failed.value = true;
  }
});

const landPath = computed(() => {
  const rings = land.value;
  if (!rings?.length) return '';
  const { x0, x1, y0, y1 } = view.value;
  const invX = W / (x1 - x0);
  const invY = H.value / (y1 - y0);
  return rings
    .map((ring) => {
      let d = '';
      for (let i = 0; i < ring.length; i += 2) {
        const x = ((ring[i]! - x0) * invX).toFixed(1);
        const y = ((y1 - mercY(ring[i + 1]!)) * invY).toFixed(1);
        d += `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      }
      return `${d}Z`;
    })
    .join('');
});

const lonLines = computed(() => {
  const step = graticuleStep(view.value.x1 - view.value.x0);
  const out: { x: number; label: string }[] = [];
  for (let l = Math.ceil(view.value.x0 / step) * step; l <= view.value.x1; l += step) {
    const n = ((((l + 180) % 360) + 360) % 360) - 180;
    out.push({ x: sx(l), label: `${Math.abs(n)}°${n < 0 ? 'W' : n > 0 ? 'E' : ''}` });
  }
  return out;
});
const latLines = computed(() => {
  const lat0 = invMercY(view.value.y0);
  const lat1 = invMercY(view.value.y1);
  const step = graticuleStep(lat1 - lat0);
  const out: { y: number; label: string }[] = [];
  for (let l = Math.ceil(lat0 / step) * step; l <= lat1; l += step) out.push({ y: sy(l), label: `${Math.abs(l)}°${l < 0 ? 'S' : l > 0 ? 'N' : ''}` });
  return out;
});

const legs = computed(() => legsOf(props.route.waypoints));
const track = computed(() => {
  const gc = props.route.mode === 'great-circle';
  const parts: string[] = [];
  for (let i = 0; i + 1 < pts.value.length; i++) {
    const a = pts.value[i]!;
    const b = pts.value[i + 1]!;
    const line = gc ? greatCirclePoints(a, b, 40).map((p) => ({ lat: p.lat, lon: a.lon + wrap180(p.lon - a.lon) })) : [a, b];
    parts.push(line.map((p, k) => `${k === 0 ? 'M' : 'L'}${sx(p.lon).toFixed(1)} ${sy(p.lat).toFixed(1)}`).join(''));
  }
  return parts.join('');
});

// Scale bar: a round number of nautical miles measured along the middle parallel (1 minute of arc is 1 NM).
const scale = computed(() => {
  const midLat = invMercY((view.value.y0 + view.value.y1) / 2);
  const degPerNm = 1 / (60 * Math.cos((midLat * Math.PI) / 180));
  const spanNm = (view.value.x1 - view.value.x0) / degPerNm;
  const nice = [10, 20, 50, 100, 200, 500, 1000, 2000].find((n) => n >= spanNm / 6) ?? 2000;
  return { nm: nice, px: (nice * degPerNm * W) / (view.value.x1 - view.value.x0) };
});

// Dense routes are summarised between named points: distances add up, the course is a single value only when there is one leg.
const rows = computed(() => {
  const gc = props.route.mode === 'great-circle';
  const out: { from: string; to: string; course: number | null; nm: number; gcNm: number }[] = [];
  let cur: { from: string; course: number | null; nm: number; gcNm: number; n: number } | null = null;
  props.route.waypoints.forEach((w, i) => {
    if (i === 0) {
      cur = { from: w.name, course: null, nm: 0, gcNm: 0, n: 0 };
      return;
    }
    const l = legs.value[i - 1]!;
    cur!.nm += gc ? l.gcNm : l.rhumbNm;
    cur!.gcNm += l.gcNm;
    cur!.n += 1;
    if (cur!.n === 1) cur!.course = gc ? l.gcCourse : l.rhumbCourse;
    if (named(w.role) || i === props.route.waypoints.length - 1) {
      out.push({ from: cur!.from, to: w.name, course: cur!.n === 1 ? cur!.course : null, nm: cur!.nm, gcNm: cur!.gcNm });
      cur = { from: w.name, course: null, nm: 0, gcNm: 0, n: 0 };
    }
  });
  return out;
});

const total = computed(() => {
  const gc = props.route.mode === 'great-circle';
  return legs.value.reduce((s, l) => s + (gc ? l.gcNm : l.rhumbNm), 0);
});
const roleColor = { port: 'var(--brand)', waypoint: 'var(--muted)', strait: 'var(--accent)', hazard: 'var(--bad)' } as const;
// On long routes only ports, straits and hazards get a label and a chip; plain track waypoints stay as small dots.
const dense = computed(() => props.route.waypoints.length > 10);
const named = (role: string) => !dense.value || role !== 'waypoint';
const listed = computed(() => props.route.waypoints.filter((w) => named(w.role)));
const hiddenCount = computed(() => props.route.waypoints.length - listed.value.length);
const label = computed(() => `${props.route.title ?? 'Sea route'}: ${props.route.waypoints.map((w) => w.name).join(' to ')}`);
</script>

<template>
  <figure class="grid min-w-0 gap-2" :aria-label="label">
    <div class="min-w-0 overflow-hidden rounded-xl border border-line" :style="{ aspectRatio: `${W} / ${H}`, background: 'color-mix(in srgb, var(--accent-soft) 55%, var(--surface))' }">
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="label" class="block h-auto w-full" preserveAspectRatio="xMidYMid meet">
        <g stroke="var(--border)" stroke-width="1" opacity="0.7">
          <line v-for="l in lonLines" :key="`x${l.x}`" :x1="l.x" y1="0" :x2="l.x" :y2="H" />
          <line v-for="l in latLines" :key="`y${l.y}`" x1="0" :y1="l.y" :x2="W" :y2="l.y" />
        </g>
        <path :d="landPath" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="0.8" stroke-linejoin="round" fill-rule="evenodd" />
        <g font-size="12" fill="var(--muted)" font-family="inherit">
          <text v-for="l in lonLines" :key="`xt${l.x}`" :x="l.x + 3" :y="H - 5">{{ l.label }}</text>
          <text v-for="l in latLines" :key="`yt${l.y}`" x="4" :y="l.y - 3">{{ l.label }}</text>
        </g>
        <path :d="track" fill="none" stroke="var(--bg)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        <path :d="track" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="9 6" />
        <g v-for="(p, i) in pts" :key="i">
          <circle :cx="sx(p.lon)" :cy="sy(p.lat)" :r="named(p.role) ? 7 : 3.5" :fill="roleColor[p.role]" stroke="var(--bg)" :stroke-width="named(p.role) ? 2.5 : 1.5" />
          <text v-if="named(p.role)" :x="sx(p.lon) + 11" :y="sy(p.lat) - 9" font-size="15" font-weight="700" fill="var(--text)" stroke="var(--bg)" stroke-width="4" paint-order="stroke" font-family="inherit">{{ p.name }}</text>
        </g>
        <g transform="translate(26 28)" fill="var(--text)" font-size="12" font-weight="700" text-anchor="middle" font-family="inherit">
          <path d="M0 -16 L7 6 L0 1 L-7 6 Z" fill="var(--text)" />
          <text y="22">N</text>
        </g>
        <g :transform="`translate(${W - scale.px - 18} ${H - 26})`" font-size="12" fill="var(--text)" font-family="inherit">
          <rect :width="scale.px" height="5" fill="var(--text)" />
          <text :x="scale.px / 2" y="-4" text-anchor="middle">{{ scale.nm }} NM</text>
        </g>
      </svg>
    </div>
    <p v-if="failed" class="text-sm text-warn">The coastline could not be loaded. The waypoints are listed below.</p>
    <figcaption class="text-xs text-muted">
      Mercator chart, north up. {{ route.mode === 'great-circle' ? 'Great-circle track (curved on this chart).' : 'Rhumb-line track (straight on this chart).' }} Scale is true along the middle parallel.
    </figcaption>

    <ol class="flex flex-wrap gap-2 text-sm" aria-label="Waypoints in order">
      <li v-for="(w, i) in listed" :key="i" class="chip"><span class="num text-muted">{{ i + 1 }}</span> {{ w.name }}
        <span class="num text-muted">{{ Math.abs(w.lat).toFixed(2) }}°{{ w.lat < 0 ? 'S' : 'N' }} {{ Math.abs(w.lon).toFixed(2) }}°{{ w.lon < 0 ? 'W' : 'E' }}</span>
      </li>
    </ol>

    <p v-if="hiddenCount" class="text-xs text-muted">{{ hiddenCount }} intermediate track waypoints are drawn as small dots and not listed.</p>
    <div v-if="reveal" class="overflow-x-auto">
      <table class="w-full min-w-[26rem] text-sm">
        <caption class="mb-1 text-left font-semibold">Navigation, leg by leg ({{ route.mode === 'great-circle' ? 'initial great-circle course' : 'rhumb-line course' }})</caption>
        <thead class="text-left text-muted">
          <tr><th class="py-1 pr-3">Leg</th><th class="pr-3">Course</th><th class="pr-3">Distance</th><th>Great-circle</th></tr>
        </thead>
        <tbody class="num">
          <tr v-for="(l, i) in rows" :key="i" class="border-t border-line">
            <td class="py-1 pr-3">{{ l.from }} → {{ l.to }}</td>
            <td class="pr-3">{{ l.course === null ? 'several legs' : fmtCourse(l.course) + 'T' }}</td>
            <td class="pr-3">{{ fmtNm(l.nm) }}</td>
            <td class="text-muted">{{ fmtNm(l.gcNm) }}</td>
          </tr>
          <tr class="border-t-2 border-line font-bold"><td class="py-1 pr-3">Total</td><td></td><td>{{ fmtNm(total) }}</td><td></td></tr>
        </tbody>
      </table>
      <p class="mt-1 text-xs text-muted">Computed on a sphere (1 NM = 1 arc-minute). Treat as approximate; ports are given as harbour positions.</p>
    </div>
    <p v-else class="text-xs text-muted">Courses and distances are shown in the review after you submit.</p>
  </figure>
</template>

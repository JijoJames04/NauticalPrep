import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import { computeView, invMercY, unwrapLons } from '../../../src/features/navigation/geo';
import type { PublicRoute, Route } from '../../../src/shared/types/schemas';
import { ROOT } from './load';

type Ring = [number, number][];
let rings50: Ring[] | null = null;

/** Natural Earth 1:50m land from the world-atlas package, as plain lon/lat rings. */
function landRings(): Ring[] {
  if (rings50) return rings50;
  const file = join(ROOT, 'node_modules', 'world-atlas', 'land-50m.json');
  const topo = JSON.parse(readFileSync(file, 'utf8')) as Topology;
  const fc = feature(topo, topo.objects.land as never) as unknown as { features?: { geometry: { type: string; coordinates: unknown } }[]; geometry?: { type: string; coordinates: unknown } };
  const geoms = fc.features ? fc.features.map((f) => f.geometry) : [fc.geometry!];
  const out: Ring[] = [];
  for (const g of geoms) {
    const polys = g.type === 'MultiPolygon' ? (g.coordinates as number[][][][]) : [g.coordinates as number[][][]];
    for (const poly of polys) for (const ring of poly) out.push(ring as Ring);
  }
  rings50 = out;
  return out;
}

/** Sutherland-Hodgman clip of a closed ring against an axis-aligned box. */
export function clipRing(ring: Ring, x0: number, y0: number, x1: number, y1: number): Ring {
  type Edge = { inside: (p: [number, number]) => boolean; cut: (a: [number, number], b: [number, number]) => [number, number] };
  const edges: Edge[] = [
    { inside: (p) => p[0] >= x0, cut: (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])] },
    { inside: (p) => p[0] <= x1, cut: (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])] },
    { inside: (p) => p[1] >= y0, cut: (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0] },
    { inside: (p) => p[1] <= y1, cut: (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1] },
  ];
  let out = ring;
  for (const e of edges) {
    const input = out;
    out = [];
    if (input.length === 0) break;
    for (let i = 0; i < input.length; i++) {
      const cur = input[i]!;
      const prev = input[(i + input.length - 1) % input.length]!;
      if (e.inside(cur)) {
        if (!e.inside(prev)) out.push(e.cut(prev, cur));
        out.push(cur);
      } else if (e.inside(prev)) out.push(e.cut(prev, cur));
    }
  }
  return out;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Land for one route: only the rings that touch the map window, clipped to it. Typically a few KB. */
export function landForRoute(route: Route): { rings: number[][] } {
  const pts = unwrapLons(route.waypoints);
  const v = computeView(pts);
  const pad = 0.06;
  const dx = (v.x1 - v.x0) * pad;
  const dy = (v.y1 - v.y0) * pad;
  const lat0 = invMercY(v.y0 - dy);
  const lat1 = invMercY(v.y1 + dy);
  const out: number[][] = [];
  for (const shift of [-360, 0, 360]) {
    const x0 = v.x0 - dx - shift;
    const x1 = v.x1 + dx - shift;
    for (const ring of landRings()) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const [x, y] of ring) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
      if (maxX < x0 || minX > x1 || maxY < lat0 || minY > lat1) continue;
      const clipped = clipRing(ring, x0, lat0, x1, lat1);
      if (clipped.length < 3) continue;
      const flat: number[] = [];
      let last = '';
      for (const [x, y] of clipped) {
        const k = `${r2(x + shift)},${r2(y)}`;
        if (k === last) continue;
        last = k;
        flat.push(r2(x + shift), r2(y));
      }
      if (flat.length >= 6) out.push(flat);
    }
  }
  return { rings: out };
}

/** Write one map file per distinct route and return the public path. Old files are removed by the caller via cleanMaps. */
export function writeRouteMap(route: Route, qid: string, write = true): string {
  const dir = join(ROOT, 'public', 'data', 'maps');
  const body = JSON.stringify(landForRoute(route));
  const hash = createHash('sha256').update(body).digest('hex').slice(0, 10);
  const name = `${qid.toLowerCase()}.${hash}.json`;
  if (write) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, name), body);
  }
  return `/data/maps/${name}`;
}

export function cleanMaps(): void {
  const dir = join(ROOT, 'public', 'data', 'maps');
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.json')) rmSync(join(dir, f)); // keep README.md
}

export type { PublicRoute };

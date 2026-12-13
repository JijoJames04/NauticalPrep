/**
 * Navigation maths for the route map. Pure functions, shared by the browser and the content build.
 * Distances are in nautical miles on a sphere of mean radius (1 NM = 1 arc-minute of a great circle).
 */

export const EARTH_RADIUS_NM = 3440.065;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

export interface LatLon {
  lat: number;
  lon: number;
}

/** Normalise a bearing to 0 <= x < 360. */
export const norm360 = (d: number) => ((d % 360) + 360) % 360;
/** Normalise a longitude difference to -180 < x <= 180. */
export const wrap180 = (d: number) => {
  const x = norm360(d + 180) - 180;
  return x === -180 ? 180 : x;
};

/** Great-circle distance (haversine). */
export function greatCircleNm(a: LatLon, b: LatLon): number {
  const p1 = rad(a.lat);
  const p2 = rad(b.lat);
  const dp = p2 - p1;
  const dl = rad(wrap180(b.lon - a.lon));
  const h = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * EARTH_RADIUS_NM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Initial great-circle course from a to b, degrees true. */
export function greatCircleCourse(a: LatLon, b: LatLon): number {
  const p1 = rad(a.lat);
  const p2 = rad(b.lat);
  const dl = rad(wrap180(b.lon - a.lon));
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return norm360(deg(Math.atan2(y, x)));
}

/** Meridional parts in radians of latitude: ln tan(pi/4 + phi/2). */
const psi = (latDeg: number) => Math.log(Math.tan(Math.PI / 4 + rad(Math.max(-89.5, Math.min(89.5, latDeg))) / 2));

/** Rhumb-line (Mercator sailing) course and distance. */
export function rhumb(a: LatLon, b: LatLon): { courseDeg: number; distanceNm: number } {
  const dphi = rad(b.lat - a.lat);
  const dpsi = psi(b.lat) - psi(a.lat);
  const dl = rad(wrap180(b.lon - a.lon));
  const q = Math.abs(dpsi) > 1e-12 ? dphi / dpsi : Math.cos(rad(a.lat));
  return { courseDeg: norm360(deg(Math.atan2(dl, dpsi))), distanceNm: Math.hypot(dphi, q * dl) * EARTH_RADIUS_NM };
}

/** Points along the great circle from a to b (inclusive), for drawing the curve on a Mercator chart. */
export function greatCirclePoints(a: LatLon, b: LatLon, steps = 48): LatLon[] {
  const p1 = rad(a.lat);
  const l1 = rad(a.lon);
  const p2 = rad(b.lat);
  const l2 = l1 + rad(wrap180(b.lon - a.lon));
  const d = greatCircleNm(a, b) / EARTH_RADIUS_NM;
  if (d < 1e-9) return [a, b];
  const out: LatLon[] = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    out.push({ lat: deg(Math.atan2(z, Math.hypot(x, y))), lon: deg(Math.atan2(y, x)) });
  }
  return out;
}

export interface Leg {
  from: string;
  to: string;
  rhumbCourse: number;
  rhumbNm: number;
  gcCourse: number;
  gcNm: number;
}

export function legsOf(points: (LatLon & { name: string })[]): Leg[] {
  const legs: Leg[] = [];
  for (let i = 0; i + 1 < points.length; i++) {
    const a = points[i]!;
    const b = points[i + 1]!;
    const r = rhumb(a, b);
    legs.push({ from: a.name, to: b.name, rhumbCourse: r.courseDeg, rhumbNm: r.distanceNm, gcCourse: greatCircleCourse(a, b), gcNm: greatCircleNm(a, b) });
  }
  return legs;
}

// ---- Mercator view (x = longitude in degrees, y = Mercator ordinate in degree-equivalents) ----

export const mercY = (latDeg: number) => deg(psi(latDeg));
export const invMercY = (y: number) => deg(2 * Math.atan(Math.exp(rad(y))) - Math.PI / 2);

export interface View {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

/** Make longitudes continuous along the route so a track over the 180th meridian does not jump. */
export function unwrapLons<T extends LatLon>(points: T[]): T[] {
  let prev = points[0]?.lon ?? 0;
  return points.map((p, i) => {
    if (i === 0) return p;
    const lon = prev + wrap180(p.lon - prev);
    prev = lon;
    return { ...p, lon };
  });
}

/** The map window for a route: all waypoints plus margin, forced to a comfortable aspect ratio. Same result on server and client. */
export function computeView(points: LatLon[], aspect = 1.45): View {
  const pts = unwrapLons(points);
  const xs = pts.map((p) => p.lon);
  const ys = pts.map((p) => mercY(p.lat));
  let x0 = Math.min(...xs);
  let x1 = Math.max(...xs);
  let y0 = Math.min(...ys);
  let y1 = Math.max(...ys);
  const padX = Math.max(2.5, (x1 - x0) * 0.18);
  const padY = Math.max(2.5, (y1 - y0) * 0.18);
  x0 -= padX; x1 += padX; y0 -= padY; y1 += padY;
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h < aspect) {
    const nw = h * aspect;
    x0 -= (nw - w) / 2; x1 += (nw - w) / 2;
  } else if (w / h > aspect * 1.5) {
    const nh = w / (aspect * 1.5);
    y0 -= (nh - h) / 2; y1 += (nh - h) / 2;
  }
  // keep inside the mercator world
  const lim = mercY(80);
  y0 = Math.max(-lim, y0);
  y1 = Math.min(lim, y1);
  return { x0, x1, y0, y1 };
}

/** Pick a sensible graticule step (degrees) for a span. */
export function graticuleStep(span: number): number {
  const steps = [1, 2, 5, 10, 15, 20, 30, 45];
  return steps.find((s) => span / s <= 6) ?? 60;
}

export const fmtCourse = (c: number) => `${String(Math.round(c) % 360).padStart(3, '0')}°`;
export const fmtNm = (n: number) => `${n.toLocaleString('en-IN', { maximumFractionDigits: 0 })} NM`;

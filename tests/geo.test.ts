import { describe, expect, test } from 'bun:test';
import { computeView, greatCircleCourse, greatCircleNm, greatCirclePoints, graticuleStep, legsOf, rhumb, unwrapLons, wrap180 } from '../src/features/navigation/geo';

describe('navigation geometry', () => {
  test('one degree of latitude is about 60 NM', () => {
    expect(greatCircleNm({ lat: 0, lon: 0 }, { lat: 1, lon: 0 })).toBeCloseTo(60.04, 1);
    expect(rhumb({ lat: 10, lon: 20 }, { lat: 11, lon: 20 }).distanceNm).toBeCloseTo(60.04, 1);
  });
  test('due east along the equator is course 090 and 60 NM per degree', () => {
    const r = rhumb({ lat: 0, lon: 10 }, { lat: 0, lon: 11 });
    expect(r.courseDeg).toBeCloseTo(90, 5);
    expect(r.distanceNm).toBeCloseTo(60.04, 1);
  });
  test('departure shrinks with latitude: 1 degree of longitude at 60N is about 30 NM', () => {
    expect(rhumb({ lat: 60, lon: 0 }, { lat: 60, lon: 1 }).distanceNm).toBeCloseTo(60.04 * Math.cos(Math.PI / 3), 1);
  });
  test('a rhumb line is never shorter than the great circle', () => {
    const a = { lat: 51.5, lon: -0.1 };
    const b = { lat: 40.7, lon: -74 };
    expect(rhumb(a, b).distanceNm).toBeGreaterThan(greatCircleNm(a, b));
  });
  test('great-circle course out of London towards New York is north of west', () => {
    const c = greatCircleCourse({ lat: 51.5, lon: -0.1 }, { lat: 40.7, lon: -74 });
    expect(c).toBeGreaterThan(280);
    expect(c).toBeLessThan(300);
  });
  test('longitudes wrap and unwrap across 180', () => {
    expect(wrap180(190)).toBe(-170);
    const u = unwrapLons([{ lat: 0, lon: 170 }, { lat: 0, lon: -170 }]);
    expect(u[1]!.lon).toBe(190);
    expect(rhumb({ lat: 0, lon: 170 }, { lat: 0, lon: -170 }).distanceNm).toBeCloseTo(1200.8, 0);
  });
  test('great-circle sample points start and end on the endpoints', () => {
    const pts = greatCirclePoints({ lat: 10, lon: 70 }, { lat: 20, lon: 100 }, 10);
    expect(pts[0]!.lat).toBeCloseTo(10, 5);
    expect(pts[10]!.lon).toBeCloseTo(100, 5);
  });
  test('legs list every pair of waypoints', () => {
    const legs = legsOf([{ name: 'A', lat: 0, lon: 0 }, { name: 'B', lat: 0, lon: 1 }, { name: 'C', lat: 1, lon: 1 }]);
    expect(legs.length).toBe(2);
    expect(legs[1]!.rhumbCourse).toBeCloseTo(0, 3);
  });
  test('the view contains every waypoint and keeps a usable shape', () => {
    const pts = [{ lat: 18.9, lon: 72.8 }, { lat: 7, lon: 79.8 }];
    const v = computeView(pts);
    expect(v.x0).toBeLessThan(72.8);
    expect(v.x1).toBeGreaterThan(79.8);
    const ratio = (v.x1 - v.x0) / (v.y1 - v.y0);
    expect(ratio).toBeGreaterThanOrEqual(1.4);
    expect(ratio).toBeLessThanOrEqual(2.2);
  });
  test('graticule steps scale with the span', () => {
    expect(graticuleStep(12)).toBe(2);
    expect(graticuleStep(120)).toBe(20);
  });
});

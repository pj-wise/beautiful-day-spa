// Shared helpers for the procedural Sakura Sanctuary art generator.
// Everything here is deterministic: the same seed always produces the same artwork.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const r1 = (n) => Math.round(n * 10) / 10;

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

export function mix(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const c = a.map((v, i) => Math.round(lerp(v, b[i], clamp(t, 0, 1))));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Approximate gaussian in [-1, 1]-ish range. */
export function gauss(rand) {
  return (rand() + rand() + rand() + rand() - 2) / 2;
}

/** Smooth 1D value noise built from layered sines with random phases. */
export function ridgeNoise(rand, octaves = 5) {
  const layers = Array.from({ length: octaves }, (_, i) => ({
    f: (0.6 + rand() * 0.8) * Math.pow(2.1, i),
    p: rand() * Math.PI * 2,
    a: Math.pow(0.52, i),
  }));
  return (x) => layers.reduce((s, l) => s + Math.sin(x * l.f + l.p) * l.a, 0);
}

/** Catmull-Rom spline through points, returned as an SVG path fragment (without the initial M). */
export function smoothThrough(points) {
  if (points.length < 2) return '';
  let d = '';
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${r1(c1x)},${r1(c1y)} ${r1(c2x)},${r1(c2y)} ${r1(p2.x)},${r1(p2.y)}`;
  }
  return d;
}

/** Shared SVG filter for washi paper grain. */
export const paperGrainFilter = (id = 'grain', opacity = 0.08) => `
  <filter id="${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.22  0 0 0 ${opacity} 0"/>
  </filter>
  <filter id="${id}-fiber" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves="2" seed="3" result="f"/>
    <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 ${opacity * 0.7} 0"/>
  </filter>`;

export const palette = {
  sakura: '#DCA5AF',
  blossom: '#F4DEE2',
  ivory: '#F8F5EE',
  sage: '#7D907C',
  cedar: '#59463C',
  sumi: '#252D29',
  rose: '#8E4B5D',
  stone: '#C9C5B9',
};

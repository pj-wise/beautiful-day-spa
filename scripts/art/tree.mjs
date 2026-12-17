// Procedural mature cherry blossom tree (Prunus serrulata-inspired), rendered as layered SVG.
// The trunk and scaffold limbs are art-directed; finer branching and blossom clusters are grown
// procedurally from a seed so the result is organic but repeatable.
import { mulberry32, lerp, clamp, r1, gauss, smoothThrough, mix } from './lib.mjs';

const BARK_DARK = '#33281f';
const BARK_MID = '#4a3a30';
const BARK_LIGHT = '#8c7464';

const BLOSSOM_SHADOW = '#c48797';
const BLOSSOM_MID = '#eac2ca';
const BLOSSOM_LIGHT = '#fae9ec';
const BLOSSOM_HIGHLIGHT = '#fff8f5';

function blossomColor(l) {
  if (l < 0.35) return mix(BLOSSOM_SHADOW, BLOSSOM_MID, l / 0.35);
  if (l < 0.75) return mix(BLOSSOM_MID, BLOSSOM_LIGHT, (l - 0.35) / 0.4);
  return mix(BLOSSOM_LIGHT, BLOSSOM_HIGHLIGHT, (l - 0.75) / 0.25);
}

/**
 * @param {object} o
 * @param {number} o.seed
 * @param {{x:number,y:number}} o.base trunk base
 * @param {number} o.trunkAngle radians (−π/2 = straight up)
 * @param {number} o.trunkLength
 * @param {number} o.trunkWidth
 * @param {Array<{t:number, angle:number, len:number, width:number}>} o.scaffolds
 * @param {number} o.maxDepth
 * @param {{x:number,y:number}} o.light light direction (unit-ish vector toward the light)
 * @param {number} o.blossomScale
 * @param {number} o.flowerSize
 * @param {string} o.skyTint colour blossoms fade toward with distance
 */
export function growTree(o) {
  const rand = mulberry32(o.seed);
  const branches = [];
  const clusters = [];

  function grow(start, ang, len, w, depth, z, side) {
    const segs = clamp(Math.round(len / 32), 3, 26);
    const pts = [{ x: start.x, y: start.y, w: depth === 0 ? w * 1.35 : w }];
    let a = ang;
    const bend = (rand() - 0.5) * (depth === 0 ? 0.25 : 0.6);
    const jitter = depth === 0 ? 0.05 : 0.09 + depth * 0.025;
    // Cherry trees spread outward: scaffolds and laterals lean toward a shallow upward angle.
    const spreadTarget = side < 0 ? -Math.PI + 0.42 : -0.42;
    let x = start.x;
    let y = start.y;
    const b = o.bounds;
    for (let i = 1; i <= segs; i++) {
      // Soft composition bounds: growth thins out gradually instead of stopping on a hard edge.
      if (b && depth > 1) {
        const over = (b.minX - x) / (b.soft ?? 220);
        if (over > 0 && rand() < over * 0.6) break;
        if (y < b.minY || x > b.maxX) break;
        if (b.maxY && y > b.maxY + rand() * 50) break;
      }
      const t = i / segs;
      a += (rand() - 0.5) * jitter + bend / segs;
      if (depth >= 1) a += (spreadTarget - a) * 0.035;
      // Thin, long twigs arch gently under their own weight.
      if (depth >= 3) a += 0.012 * (depth - 2);
      x += Math.cos(a) * (len / segs);
      y += Math.sin(a) * (len / segs);
      pts.push({ x, y, w: w * (1 - t * 0.55) });
    }
    if (pts.length < 2) return;
    const branch = { pts, depth, z, w };
    branches.push(branch);

    // Blossom clusters along the outer portion of finer branches.
    if (depth >= 2) {
      const startT = depth >= 4 ? 0.1 : 0.45;
      for (let i = 1; i < pts.length; i++) {
        const t = i / (pts.length - 1);
        if (t < startT) continue;
        if (rand() > (depth >= 4 ? (o.density ?? 0.45) : (o.density ?? 0.45) * 0.5)) continue;
        const p = pts[i];
        clusters.push({
          x: p.x + gauss(rand) * 10,
          y: p.y + gauss(rand) * 10 - 4,
          r: (12 + rand() * 20 + (depth >= 4 ? 8 : 0)) * o.blossomScale,
          z: clamp(z + gauss(rand) * 0.25, 0, 1),
        });
      }
    }

    const end = pts[pts.length - 1];
    if (depth >= o.maxDepth || len < 26 || w < 0.9) {
      clusters.push({
        x: end.x,
        y: end.y - 3,
        r: (22 + rand() * 20) * o.blossomScale,
        z: clamp(z + gauss(rand) * 0.2, 0, 1),
      });
      return;
    }

    if (depth === 0) {
      for (const s of o.scaffolds) {
        const idx = Math.round(s.t * (pts.length - 1));
        const p = pts[idx];
        const sd = Math.cos(s.angle) < 0 ? -1 : 1;
        grow(p, s.angle, s.len, s.width, 1, s.z ?? 0.5, sd);
      }
      return;
    }

    const lateralCount = depth <= 2 ? 3 + Math.floor(rand() * 2) : 2 + Math.floor(rand() * 2);
    const positions = Array.from({ length: lateralCount }, () => 0.3 + rand() * 0.62).sort((p, q) => p - q);
    let alt = rand() < 0.5 ? -1 : 1;
    for (const t of positions) {
      const idx = Math.max(1, Math.round(t * (pts.length - 1)));
      const p = pts[idx];
      const prev = pts[idx - 1];
      const localA = Math.atan2(p.y - prev.y, p.x - prev.x);
      alt *= -1;
      let ca = localA + alt * (0.38 + rand() * 0.55);
      // keep growth broadly upward/outward
      ca = clamp(ca, -Math.PI + 0.05, 0.25);
      const cLen = len * (0.42 + rand() * 0.3);
      const cW = p.w * (0.5 + rand() * 0.2);
      const cz = clamp(z + (rand() - 0.5) * 0.5, 0, 1);
      grow(p, ca, cLen, cW, depth + 1, cz, Math.cos(ca) < 0 ? -1 : 1);
    }
    // leader continues the branch
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const la = Math.atan2(last.y - prev.y, last.x - prev.x) + (rand() - 0.5) * 0.4;
    grow(last, clamp(la, -Math.PI + 0.05, 0.3), len * (0.6 + rand() * 0.15), last.w * 0.92, depth + 1, z, side);
  }

  grow(o.base, o.trunkAngle, o.trunkLength, o.trunkWidth, 0, 0.5, -1);
  return { branches, clusters };
}

function branchPath(b) {
  const pts = b.pts;
  const left = [];
  const right = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[Math.min(i + 1, pts.length - 1)];
    const o = pts[Math.max(i - 1, 0)];
    const dx = q.x - o.x;
    const dy = q.y - o.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    left.push({ x: p.x + (nx * p.w) / 2, y: p.y + (ny * p.w) / 2 });
    right.push({ x: p.x - (nx * p.w) / 2, y: p.y - (ny * p.w) / 2 });
  }
  const rr = right.reverse();
  return `M${r1(left[0].x)},${r1(left[0].y)}${smoothThrough(left)} L${r1(rr[0].x)},${r1(rr[0].y)}${smoothThrough(rr)} Z`;
}

function edgePath(b, offset) {
  // A thin line offset toward the light to suggest a rounded, lit limb.
  const pts = b.pts.map((p, i, arr) => {
    const q = arr[Math.min(i + 1, arr.length - 1)];
    const o = arr[Math.max(i - 1, 0)];
    const dx = q.x - o.x;
    const dy = q.y - o.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    return { x: p.x + nx * p.w * offset, y: p.y + ny * p.w * offset };
  });
  return `M${r1(pts[0].x)},${r1(pts[0].y)}${smoothThrough(pts)}`;
}

/** Renders the tree into layered SVG groups. */
export function renderTree(tree, o) {
  const rand = mulberry32(o.seed + 99);
  const { branches, clusters } = tree;

  // canopy centre for lighting
  const cx = clusters.reduce((s, c) => s + c.x, 0) / clusters.length;
  const cy = clusters.reduce((s, c) => s + c.y, 0) / clusters.length;
  const spanX = Math.max(...clusters.map((c) => Math.abs(c.x - cx))) || 1;
  const spanY = Math.max(...clusters.map((c) => Math.abs(c.y - cy))) || 1;

  const layers = { back: [], mid: [], front: [] };
  const masses = { back: [], mid: [], front: [] };

  for (const c of clusters) {
    const gl = clamp(0.5 + ((c.x - cx) / spanX) * o.light.x * 0.45 + ((c.y - cy) / spanY) * o.light.y * 0.5, 0, 1);
    const layer = c.z < 0.3 ? 'back' : c.z > 0.72 ? 'front' : 'mid';
    const fade = layer === 'back' ? 0.28 : 0;
    masses[layer].push(
      `<circle cx="${r1(c.x)}" cy="${r1(c.y)}" r="${r1(c.r * 1.08)}" fill="${mix(blossomColor(gl * 0.75), o.skyTint, fade)}"/>`,
    );
    const count = Math.round((c.r * c.r) / (o.flowerSize * o.flowerSize * (o.sparsity ?? 0.9)));
    for (let i = 0; i < count; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * c.r;
      const fx = c.x + Math.cos(ang) * dist;
      const fy = c.y + Math.sin(ang) * dist * 0.85;
      const local = ((fx - c.x) * o.light.x + (fy - c.y) * o.light.y) / c.r;
      const l = clamp(gl * 0.65 + local * 0.35 + (rand() - 0.5) * 0.25 + 0.12, 0, 1);
      let col = blossomColor(l);
      if (rand() < 0.08) col = mix(col, '#fffdf8', 0.6); // occasional ivory bloom
      col = mix(col, o.skyTint, fade);
      const s = o.flowerSize * (0.55 + rand() * 0.6) * (layer === 'front' ? 1.15 : 1);
      const rot = Math.round(rand() * 72);
      const useBud = rand() < 0.12;
      layers[layer].push(
        useBud
          ? `<ellipse cx="${r1(fx)}" cy="${r1(fy)}" rx="${r1(s * 0.35)}" ry="${r1(s * 0.5)}" fill="${mix(col, BLOSSOM_SHADOW, 0.35)}" transform="rotate(${rot} ${r1(fx)} ${r1(fy)})"/>`
          : `<use href="#fl" transform="translate(${r1(fx)} ${r1(fy)}) rotate(${rot}) scale(${(s / 10).toFixed(2)})" fill="${col}"/>`,
      );
      if (!useBud && layer !== 'back' && s > o.flowerSize * 0.8 && rand() < 0.45) {
        layers[layer].push(`<circle cx="${r1(fx)}" cy="${r1(fy)}" r="${r1(s * 0.11)}" fill="#a9566b" opacity="0.75"/>`);
      }
    }
  }

  const sorted = [...branches].sort((a, b) => b.w - a.w);
  const barkFill = (b) =>
    b.depth === 0 ? BARK_DARK : b.w > 10 ? BARK_MID : mix(BARK_MID, '#6b5547', clamp(b.depth / 6, 0, 1));
  const branchSvg = sorted
    .map((b) => {
      let s = `<path d="${branchPath(b)}" fill="${barkFill(b)}"/>`;
      if (b.w > 5) {
        s += `<path d="${edgePath(b, 0.22)}" fill="none" stroke="${BARK_LIGHT}" stroke-opacity="0.45" stroke-width="${r1(Math.max(1, b.w * 0.16))}" stroke-linecap="round"/>`;
        s += `<path d="${edgePath(b, -0.3)}" fill="none" stroke="#1f1813" stroke-opacity="0.35" stroke-width="${r1(Math.max(1, b.w * 0.2))}" stroke-linecap="round"/>`;
      }
      return s;
    })
    .join('');

  // Horizontal lenticels — a characteristic detail of cherry bark.
  const lenticels = [];
  for (const b of branches.filter((x) => x.w > 12)) {
    for (let i = 1; i < b.pts.length - 1; i++) {
      const p = b.pts[i];
      const q = b.pts[i + 1];
      const a = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2;
      const n = Math.round(p.w / 9);
      for (let k = 0; k < n; k++) {
        if (rand() < 0.5) continue;
        const off = (rand() - 0.5) * p.w * 0.7;
        const along = rand() * Math.hypot(q.x - p.x, q.y - p.y);
        const ba = a - Math.PI / 2;
        const lx = p.x + Math.cos(ba) * along + Math.cos(a) * off;
        const ly = p.y + Math.sin(ba) * along + Math.sin(a) * off;
        const ll = 2 + rand() * Math.min(10, p.w * 0.18);
        lenticels.push(
          `<line x1="${r1(lx - (Math.cos(a) * ll) / 2)}" y1="${r1(ly - (Math.sin(a) * ll) / 2)}" x2="${r1(lx + (Math.cos(a) * ll) / 2)}" y2="${r1(ly + (Math.sin(a) * ll) / 2)}"/>`,
        );
      }
    }
  }

  const defs = `
    <path id="fl" d="${flowerPath()}"/>
    <filter id="mass" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${o.massBlur ?? 7}"/></filter>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${o.backBlur ?? 1.3}"/></filter>
    <filter id="bark" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="${o.barkRough ?? 4}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;

  return {
    defs,
    back: `<g filter="url(#mass)" opacity="0.4">${masses.back.join('')}</g><g filter="url(#soft)" opacity="0.9">${layers.back.join('')}</g>`,
    branches: `<g filter="url(#bark)">${branchSvg}</g><g stroke="#c9b5a6" stroke-opacity="0.35" stroke-width="1.3" stroke-linecap="round">${lenticels.join('')}</g>`,
    mid: `<g filter="url(#mass)" opacity="${o.massOpacity ?? 0.45}">${masses.mid.join('')}</g><g>${layers.mid.join('')}</g>`,
    front: `<g filter="url(#mass)" opacity="${o.massOpacity ?? 0.45}">${masses.front.join('')}</g><g>${layers.front.join('')}</g>`,
    stats: { branches: branches.length, clusters: clusters.length },
  };
}

/** Five notched petals around a centre, unit size ≈ 10. Fill is inherited from <use>. */
export function flowerPath() {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const rot = (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    // petal pointing along +x: base at 0, notch at tip
    const P = [
      [0.6, 0],
      [3.2, -3.4],
      [8.8, -3.6],
      [9.6, -1.2],
      [8.2, 0],
      [9.6, 1.2],
      [8.8, 3.6],
      [3.2, 3.4],
    ].map(([x, y]) => rot(x, y));
    d += `M${P[0][0].toFixed(2)},${P[0][1].toFixed(2)} C${P[1][0].toFixed(2)},${P[1][1].toFixed(2)} ${P[2][0].toFixed(2)},${P[2][1].toFixed(2)} ${P[3][0].toFixed(2)},${P[3][1].toFixed(2)} L${P[4][0].toFixed(2)},${P[4][1].toFixed(2)} L${P[5][0].toFixed(2)},${P[5][1].toFixed(2)} C${P[6][0].toFixed(2)},${P[6][1].toFixed(2)} ${P[7][0].toFixed(2)},${P[7][1].toFixed(2)} ${P[0][0].toFixed(2)},${P[0][1].toFixed(2)} Z `;
  }
  return d.trim();
}

export { lerp };

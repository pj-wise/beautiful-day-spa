// Japanese garden landscape: misty ridges, a distant treeline, a still pond and stepping stones,
// all bathed in warm diffused morning light. Left side is kept calm for typography.
import { mulberry32, ridgeNoise, r1, mix, paperGrainFilter, gauss } from './lib.mjs';

function pondPath(p, rand) {
  const n = 28;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (rand() - 0.5) * 0.12 + Math.sin(a * 2 + 0.6) * 0.08;
    pts.push({ x: p.x + Math.cos(a) * p.rx * k, y: p.y + Math.sin(a) * p.ry * k * (Math.sin(a) > 0 ? 1.15 : 0.85) });
  }
  pts.push(pts[0]);
  let d = `M${r1(pts[0].x)},${r1(pts[0].y)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    d += ` Q${r1(prev.x)},${r1(prev.y)} ${r1((prev.x + cur.x) / 2)},${r1((prev.y + cur.y) / 2)}`;
  }
  return d + ' Z';
}

export function renderLandscape({ W, H, seed, sun, horizon, pond, stones = true, calmLeft = 0.42, shrubCount = 16 }) {
  const rand = mulberry32(seed);

  const ridge = (baseY, amp, freq, color, opacity, s, leftDamp = 1) => {
    const n = ridgeNoise(mulberry32(s), 5);
    const pts = [];
    for (let x = -20; x <= W + 20; x += 12) {
      const damp = x < W * calmLeft ? leftDamp + (1 - leftDamp) * (x / (W * calmLeft)) : 1;
      pts.push(`${x},${r1(baseY - Math.abs(n(x * freq)) * amp * damp - n(x * freq * 0.37) * amp * 0.35 * damp)}`);
    }
    return `<path d="M-20,${H} L${pts.join(' L')} L${W + 20},${H} Z" fill="${color}" opacity="${opacity}"/>`;
  };

  // distant soft trees: clusters of blurred ellipses along the horizon, sage and faint blossom pink
  const grove = [];
  for (let i = 0; i < 70; i++) {
    const x = W * (calmLeft * 0.6) + rand() * W * (1 - calmLeft * 0.6);
    const y = horizon + gauss(rand) * 18;
    const rx = 30 + rand() * 70;
    const ry = 22 + rand() * 40;
    const pink = rand() < 0.35;
    grove.push(
      `<ellipse cx="${r1(x)}" cy="${r1(y - ry * 0.6)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${pink ? '#e6c3c6' : mix('#8f9e8b', '#c9cbbd', rand() * 0.6)}" opacity="${(0.35 + rand() * 0.3).toFixed(2)}"/>`,
    );
  }

  const ripples = [];
  for (let i = 0; i < 26; i++) {
    const y = pond.y + rand() * pond.ry * 1.6 - pond.ry * 0.5;
    const x = pond.x + gauss(rand) * pond.rx * 0.8;
    const w = 40 + rand() * 180;
    ripples.push(
      `<path d="M${r1(x - w / 2)},${r1(y)} Q${r1(x)},${r1(y + 2.5)} ${r1(x + w / 2)},${r1(y)}" stroke="#fffaf0" stroke-opacity="${(0.25 + rand() * 0.35).toFixed(2)}" stroke-width="1.4" fill="none"/>`,
    );
  }

  const stoneSvg = [];
  if (stones) {
    const path = [
      [0.58, 0.9, 1.0],
      [0.64, 0.86, 0.85],
      [0.69, 0.825, 0.72],
      [0.735, 0.8, 0.6],
      [0.775, 0.782, 0.5],
    ];
    for (const [fx, fy, s] of path) {
      const x = W * fx;
      const y = H * fy;
      const rx = 60 * s + rand() * 10;
      const ry = 16 * s + rand() * 4;
      stoneSvg.push(`
        <ellipse cx="${r1(x)}" cy="${r1(y + ry * 0.45)}" rx="${r1(rx * 1.05)}" ry="${r1(ry * 0.8)}" fill="#5e6658" opacity="0.25"/>
        <ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="url(#stone)"/>`);
    }
  }

  // moss hummocks and low azalea-like shrubs (soft, out of focus)
  const shrubs = [];
  for (let i = 0; i < shrubCount; i++) {
    const x = W * (0.5 + rand() * 0.52);
    const y = H * (0.73 + rand() * 0.1);
    shrubs.push(
      `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(60 + rand() * 120)}" ry="${r1(18 + rand() * 30)}" fill="${mix('#6f8470', '#9aa88f', rand())}" opacity="${(0.35 + rand() * 0.3).toFixed(2)}"/>`,
    );
  }

  return `
  <defs>
    ${paperGrainFilter('grain', 0.09)}
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#efe6d8"/>
      <stop offset="0.45" stop-color="#f6f0e6"/>
      <stop offset="1" stop-color="#f8f5ee"/>
    </linearGradient>
    <radialGradient id="sun" cx="${sun.x / W}" cy="${sun.y / H}" r="0.6" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#fff3dc" stop-opacity="0.95"/>
      <stop offset="0.35" stop-color="#fbe6d2" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#f8f5ee" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8f5ee" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#f8f5ee" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#f8f5ee" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfe0d2"/>
      <stop offset="1" stop-color="#b9c0ad"/>
    </linearGradient>
    <radialGradient id="water" cx="0.5" cy="0.4" r="0.6">
      <stop offset="0" stop-color="#f6f1e6"/>
      <stop offset="0.7" stop-color="#d9dcd0"/>
      <stop offset="1" stop-color="#c3c9bb"/>
    </radialGradient>
    <radialGradient id="stone" cx="0.62" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#e2ddd2"/>
      <stop offset="0.6" stop-color="#b7b2a6"/>
      <stop offset="1" stop-color="#8c897f"/>
    </radialGradient>
    <linearGradient id="calm" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f8f5ee" stop-opacity="0.9"/>
      <stop offset="${calmLeft}" stop-color="#f8f5ee" stop-opacity="0.35"/>
      <stop offset="${Math.min(1, calmLeft + 0.25)}" stop-color="#f8f5ee" stop-opacity="0"/>
    </linearGradient>
    <filter id="haze"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="haze2"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <rect width="${W}" height="${H}" fill="url(#sun)"/>
  <g filter="url(#haze)">
    ${ridge(horizon - 150, 190, 0.0024, '#cbc6bb', 0.55, seed + 1, 0.2)}
    ${ridge(horizon - 70, 130, 0.0038, '#aeb3a4', 0.55, seed + 2, 0.25)}
    ${ridge(horizon - 10, 60, 0.006, '#9ba790', 0.45, seed + 3, 0.3)}
  </g>
  <rect y="${horizon - 260}" width="${W}" height="300" fill="url(#mist)"/>
  <g filter="url(#haze2)">${grove.join('')}</g>
  <path d="M-20,${horizon} C${W * 0.3},${horizon - 10} ${W * 0.7},${horizon + 12} ${W + 20},${horizon - 4} L${W + 20},${H} L-20,${H} Z" fill="url(#ground)"/>
  <rect y="${horizon - 40}" width="${W}" height="90" fill="#eeeadf" opacity="0.8" filter="url(#haze2)"/>
  <g filter="url(#haze)">${shrubs.join('')}</g>
  ${pond.shadow ? `<ellipse cx="${pond.shadow.x}" cy="${pond.shadow.y}" rx="${pond.shadow.rx}" ry="${pond.shadow.ry}" fill="#4f5d4c" opacity="0.22" filter="url(#haze2)"/>` : ''}
  <path d="${pondPath(pond, rand)}" fill="url(#water)"/>
  ${pond.reflection ? `<g filter="url(#haze2)" opacity="0.5"><ellipse cx="${pond.reflection.x}" cy="${pond.y + pond.ry * 0.1}" rx="${pond.reflection.rx}" ry="${pond.ry * 0.55}" fill="#e9bcc5"/><rect x="${pond.reflection.trunkX - 18}" y="${pond.y - pond.ry * 0.3}" width="36" height="${pond.ry * 1.1}" fill="#6b5a50" opacity="0.5"/></g>` : ''}
  <ellipse cx="${pond.x}" cy="${pond.y - pond.ry * 0.15}" rx="${pond.rx * 0.9}" ry="${pond.ry * 0.5}" fill="#fff8ea" opacity="0.35" filter="url(#haze)"/>
  <g>${ripples.join('')}</g>
  ${stoneSvg.join('')}
  <rect width="${W}" height="${H}" fill="url(#calm)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
  <rect width="${W}" height="${H}" filter="url(#grain-fiber)"/>`;
}

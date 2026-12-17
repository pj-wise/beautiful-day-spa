#!/usr/bin/env node
// Generates the original Sakura Sanctuary artwork into public/art and public/icons.
//   node scripts/generate-art.mjs            → write production assets
//   node scripts/generate-art.mjs --preview  → also write flattened PNG previews to ./.art-preview
//
// All artwork is procedurally generated from fixed seeds, so it is original, licence-free
// and reproducible. Re-run after changing any parameter.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { growTree, renderTree, flowerPath } from './art/tree.mjs';
import { renderLandscape } from './art/landscape.mjs';
import { paperGrainFilter, mulberry32, r1, gauss, mix } from './art/lib.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(ROOT, 'public', 'art');
const ICONS = path.join(ROOT, 'public', 'icons');
const PREVIEW = process.argv.includes('--preview') ? path.join(ROOT, '.art-preview') : null;
const FAST = process.argv.includes('--fast');
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7);

const svgDoc = (W, H, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`;

async function writeImage(name, svg, { widths, alpha = false, quality = 72 }) {
  const buf = Buffer.from(svg);
  const base = sharp(buf, { limitInputPixels: false, density: 72 });
  const meta = await base.metadata();
  const results = [];
  for (const w of FAST ? widths.slice(0, 1) : widths) {
    const img = sharp(buf, { limitInputPixels: false }).resize({ width: w });
    const webp = path.join(OUT, `${name}-${w}.webp`);
    const avif = path.join(OUT, `${name}-${w}.avif`);
    await img
      .clone()
      .webp({ quality, alphaQuality: alpha ? 80 : 100, effort: 5 })
      .toFile(webp);
    if (!FAST)
      await img
        .clone()
        .avif({ quality: quality - 22, effort: 2 })
        .toFile(avif);
    results.push(w);
  }
  if (PREVIEW)
    await sharp(buf)
      .resize({ width: 1200 })
      .png()
      .toFile(path.join(PREVIEW, `${name}.png`));
  console.log(`  ✓ ${name} (${meta.width}×${meta.height}) → ${results.join(', ')}`);
  return { width: meta.width, height: meta.height };
}

async function previewComposite(name, W, H, layers) {
  if (!PREVIEW) return;
  const body = layers.join('');
  await sharp(Buffer.from(svgDoc(W, H, body)), { limitInputPixels: false })
    .resize({ width: 1400 })
    .png()
    .toFile(path.join(PREVIEW, `${name}.png`));
  console.log(`  ◎ preview ${name}`);
}

// ---------------------------------------------------------------------------------------------
// HERO — desktop (2400 × 1400): landscape + tree (back/branches/mid) + front blossoms
// ---------------------------------------------------------------------------------------------
const DESKTOP = {
  W: 2400,
  H: 1400,
  tree: {
    seed: 20080,
    base: { x: 2030, y: 1450 },
    trunkAngle: -1.83,
    trunkLength: 560,
    trunkWidth: 150,
    scaffolds: [
      { t: 0.55, angle: -2.82, len: 700, width: 66, z: 0.62 },
      { t: 0.72, angle: -2.25, len: 560, width: 58, z: 0.42 },
      { t: 0.94, angle: -1.68, len: 500, width: 52, z: 0.5 },
      { t: 0.86, angle: -0.7, len: 400, width: 44, z: 0.68 },
      { t: 0.4, angle: -0.2, len: 300, width: 32, z: 0.85 },
    ],
    bounds: { minX: 1080, minY: 30, maxX: 2480, soft: 260 },
    density: 0.38,
    sparsity: 1.05,
    maxDepth: 5,
    light: { x: 0.62, y: -0.78 },
    blossomScale: 1.0,
    flowerSize: 11,
    skyTint: '#f4ede2',
  },
};

const MOBILE = {
  W: 1080,
  H: 1600,
  tree: {
    seed: 3141,
    base: { x: 1060, y: 1680 },
    trunkAngle: -1.74,
    trunkLength: 1240,
    trunkWidth: 118,
    scaffolds: [
      { t: 0.74, angle: -2.78, len: 820, width: 50, z: 0.6 },
      { t: 0.86, angle: -2.3, len: 600, width: 44, z: 0.45 },
      { t: 0.97, angle: -1.8, len: 420, width: 38, z: 0.55 },
      { t: 0.93, angle: -0.55, len: 240, width: 26, z: 0.7 },
    ],
    bounds: { minX: -200, minY: -40, maxX: 1200, maxY: 700, soft: 200 },
    density: 0.5,
    sparsity: 1.0,
    maxDepth: 5,
    light: { x: 0.55, y: -0.83 },
    blossomScale: 1.05,
    flowerSize: 9,
    skyTint: '#f4ede2',
  },
};

async function heroDesktop() {
  const { W, H } = DESKTOP;
  const land = renderLandscape({
    W,
    H,
    seed: 77,
    sun: { x: 1750, y: 260 },
    horizon: 930,
    pond: {
      x: 1250,
      y: 1185,
      rx: 640,
      ry: 78,
      reflection: { x: 1600, rx: 420, trunkX: 2010 },
      shadow: { x: 1900, y: 1330, rx: 520, ry: 70 },
    },
  });
  await writeImage('hero-garden', svgDoc(W, H, land), { widths: [1280, 1920, 2400], quality: 70 });

  const tree = growTree(DESKTOP.tree);
  const t = renderTree(tree, { ...DESKTOP.tree, massBlur: 8, backBlur: 1.6 });
  console.log('    tree stats', t.stats);
  const treeSvg = `<defs>${t.defs}</defs>${t.back}${t.branches}${t.mid}`;
  await writeImage('hero-tree', svgDoc(W, H, treeSvg), { widths: [1280, 1920, 2400], alpha: true, quality: 66 });
  const front = `<defs>${t.defs}</defs>${t.front}`;
  await writeImage('hero-tree-front', svgDoc(W, H, front), { widths: [1280, 1920, 2400], alpha: true, quality: 64 });

  await previewComposite('hero-desktop-composite', W, H, [
    land,
    `<defs>${t.defs}</defs>`,
    t.back,
    t.branches,
    t.mid,
    t.front,
  ]);
}

async function heroMobile() {
  const { W, H } = MOBILE;
  const land = renderLandscape({
    W,
    H,
    seed: 91,
    sun: { x: 820, y: 200 },
    horizon: 1180,
    pond: { x: 420, y: 1420, rx: 420, ry: 60 },
    stones: false,
    calmLeft: 0.0,
    shrubCount: 4,
  });
  const tree = growTree(MOBILE.tree);
  const t = renderTree(tree, { ...MOBILE.tree, massBlur: 6, backBlur: 1.2 });
  console.log('    mobile tree stats', t.stats);
  // Mobile ships as one flattened image: fewer requests, lighter decode.
  const body = `${land}<defs>${t.defs}</defs>${t.back}${t.branches}${t.mid}${t.front}`;
  await writeImage('hero-mobile', svgDoc(W, H, body), { widths: [640, 828, 1080], quality: 68 });
}

// ---------------------------------------------------------------------------------------------
// A transparent flowering branch used for section accents and the closing CTA.
// ---------------------------------------------------------------------------------------------
async function branchSprig() {
  const W = 1600;
  const H = 700;
  const cfg = {
    seed: 512,
    base: { x: 1660, y: 590 },
    trunkAngle: -3.03,
    trunkLength: 1380,
    trunkWidth: 30,
    scaffolds: [
      { t: 0.22, angle: -2.55, len: 420, width: 15, z: 0.6 },
      { t: 0.45, angle: -2.9, len: 380, width: 13, z: 0.5 },
      { t: 0.62, angle: -2.4, len: 330, width: 12, z: 0.7 },
      { t: 0.85, angle: -2.75, len: 260, width: 10, z: 0.6 },
    ],
    density: 0.55,
    sparsity: 0.95,
    maxDepth: 3,
    light: { x: 0.5, y: -0.86 },
    blossomScale: 0.95,
    flowerSize: 10,
    skyTint: '#f6efe6',
  };
  const tree = growTree({ ...cfg });
  // allow drooping: our growth clamps to upward angles, so we mirror vertically instead.
  const t = renderTree(tree, { ...cfg, massBlur: 5, backBlur: 1 });
  const svg = svgDoc(W, H, `<defs>${t.defs}</defs><g>${t.back}${t.branches}${t.mid}${t.front}</g>`);
  await writeImage('branch-sprig', svg, { widths: [800, 1600], alpha: true, quality: 66 });
}

// ---------------------------------------------------------------------------------------------
// Editorial vignettes (no people — these stand in until real photography is supplied).
// ---------------------------------------------------------------------------------------------
async function vignetteStones() {
  const W = 1400;
  const H = 1000;
  const rand = mulberry32(44);
  const stones = [
    [560, 640, 250, 92],
    [640, 520, 190, 74],
    [600, 420, 150, 60],
    [625, 335, 104, 44],
  ];
  const ripples = [];
  for (let i = 0; i < 9; i++) {
    const rx = 300 + i * 70;
    ripples.push(
      `<ellipse cx="600" cy="760" rx="${rx}" ry="${r1(rx * 0.16)}" fill="none" stroke="#ffffff" stroke-opacity="${(0.42 - i * 0.04).toFixed(2)}" stroke-width="2"/>`,
    );
  }
  const petals = [];
  for (let i = 0; i < 14; i++) {
    const x = 200 + rand() * 1000;
    const y = 760 + gauss(rand) * 120;
    petals.push(
      `<use href="#pt" transform="translate(${r1(x)} ${r1(y)}) rotate(${Math.round(rand() * 360)}) scale(${(1.4 + rand()).toFixed(2)} ${(0.9 + rand() * 0.4).toFixed(2)})" fill="${mix('#e8b9c2', '#fbeaec', rand())}"/>`,
    );
  }
  const body = `<defs>${paperGrainFilter('g', 0.1)}
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e4d8"/><stop offset="0.55" stop-color="#d7d8cb"/><stop offset="1" stop-color="#a9b3a2"/></linearGradient>
    <radialGradient id="st" cx="0.62" cy="0.28" r="0.85"><stop offset="0" stop-color="#d9d5cb"/><stop offset="0.55" stop-color="#8f8b82"/><stop offset="1" stop-color="#4e4b45"/></radialGradient>
    <radialGradient id="glow" cx="0.75" cy="0.1" r="0.7"><stop offset="0" stop-color="#fff2dd" stop-opacity="0.9"/><stop offset="1" stop-color="#fff2dd" stop-opacity="0"/></radialGradient>
    <filter id="b"><feGaussianBlur stdDeviation="3"/></filter>
    <path id="pt" d="M0,0 C4,-6 12,-6 14,-1 L12,0 L14,1 C12,6 4,6 0,0Z"/>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
  <g>${ripples.join('')}</g>
  ${stones
    .map(
      ([x, y, rx, ry]) =>
        `<ellipse cx="${x + 12}" cy="${y + ry * 0.55}" rx="${rx}" ry="${ry * 0.6}" fill="#3e4a3e" opacity="0.18" filter="url(#b)"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#st)"/>`,
    )
    .join('')}
  <g>${petals.join('')}</g>
  <rect width="${W}" height="${H}" filter="url(#g)"/><rect width="${W}" height="${H}" filter="url(#g-fiber)"/>`;
  await writeImage('vignette-stones', svgDoc(W, H, body), { widths: [700, 1400], quality: 72 });
}

async function vignetteBlossom() {
  // Macro view: a few large blossoms on a twig against a soft, out-of-focus garden.
  const W = 1400;
  const H = 1000;
  const rand = mulberry32(808);
  const bokeh = [];
  for (let i = 0; i < 40; i++) {
    bokeh.push(
      `<circle cx="${r1(rand() * W)}" cy="${r1(rand() * H)}" r="${r1(30 + rand() * 90)}" fill="${rand() < 0.5 ? '#f0d4d9' : '#cfd8c6'}" opacity="${(0.25 + rand() * 0.35).toFixed(2)}"/>`,
    );
  }
  const flowers = [
    [720, 430, 9.5],
    [910, 560, 8],
    [560, 600, 7.2],
    [1080, 380, 6.4],
    [380, 470, 5.8],
  ];
  const fl = flowers
    .map(([x, y, s], i) => {
      const rot = Math.round(rand() * 70);
      return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
        <use href="#f" fill="url(#pg)"/>
        <use href="#f" fill="none" stroke="#c98a98" stroke-opacity="0.35" stroke-width="0.12"/>
        ${Array.from({ length: 18 }, (_, k) => {
          const a = (k / 18) * Math.PI * 2;
          const len = 2.4 + (k % 3) * 0.5;
          return `<line x1="0" y1="0" x2="${(Math.cos(a) * len).toFixed(2)}" y2="${(Math.sin(a) * len).toFixed(2)}" stroke="#b1677a" stroke-width="0.07"/><circle cx="${(Math.cos(a) * len).toFixed(2)}" cy="${(Math.sin(a) * len).toFixed(2)}" r="0.18" fill="#d9a441"/>`;
        }).join('')}
        <circle r="0.8" fill="#a9566b"/></g>${i === 0 ? '' : ''}`;
    })
    .join('');
  const body = `<defs>${paperGrainFilter('g', 0.08)}
    <radialGradient id="pg" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stop-color="#e7a9b6"/><stop offset="0.45" stop-color="#f7dfe3"/><stop offset="1" stop-color="#fff8f6"/></radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3ece0"/><stop offset="1" stop-color="#dfe2d4"/></linearGradient>
    <filter id="bk"><feGaussianBlur stdDeviation="26"/></filter>
    <path id="f" d="${flowerPath()}"/>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g filter="url(#bk)">${bokeh.join('')}</g>
  <path d="M-20,760 C260,690 420,640 620,540 S980,470 1180,330 S1360,250 1440,200" stroke="#4a3a30" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M620,540 C640,600 600,640 560,600" stroke="#4a3a30" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M820,500 C860,520 890,540 910,560" stroke="#4a3a30" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${fl}
  <rect width="${W}" height="${H}" filter="url(#g)"/>`;
  await writeImage('vignette-blossom', svgDoc(W, H, body), { widths: [700, 1400], quality: 74 });
}

async function vignetteInk() {
  // Sumi-e: an ink plum/cherry branch on washi with a single rose seal-like accent.
  const W = 1000;
  const H = 1300;
  const rand = mulberry32(2008);
  const strokes = [];
  const pts = [
    [80, 1320],
    [210, 1050],
    [330, 880],
    [520, 700],
    [700, 560],
    [880, 430],
    [1020, 370],
  ];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const w = 34 - i * 5;
    strokes.push(
      `<path d="M${x1},${y1} Q${(x1 + x2) / 2 + gauss(rand) * 40},${(y1 + y2) / 2 + gauss(rand) * 40} ${x2},${y2}" stroke="#252d29" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${(0.82 - i * 0.05).toFixed(2)}" filter="url(#ink)"/>`,
    );
  }
  const twigs = [
    [330, 880, 260, 700],
    [520, 700, 600, 520],
    [700, 560, 640, 420],
    [700, 560, 860, 620],
  ].map(
    ([a, b, c, d]) =>
      `<path d="M${a},${b} Q${(a + c) / 2 + 20},${(b + d) / 2} ${c},${d}" stroke="#252d29" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.7" filter="url(#ink)"/>`,
  );
  const blooms = [
    [260, 690],
    [600, 515],
    [640, 410],
    [860, 625],
    [430, 800],
    [790, 500],
    [960, 400],
  ]
    .map(
      ([x, y]) =>
        `<use href="#f" transform="translate(${x} ${y}) rotate(${Math.round(rand() * 70)}) scale(${(2.4 + rand() * 1.4).toFixed(2)})" fill="#dca5af" opacity="0.92"/><circle cx="${x}" cy="${y}" r="4" fill="#8e4b5d"/>`,
    )
    .join('');
  const body = `<defs>${paperGrainFilter('g', 0.12)}
    <filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="5" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="10"/><feGaussianBlur stdDeviation="0.6"/></filter>
    <path id="f" d="${flowerPath()}"/>
  </defs>
  <rect width="${W}" height="${H}" fill="#f6f1e7"/>
  ${strokes.join('')}${twigs.join('')}${blooms}
  <rect x="820" y="1100" width="64" height="64" fill="#8e4b5d" opacity="0.85"/>
  <rect width="${W}" height="${H}" filter="url(#g)"/><rect width="${W}" height="${H}" filter="url(#g-fiber)"/>`;
  await writeImage('vignette-ink', svgDoc(W, H, body), { widths: [600, 1000], quality: 74 });
}

async function washiTexture() {
  const S = 256;
  const body = `<defs>
    <filter id="w" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="9" stitchTiles="stitch" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35 0 0 0 0 0.28 0 0 0 0 0.2 0 0 0 0.07 0"/>
    </filter>
    <filter id="f" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.01 0.2" numOctaves="2" seed="4" stitchTiles="stitch" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.4 0 0 0 0 0.33 0 0 0 0 0.25 0 0 0 0.05 0"/>
    </filter></defs>
    <rect width="${S}" height="${S}" filter="url(#w)"/><rect width="${S}" height="${S}" filter="url(#f)"/>`;
  await sharp(Buffer.from(svgDoc(S, S, body)))
    .webp({ quality: 40, alphaQuality: 35 })
    .toFile(path.join(OUT, 'washi.webp'));
  console.log('  ✓ washi texture');
}

// ---------------------------------------------------------------------------------------------
// Brand mark, favicon & PWA icons
// ---------------------------------------------------------------------------------------------
export function blossomMarkSvg({
  size = 512,
  bg = '#8E4B5D',
  petal = '#F8F5EE',
  center = '#DCA5AF',
  pad = 0.18,
  rounded = true,
} = {}) {
  const inner = size * (1 - pad * 2);
  const s = inner / 20;
  return svgDoc(
    size,
    size,
    `${bg ? `<rect width="${size}" height="${size}" ${rounded ? `rx="${size * 0.22}"` : ''} fill="${bg}"/>` : ''}
    <g transform="translate(${size / 2} ${size / 2}) scale(${s})">
      <path d="${flowerPath()}" fill="${petal}"/>
      ${Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2 + 0.3;
        return `<line x1="0" y1="0" x2="${(Math.cos(a) * 3.4).toFixed(2)}" y2="${(Math.sin(a) * 3.4).toFixed(2)}" stroke="${center}" stroke-width="0.32" stroke-linecap="round"/><circle cx="${(Math.cos(a) * 3.4).toFixed(2)}" cy="${(Math.sin(a) * 3.4).toFixed(2)}" r="0.45" fill="${center}"/>`;
      }).join('')}
      <circle r="1.15" fill="${center}"/>
    </g>`,
  );
}

async function icons() {
  await fs.mkdir(ICONS, { recursive: true });
  const std = blossomMarkSvg({ size: 512, pad: 0.16 });
  const mask = blossomMarkSvg({ size: 512, pad: 0.27, rounded: false });
  for (const s of [192, 512]) {
    await sharp(Buffer.from(std))
      .resize(s)
      .png()
      .toFile(path.join(ICONS, `icon-${s}.png`));
    await sharp(Buffer.from(mask))
      .resize(s)
      .png()
      .toFile(path.join(ICONS, `icon-maskable-${s}.png`));
  }
  await sharp(Buffer.from(blossomMarkSvg({ size: 180, pad: 0.17, rounded: false })))
    .png()
    .toFile(path.join(ICONS, 'apple-touch-icon.png'));
  // favicon.svg is hand-tuned for 16–32px legibility
  const fav = blossomMarkSvg({ size: 64, pad: 0.08 });
  await fs.writeFile(path.join(ROOT, 'src', 'app', 'icon.svg'), fav);
  await sharp(Buffer.from(fav)).resize(48).png().toFile(path.join(ICONS, 'favicon-48.png'));
  console.log('  ✓ icons');
}

async function ogImage() {
  const W = 1200;
  const H = 630;
  const land = renderLandscape({
    W: 2400,
    H: 1260,
    seed: 77,
    sun: { x: 1750, y: 260 },
    horizon: 840,
    pond: { x: 1180, y: 1060, rx: 560, ry: 60 },
  });
  const tree = growTree({ ...DESKTOP.tree, base: { x: 2030, y: 1310 } });
  const t = renderTree(tree, { ...DESKTOP.tree, massBlur: 8 });
  const art = svgDoc(2400, 1260, `${land}<defs>${t.defs}</defs>${t.back}${t.branches}${t.mid}${t.front}`);
  const artPng = await sharp(Buffer.from(art), { limitInputPixels: false }).resize(W, H).png().toBuffer();
  const overlay = svgDoc(
    W,
    H,
    `<defs><linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="#f8f5ee" stop-opacity="0.96"/><stop offset="0.5" stop-color="#f8f5ee" stop-opacity="0.75"/><stop offset="0.75" stop-color="#f8f5ee" stop-opacity="0"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#l)"/>
    <g transform="translate(86 150) scale(0.13)"><path d="${flowerPath()}" transform="scale(20)" fill="#8E4B5D"/></g>
    <text x="150" y="166" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="6" fill="#59463C">PASADENA · SINCE 2008</text>
    <text x="80" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="78" fill="#252D29">A Beautiful</text>
    <text x="80" y="380" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-style="italic" fill="#8E4B5D">Day Spa</text>
    <text x="82" y="460" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#3b423e">Massage &amp; acupuncture · 965 E Colorado Blvd</text>
    <text x="82" y="505" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#3b423e">(626) 578-9999</text>`,
  );
  await sharp(artPng)
    .composite([{ input: Buffer.from(overlay) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ROOT, 'public', 'og', 'og-default.jpg'));
  console.log('  ✓ og image');
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  await fs.mkdir(path.join(ROOT, 'public', 'og'), { recursive: true });
  if (PREVIEW) await fs.mkdir(PREVIEW, { recursive: true });
  const jobs = {
    heroDesktop,
    heroMobile,
    branchSprig,
    vignetteStones,
    vignetteBlossom,
    vignetteInk,
    washiTexture,
    icons,
    ogImage,
  };
  for (const [name, fn] of Object.entries(jobs)) {
    if (ONLY && !ONLY.split(',').includes(name)) continue;
    console.log(`→ ${name}`);
    await fn();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

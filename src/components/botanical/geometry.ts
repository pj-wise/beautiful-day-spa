/** Five notched cherry-blossom petals around the origin; unit radius ≈ 10. Shared with the art generator. */
export function flowerPath(): string {
  const base: Array<[number, number]> = [
    [0.6, 0],
    [3.2, -3.4],
    [8.8, -3.6],
    [9.6, -1.2],
    [8.2, 0],
    [9.6, 1.2],
    [8.8, 3.6],
    [3.2, 3.4],
  ];
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const P = base.map(([x, y]) =>
      [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)].map((n) => n.toFixed(2)),
    );
    const [p0, p1, p2, p3, p4, p5, p6, p7] = P as [
      string[],
      string[],
      string[],
      string[],
      string[],
      string[],
      string[],
      string[],
    ];
    d += `M${p0[0]},${p0[1]} C${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]} L${p4[0]},${p4[1]} L${p5[0]},${p5[1]} C${p6[0]},${p6[1]} ${p7[0]},${p7[1]} ${p0[0]},${p0[1]} Z `;
  }
  return d.trim();
}

export const FLOWER_PATH = flowerPath();

/** A single falling-petal silhouette (notched teardrop), 0..14 along x. */
export const PETAL_PATH = 'M0,0 C3,-5.5 10,-6 13.2,-1.6 L11.6,0 L13.2,1.6 C10,6 3,5.5 0,0 Z';

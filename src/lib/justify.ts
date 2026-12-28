/** High enough that a row with a gap at its end only appears when an album cannot do without one. */
const SHORT_ROW = 10;

/**
 * Justified photo rows, worked out at build time: every photo keeps its shape, every row fills the width, and nothing
 * moves while loading. Returns, for each photo, its share of the row width and the number of photos in the row.
 *
 * `sum` is the total of width/height that a row aims for (higher means lower rows); `min` stops a row of one or two
 * photos from growing taller than width/min, so such a row may end before the right edge.
 */
export function justify(photos: { w: number; h: number }[], sum: number, min: number): { share: number; count: number }[] {
  const ratio = photos.map((p) => p.w / p.h);
  const total = (from: number, to: number) => ratio.slice(from, to).reduce((a, b) => a + b, 0);
  // best[i] is the cheapest way to break the photos from i on into rows.
  const best = Array.from({ length: photos.length + 1 }, () => ({ cost: Infinity, end: 0 }));
  best[photos.length]!.cost = 0;
  for (let i = photos.length - 1; i >= 0; i--) {
    for (let end = i + 1; end <= photos.length; end++) {
      const row = total(i, end);
      const cost = Math.log(row / sum) ** 2 + (row < min ? SHORT_ROW : 0) + best[end]!.cost;
      if (cost < best[i]!.cost - 1e-6) best[i] = { cost, end };
    }
  }
  const out: { share: number; count: number }[] = [];
  for (let i = 0; i < photos.length; i = best[i]!.end) {
    const { end } = best[i]!;
    const width = Math.max(total(i, end), min);
    for (let k = i; k < end; k++) out.push({ share: ratio[k]! / width, count: end - i });
  }
  return out;
}

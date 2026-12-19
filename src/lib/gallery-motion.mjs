// Select the adjacent visible photo. Automatic playback reverses at either end;
// manual navigation stops at the edge instead of wrapping.
export function galleryStep(offsets, position, maxScroll, direction, auto = false) {
  const max = Math.max(0, maxScroll);
  const left = Math.max(0, Math.min(position, max));
  const tolerance = 4;
  const stops = [...new Set([0, ...offsets.map(x => Math.max(0, Math.min(max, x))), max])].sort((a, b) => a - b);
  let nextDirection = direction < 0 ? -1 : 1;
  if (max <= tolerance) return { left: 0, direction: nextDirection };
  if (auto) {
    if (left >= max - tolerance) nextDirection = -1;
    else if (left <= tolerance) nextDirection = 1;
  }
  const target = nextDirection === 1
    ? stops.find(stop => stop > left + tolerance) ?? max
    : stops.findLast(stop => stop < left - tolerance) ?? 0;
  return { left: target, direction: nextDirection };
}

export const PARTICLE_RADIUS = 1.5;
export const CONNECT_DISTANCE = 120;

export function clampScroll(scroll: number, maxScroll: number) {
  return Math.max(0, Math.min(scroll, maxScroll));
}

// Wrap in either direction, even after a large anchor-link scroll.
export function wrap(value: number, size: number) {
  const span = size + PARTICLE_RADIUS * 2;
  return ((value + PARTICLE_RADIUS) % span + span) % span - PARTICLE_RADIUS;
}

export function particleCount(width: number, height: number) {
  // Same density in CSS pixels on every device. Bound the pairwise line work.
  return Math.min(160, Math.max(1, Math.round(width * height / 20000)));
}

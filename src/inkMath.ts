export function inkSize(width: number, height: number, progress: number) {
  const t = Math.max(0, Math.min(progress / 0.3, 1));
  const growth = t * t * (3 - 2 * t);
  const start = Math.max(25, width * 0.025);
  const end = Math.hypot(width, height) / 2 + 32;
  return { radius: start + (end - start) * growth, growth };
}

// A closed Catmull–Rom curve converted to cubic Bézier segments.
export function inkPath(x: number, y: number, radius: number, time: number, wobble: number, stretch: number, direction: number) {
  const points = Array.from({ length: 16 }, (_, i) => {
    const angle = i / 16 * Math.PI * 2;
    const r = radius * (1 + wobble * (Math.sin(angle * 3 + time) + 0.4 * Math.cos(angle * 5 - time * 0.7)) + stretch * Math.cos(2 * (angle - direction)));
    return { x: x + Math.cos(angle) * r, y: y + Math.sin(angle) * r };
  });
  const number = (value: number) => value.toFixed(2);
  let d = `M ${number(points[0].x)} ${number(points[0].y)}`;
  for (let i = 0; i < points.length; i++) {
    const a = points[(i + 15) % 16];
    const b = points[i];
    const c = points[(i + 1) % 16];
    const e = points[(i + 2) % 16];
    d += ` C ${number(b.x + (c.x - a.x) / 6)} ${number(b.y + (c.y - a.y) / 6)} ${number(c.x - (e.x - b.x) / 6)} ${number(c.y - (e.y - b.y) / 6)} ${number(c.x)} ${number(c.y)}`;
  }
  return `${d} Z`;
}

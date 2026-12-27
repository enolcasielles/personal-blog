// Una sola línea que empieza enredada y termina recta: el proceso antes y
// después. Se calcula una vez; no hay aleatoriedad, así que siempre es igual.
const WIDTH = 1120;
const HEIGHT = 200;

function buildPath() {
  const end = WIDTH - 8;
  const steps = 900;
  const points: [number, number][] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // El enredo pierde fuerza hasta desaparecer a dos tercios del recorrido.
    const mess = Math.max(0, 1 - t / 0.68) ** 1.1;
    const a = t * 120;
    // Al principio avanza despacio, para que las vueltas se amontonen.
    const progress = 130 + (end - 130) * (0.35 * t + 0.65 * t * t);
    const x = progress + mess * (88 * Math.cos(a) + 36 * Math.sin(a * 0.37 + 1));
    const y = HEIGHT / 2 + mess * (62 * Math.sin(a * 1.13) + 30 * Math.cos(a * 0.53));
    points.push([x, y]);
  }

  // Curvas cuadráticas entre puntos medios, para que no se vean segmentos.
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += `Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
  }
  return `${d}L${end} ${HEIGHT / 2}`;
}

const path = buildPath();

export default function UntangleLine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} fill="none" aria-hidden="true" className={`w-full ${className}`}>
      <path
        d={path}
        pathLength={1}
        className="untangle-path stroke-accent [stroke-width:4] sm:[stroke-width:2.25]"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={WIDTH - 8} cy={HEIGHT / 2} r={8} className="untangle-end fill-accent" />
    </svg>
  );
}

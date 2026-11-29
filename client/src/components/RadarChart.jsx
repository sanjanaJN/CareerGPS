// Pure SVG Radar Chart comparing student's current skill levels against target role levels (scale 1..5)

function polarPoint(cx, cy, radius, angleRad) {
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad),
  };
}

function truncateLabel(str, max = 18) {
  if (!str) return '';
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

export default function RadarChart({ skills = [] }) {
  if (!skills.length) return null;

  const cx = 240;
  const cy = 180;
  const maxR = 108;
  const levels = [1, 2, 3, 4, 5];
  const n = skills.length;

  const angleFor = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

  const buildPolygon = (key) =>
    skills
      .map((s, i) => {
        const val = Math.max(0.4, Math.min(5, Number(s[key]) || 0));
        const r = (val / 5) * maxR;
        const p = polarPoint(cx, cy, r, angleFor(i));
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

  const targetPoints = buildPolygon('targetLevel');
  const studentPoints = buildPolygon('currentLevel');

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg
        viewBox="0 0 480 360"
        style={{ width: '100%', maxWidth: '480px', height: 'auto', display: 'block', margin: '0 auto' }}
        role="img"
        aria-label="Radar chart comparing student skill levels to target role levels"
      >
        {/* Concentric grid rings */}
        {levels.map((lvl) => {
          const r = (lvl / 5) * maxR;
          const ringPts = skills
            .map((_, i) => {
              const p = polarPoint(cx, cy, r, angleFor(i));
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={lvl}
              points={ringPts}
              fill={lvl === 5 ? '#FAF6EE' : 'none'}
              stroke="#B8AE9E"
              strokeWidth="1.3"
            />
          );
        })}

        {/* Axis spokes */}
        {skills.map((s, i) => {
          const end = polarPoint(cx, cy, maxR, angleFor(i));
          return (
            <line
              key={s.name}
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="#B8AE9E"
              strokeWidth="1.3"
            />
          );
        })}

        {/* Target role polygon (forest green dashed) */}
        <polygon
          points={targetPoints}
          fill="rgba(47, 93, 80, 0.16)"
          stroke="#2F5D50"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />

        {/* Student polygon (terracotta solid) */}
        <polygon
          points={studentPoints}
          fill="rgba(194, 81, 47, 0.30)"
          stroke="#C2512F"
          strokeWidth="2.6"
        />

        {/* Student vertices */}
        {skills.map((s, i) => {
          const val = Math.max(0.4, Math.min(5, Number(s.currentLevel) || 0));
          const p = polarPoint(cx, cy, (val / 5) * maxR, angleFor(i));
          return (
            <circle
              key={`dot-${s.name}`}
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#C2512F"
              stroke="#1F1D1A"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Axis labels */}
        {skills.map((s, i) => {
          const angle = angleFor(i);
          const p = polarPoint(cx, cy, maxR + 22, angle);
          const cos = Math.cos(angle);
          const anchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
          return (
            <text
              key={`lbl-${s.name}`}
              x={p.x}
              y={p.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#1F1D1A"
              fontFamily="DM Sans, sans-serif"
            >
              {truncateLabel(s.name, 19)}
            </text>
          );
        })}
      </svg>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', marginTop: '6px', fontSize: '0.84rem', fontWeight: 700 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 14, height: 14, background: 'rgba(194,81,47,0.55)', border: '2px solid #C2512F', display: 'inline-block' }} />
          You ({skills.length} skills)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 14, height: 14, background: 'rgba(47,93,80,0.2)', border: '2px dashed #2F5D50', display: 'inline-block' }} />
          Target Role Benchmark
        </span>
      </div>
    </div>
  );
}

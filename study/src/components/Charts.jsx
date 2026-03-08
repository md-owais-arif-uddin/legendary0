import { useState } from 'react'

// ─── Reusable SVG Chart Components ────────────────────────────────────────────

/* ── BarChart ──────────────────────────────────────────────────────────────── */
export function BarChart({ data = [], height = 160, color = '#6366f1', emptyMsg = 'No data yet' }) {
  const [hovered, setHovered] = useState(null)
  if (!data.length || data.every(d => d.value === 0)) {
    return (
      <div className="flex items-center justify-center h-40 text-sm text-slate-400 dark:text-slate-500">
        {emptyMsg}
      </div>
    )
  }

  const max = Math.max(...data.map(d => d.value), 1)
  const BAR_W = 28
  const GAP = 12
  const LABEL_H = 24
  const total_w = data.length * (BAR_W + GAP) + GAP
  const svgH = height + LABEL_H + 8

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${total_w} ${svgH}`}
        className="w-full"
        style={{ minWidth: data.length * 42 }}
      >
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const barH = Math.max((d.value / max) * height, d.value > 0 ? 4 : 0)
          const x = GAP + i * (BAR_W + GAP)
          const y = height - barH
          const isHov = hovered === i

          return (
            <g
              key={d.label}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Bar background track */}
              <rect
                x={x} y={0} width={BAR_W} height={height}
                rx={4} fill="currentColor"
                className="text-slate-100 dark:text-slate-700/60"
              />
              {/* Value bar */}
              <rect
                x={x} y={y} width={BAR_W} height={barH}
                rx={4}
                fill={isHov ? color : 'url(#barGrad)'}
                opacity={isHov ? 1 : 0.85}
                style={{ transition: 'all 0.2s' }}
              />
              {/* Hover tooltip */}
              {isHov && (
                <g>
                  <rect
                    x={x + BAR_W / 2 - 20} y={y - 24}
                    width={40} height={20} rx={4}
                    fill={color}
                  />
                  <text
                    x={x + BAR_W / 2} y={y - 10}
                    textAnchor="middle"
                    fill="white"
                    fontSize={10}
                    fontWeight="600"
                  >
                    {d.value}{d.unit || ''}
                  </text>
                </g>
              )}
              {/* X-axis label */}
              <text
                x={x + BAR_W / 2}
                y={height + LABEL_H - 6}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                className="text-slate-400 dark:text-slate-500"
              >
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ── LineChart ─────────────────────────────────────────────────────────────── */
export function LineChart({ data = [], height = 140, color = '#6366f1', emptyMsg = 'No data yet' }) {
  const [hovered, setHovered] = useState(null)
  if (!data.length || data.every(d => d.value === 0)) {
    return (
      <div className="flex items-center justify-center h-36 text-sm text-slate-400 dark:text-slate-500">
        {emptyMsg}
      </div>
    )
  }

  const max  = Math.max(...data.map(d => d.value), 1)
  const PAD  = { top: 24, right: 16, bottom: 32, left: 8 }
  const W    = 420
  const H    = height
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom

  const pts = data.map((d, i) => ({
    x: PAD.left + (i / Math.max(data.length - 1, 1)) * innerW,
    y: PAD.top + innerH - (d.value / max) * innerH,
    ...d,
    idx: i,
  }))

  // Smooth bezier path
  const path = pts.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x},${pt.y}`
    const prev = pts[i - 1]
    const cpx = (prev.x + pt.x) / 2
    return `${acc} C ${cpx},${prev.y} ${cpx},${pt.y} ${pt.x},${pt.y}`
  }, '')

  // Area fill path (close at bottom)
  const areaPath = pts.length
    ? `${path} L ${pts[pts.length - 1].x},${H - PAD.bottom} L ${pts[0].x},${H - PAD.bottom} Z`
    : ''

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ minWidth: 280 }}>
        <defs>
          <linearGradient id="lineArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
          const y = PAD.top + innerH * (1 - ratio)
          const val = Math.round(max * ratio)
          return (
            <g key={ratio}>
              <line
                x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
                stroke="currentColor"
                className="text-slate-100 dark:text-slate-700/50"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 4} y={y + 4}
                textAnchor="end" fontSize={9}
                fill="currentColor"
                className="text-slate-400 dark:text-slate-500"
              >{val}</text>
            </g>
          )
        })}

        {/* Area fill */}
        <path d={areaPath} fill="url(#lineArea)" />

        {/* Line */}
        <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points */}
        {pts.map((pt, i) => (
          <g
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={pt.x} cy={pt.y} r={5} fill="white" stroke={color} strokeWidth={2} />
            {hovered === i && (
              <g>
                <rect x={pt.x - 22} y={pt.y - 28} width={44} height={22} rx={4} fill={color} />
                <text x={pt.x} y={pt.y - 13} textAnchor="middle" fill="white" fontSize={10} fontWeight="600">
                  {pt.value}{pt.unit || ''}
                </text>
              </g>
            )}
            <text
              x={pt.x} y={H - PAD.bottom / 2 + 8}
              textAnchor="middle" fontSize={10}
              fill="currentColor"
              className="text-slate-400 dark:text-slate-500"
            >{pt.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ── DonutChart ────────────────────────────────────────────────────────────── */
const DONUT_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#10b981',
  '#06b6d4', '#f59e0b', '#84cc16', '#64748b', '#ef4444',
]

export function DonutChart({ data = [], emptyMsg = 'No data yet' }) {
  const [hovered, setHovered] = useState(null)

  const filtered = data.filter(d => d.value > 0)
  if (!filtered.length) {
    return (
      <div className="flex items-center justify-center h-40 text-sm text-slate-400 dark:text-slate-500">
        {emptyMsg}
      </div>
    )
  }

  const total = filtered.reduce((s, d) => s + d.value, 0)
  const R = 60
  const r = 36
  const cx = 90
  const cy = 90

  let cumAngle = -Math.PI / 2

  const slices = filtered.map((d, i) => {
    const angle = (d.value / total) * 2 * Math.PI
    const startAngle = cumAngle
    cumAngle += angle
    const endAngle = cumAngle

    const x1 = cx + R * Math.cos(startAngle)
    const y1 = cy + R * Math.sin(startAngle)
    const x2 = cx + R * Math.cos(endAngle)
    const y2 = cy + R * Math.sin(endAngle)
    const xi1 = cx + r * Math.cos(startAngle)
    const yi1 = cy + r * Math.sin(startAngle)
    const xi2 = cx + r * Math.cos(endAngle)
    const yi2 = cy + r * Math.sin(endAngle)

    const largeArc = angle > Math.PI ? 1 : 0
    const pathD = [
      `M ${x1} ${y1}`,
      `A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${xi2} ${yi2}`,
      `A ${r} ${r} 0 ${largeArc} 0 ${xi1} ${yi1}`,
      'Z',
    ].join(' ')

    return { pathD, color: d.color || DONUT_COLORS[i % DONUT_COLORS.length], label: d.label, value: d.value, pct: Math.round((d.value / total) * 100) }
  })

  const hovSlice = hovered !== null ? slices[hovered] : null

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <div className="relative shrink-0">
        <svg viewBox="0 0 180 180" width={180} height={180}>
          {slices.map((s, i) => (
            <path
              key={i}
              d={s.pathD}
              fill={s.color}
              opacity={hovered === null || hovered === i ? 1 : 0.45}
              style={{ transition: 'opacity 0.2s', cursor: 'pointer' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
          {/* Center text */}
          <text x={cx} y={cy - 6} textAnchor="middle" fontSize={14} fontWeight="700" fill="currentColor" className="text-slate-800 dark:text-slate-100">
            {hovSlice ? hovSlice.pct + '%' : total}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize={9} fill="currentColor" className="text-slate-400 dark:text-slate-500">
            {hovSlice ? hovSlice.label : 'total min'}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-1.5 text-sm min-w-0">
        {slices.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ opacity: hovered === null || hovered === i ? 1 : 0.5, transition: 'opacity 0.2s' }}
          >
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-slate-700 dark:text-slate-300 truncate">{s.label}</span>
            <span className="ml-auto text-slate-500 dark:text-slate-400 text-xs font-mono shrink-0">{s.value}m</span>
          </div>
        ))}
      </div>
    </div>
  )
}

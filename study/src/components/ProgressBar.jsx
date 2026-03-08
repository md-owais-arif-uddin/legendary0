export default function ProgressBar({ label, value, max = 100, color = 'primary' }) {
  const pct = Math.min(100, Math.round((value / max) * 100))

  const trackColor = {
    primary: 'bg-primary-500',
    green:   'bg-emerald-500',
    orange:  'bg-orange-500',
    purple:  'bg-violet-500',
  }[color] ?? 'bg-primary-500'

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${trackColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

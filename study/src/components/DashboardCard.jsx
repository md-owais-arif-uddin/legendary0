export default function DashboardCard({ title, value, subtitle, icon: Icon, color = 'primary', trend }) {
  const colorMap = {
    primary: 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400',
    green:   'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    orange:  'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    purple:  'bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400',
    red:     'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
    blue:    'bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400',
  }

  const trendColor =
    trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-rose-500' : 'text-slate-400'

  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-0.5">{value}</p>
        </div>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        {trend !== undefined && (
          <span className={`text-xs font-semibold ${trendColor}`}>
            {trend > 0 ? `+${trend}%` : trend < 0 ? `${trend}%` : '—'}
          </span>
        )}
        {subtitle && <span className="text-xs text-slate-400">{subtitle}</span>}
      </div>
    </div>
  )
}

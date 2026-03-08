export default function AchievementBadge({ badge, earned = true, size = 'md' }) {
  const sizes = {
    sm: { outer: 'w-10 h-10 text-xl', title: 'text-xs', desc: 'text-[11px]' },
    md: { outer: 'w-14 h-14 text-3xl', title: 'text-sm', desc: 'text-xs' },
    lg: { outer: 'w-16 h-16 text-4xl', title: 'text-base', desc: 'text-xs' },
  }
  const sz = sizes[size] || sizes.md

  return (
    <div
      className={`flex flex-col items-center gap-1.5 text-center ${earned ? '' : 'opacity-35 grayscale'}`}
      title={earned ? badge.desc : `Locked: ${badge.desc}`}
    >
      <div
        className={`${sz.outer} rounded-2xl flex items-center justify-center shadow-sm
          ${earned ? badge.color : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'}`}
      >
        {badge.emoji}
      </div>
      <span className={`${sz.title} font-semibold text-slate-700 dark:text-slate-200 leading-tight max-w-[72px]`}>
        {badge.title}
      </span>
      {size !== 'sm' && (
        <span className={`${sz.desc} text-slate-400 dark:text-slate-500 max-w-[80px] leading-tight`}>
          {badge.desc}
        </span>
      )}
    </div>
  )
}

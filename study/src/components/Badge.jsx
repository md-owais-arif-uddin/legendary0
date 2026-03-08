export default function Badge({ children, color = 'slate' }) {
  const map = {
    slate:   'bg-slate-100  text-slate-600',
    primary: 'bg-primary-100 text-primary-700',
    green:   'bg-emerald-100 text-emerald-700',
    orange:  'bg-orange-100  text-orange-700',
    red:     'bg-rose-100    text-rose-700',
    purple:  'bg-violet-100  text-violet-700',
    blue:    'bg-sky-100     text-sky-700',
  }
  return (
    <span className={`badge ${map[color] ?? map.slate}`}>{children}</span>
  )
}

import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Timer,
  CheckSquare,
  BarChart2,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react'

const navItems = [
  { to: '/',          label: 'Dashboard',     icon: LayoutDashboard },
  { to: '/planner',   label: 'Study Planner', icon: CalendarDays    },
  { to: '/pomodoro',  label: 'Pomodoro Timer',icon: Timer           },
  { to: '/tasks',     label: 'Tasks',          icon: CheckSquare     },
  { to: '/analytics', label: 'Analytics',      icon: BarChart2       },
  { to: '/settings',  label: 'Settings',       icon: Settings        },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64
          bg-white dark:bg-slate-900
          border-r border-slate-100 dark:border-slate-700/60 z-30
          flex flex-col shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:shadow-none
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100 dark:border-slate-700/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center shadow-sm">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-bold text-slate-800 dark:text-white text-base tracking-tight">
              StudyOptimizer
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Menu
          </p>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User profile area */}
        <div className="px-4 py-4 border-t border-slate-100 dark:border-slate-700/60">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">Alex Johnson</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">alex@university.edu</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

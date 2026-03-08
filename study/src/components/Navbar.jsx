import { useLocation } from 'react-router-dom'
import { Menu, Bell, Search, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const routeTitles = {
  '/':          'Dashboard',
  '/planner':   'Study Planner',
  '/pomodoro':  'Pomodoro Timer',
  '/tasks':     'Tasks',
  '/analytics': 'Analytics',
  '/settings':  'Settings',
}

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const title = routeTitles[pathname] ?? 'Student Study Optimizer'
  const { dark, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-100 dark:border-slate-700/60 px-4 md:px-6 py-3.5 flex items-center gap-3 transition-colors duration-300">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h1 className="font-semibold text-slate-800 dark:text-slate-100 text-base md:text-lg truncate flex-1">
        {title}
      </h1>

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2 w-48 md:w-64 transition-colors">
        <Search size={15} className="text-slate-400 dark:text-slate-500 shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-slate-600 dark:text-slate-300 outline-none placeholder-slate-400 dark:placeholder-slate-500 w-full"
        />
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={toggle}
        className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        aria-label="Toggle dark mode"
      >
        {dark ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Notification bell */}
      <button className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
        <Bell size={20} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
      </button>
    </header>
  )
}

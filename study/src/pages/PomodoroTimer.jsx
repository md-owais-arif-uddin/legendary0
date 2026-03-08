import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Settings, Coffee, BookOpen } from 'lucide-react'
import Badge from '../components/Badge'

const MODES = [
  { key: 'focus',      label: 'Focus',       minutes: 25, color: 'primary', icon: BookOpen },
  { key: 'short',      label: 'Short Break', minutes: 5,  color: 'green',   icon: Coffee   },
  { key: 'long',       label: 'Long Break',  minutes: 15, color: 'blue',    icon: Coffee   },
]

const sessionLog = [
  { subject: 'Mathematics', duration: '25 min', type: 'Focus',  time: '9:00 AM'  },
  { subject: 'Physics',     duration: '25 min', type: 'Focus',  time: '9:30 AM'  },
  { subject: 'CS',          duration: '5 min',  type: 'Break',  time: '10:00 AM' },
  { subject: 'CS',          duration: '25 min', type: 'Focus',  time: '10:05 AM' },
]

export default function PomodoroTimer() {
  const [modeKey, setModeKey]       = useState('focus')
  const [seconds, setSeconds]       = useState(25 * 60)
  const [running, setRunning]       = useState(false)
  const [sessions, setSessions]     = useState(4)
  const [subject, setSubject]       = useState('Mathematics')
  const intervalRef = useRef(null)

  const mode = MODES.find(m => m.key === modeKey)

  useEffect(() => {
    setSeconds(mode.minutes * 60)
    setRunning(false)
  }, [modeKey])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            setSessions(prev => prev + 1)
            return 0
          }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const total = mode.minutes * 60
  const pct   = ((total - seconds) / total) * 100
  const circumference = 2 * Math.PI * 88

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  const reset = () => { setRunning(false); setSeconds(mode.minutes * 60) }

  const ringColor = {
    primary: '#6366f1',
    green:   '#10b981',
    blue:    '#0ea5e9',
  }[mode.color]

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="section-title text-xl">Pomodoro Timer</h2>
        <p className="section-subtitle">Stay focused with timed study intervals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timer card */}
        <div className="card p-6 lg:col-span-2 flex flex-col items-center gap-6">
          {/* Mode tabs */}
          <div className="flex gap-2 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-2xl">
            {MODES.map(m => (
              <button
                key={m.key}
                onClick={() => setModeKey(m.key)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  modeKey === m.key
                    ? 'bg-white dark:bg-slate-600 shadow text-primary-600 dark:text-primary-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Subject selector */}
          <select
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="input max-w-xs text-center"
          >
            {['Mathematics', 'Physics', 'Computer Science', 'History', 'Literature'].map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>

          {/* SVG ring timer */}
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="8"
                className="text-slate-200 dark:text-slate-700" />
              <circle
                cx="100" cy="100" r="88"
                fill="none"
                stroke={ringColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (pct / 100) * circumference}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="text-center z-10">
              <p className="text-5xl font-bold text-slate-800 dark:text-slate-100 tabular-nums">{mm}:{ss}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{mode.label}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button onClick={reset} className="btn-secondary p-2.5 rounded-xl">
              <RotateCcw size={18} />
            </button>
            <button
              onClick={() => setRunning(r => !r)}
              className="flex items-center gap-2 px-8 py-3 bg-primary-600 text-white font-semibold rounded-2xl hover:bg-primary-700 shadow-md shadow-primary-200 transition-all text-sm"
            >
              {running ? <Pause size={18} /> : <Play size={18} />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button className="btn-secondary p-2.5 rounded-xl">
              <Settings size={18} />
            </button>
          </div>
        </div>

        {/* Stats sidebar */}
        <div className="space-y-4">
          <div className="card p-5 space-y-3">
            <p className="section-title">Today's Stats</p>
            {[
              { label: 'Sessions Done',   value: sessions, color: 'text-primary-600 dark:text-primary-400' },
              { label: 'Focus Time',      value: `${sessions * 25} min`, color: 'text-slate-800 dark:text-slate-100' },
              { label: 'Breaks Taken',    value: Math.floor(sessions / 4), color: 'text-emerald-600 dark:text-emerald-400' },
              { label: 'Goal Progress',   value: `${sessions}/8`, color: 'text-orange-600 dark:text-orange-400' },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                <span className="text-sm text-slate-500 dark:text-slate-400">{item.label}</span>
                <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>

          <div className="card p-5 space-y-3">
            <p className="section-title">Session Log</p>
            <div className="space-y-2 max-h-52 overflow-y-auto">
              {sessionLog.map((log, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700/40 rounded-xl text-xs">
                  <div>
                    <p className="font-medium text-slate-700 dark:text-slate-200">{log.subject}</p>
                    <p className="text-slate-400 dark:text-slate-500">{log.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-600 dark:text-slate-300">{log.duration}</p>
                    <Badge color={log.type === 'Focus' ? 'primary' : 'green'}>{log.type}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

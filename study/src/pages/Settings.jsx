import { useState } from 'react'
import { Bell, Moon, Globe, Lock, Palette, Timer, Save } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function Section({ icon: Icon, title, children }) {
  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
          <Icon size={16} className="text-primary-600 dark:text-primary-400" />
        </div>
        <p className="section-title mb-0">{title}</p>
      </div>
      <div className="space-y-3 divide-y divide-slate-50 dark:divide-slate-700/50">{children}</div>
    </div>
  )
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between pt-3 first:pt-0">
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
        {description && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{description}</p>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 flex items-center px-0.5 ${checked ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-600'}`}
        style={{ height: '22px', minWidth: '40px' }}
      >
        <span
          className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${checked ? 'translate-x-[18px]' : 'translate-x-0'}`}
        />
      </button>
    </div>
  )
}

export default function Settings() {
  const { dark, toggle } = useTheme()
  const [prefs, setPrefs] = useState({
    notifications:   true,
    sounds:          true,
    emailDigest:     false,
    autoBreak:       true,
    focusDuration:   25,
    shortBreak:      5,
    longBreak:       15,
    dailyGoal:       8,
    language:        'en',
    timezone:        'UTC+0',
  })

  const set = (key, val) => setPrefs(p => ({ ...p, [key]: val }))

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="section-title text-xl">Settings</h2>
        <p className="section-subtitle">Customize your study experience</p>
      </div>

      {/* Profile */}
      <div className="card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
          A
        </div>
        <div className="flex-1 space-y-2">
          <input defaultValue="Alex Johnson" className="input max-w-xs" placeholder="Full name" />
          <input defaultValue="alex@university.edu" className="input max-w-xs" placeholder="Email" type="email" />
        </div>
        <button className="btn-primary self-start sm:self-center"><Save size={15} />Save</button>
      </div>

      {/* Appearance */}
      <Section icon={Palette} title="Appearance">
        <Toggle label="Dark Mode" description="Switch to dark theme" checked={dark} onChange={toggle} />
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications">
        <Toggle label="Push Notifications"  description="Browser notifications for reminders"   checked={prefs.notifications} onChange={v => set('notifications', v)} />
        <Toggle label="Timer Sounds"        description="Audio cue when Pomodoro ends"          checked={prefs.sounds}        onChange={v => set('sounds', v)}        />
        <Toggle label="Daily Email Digest"  description="Summary of your day sent by email"     checked={prefs.emailDigest}   onChange={v => set('emailDigest', v)}   />
      </Section>

      {/* Pomodoro */}
      <Section icon={Timer} title="Pomodoro Settings">
        <Toggle label="Auto-start Breaks" description="Automatically start breaks after focus" checked={prefs.autoBreak} onChange={v => set('autoBreak', v)} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
          {[
            { label: 'Focus (min)',      key: 'focusDuration', min: 5,  max: 60 },
            { label: 'Short Break (min)',key: 'shortBreak',    min: 1,  max: 15 },
            { label: 'Long Break (min)', key: 'longBreak',     min: 5,  max: 30 },
            { label: 'Daily Goal (sess)',key: 'dailyGoal',     min: 1,  max: 20 },
          ].map(({ label, key, min, max }) => (
            <div key={key}>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">{label}</label>
              <input
                type="number" min={min} max={max}
                value={prefs[key]}
                onChange={e => set(key, Number(e.target.value))}
                className="input text-center"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Localization */}
      <Section icon={Globe} title="Localization">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">Language</label>
            <select className="input" value={prefs.language} onChange={e => set('language', e.target.value)}>
              <option value="en">English</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="es">Spanish</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">Timezone</label>
            <select className="input" value={prefs.timezone} onChange={e => set('timezone', e.target.value)}>
              {['UTC-8','UTC-5','UTC+0','UTC+1','UTC+5:30','UTC+8'].map(tz => (
                <option key={tz}>{tz}</option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      {/* Security */}
      <Section icon={Lock} title="Security">
        <div className="space-y-3 pt-1">
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">Current Password</label>
            <input type="password" className="input max-w-xs" placeholder="••••••••" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">New Password</label>
            <input type="password" className="input max-w-xs" placeholder="••••••••" />
          </div>
          <button className="btn-primary"><Lock size={14} />Change Password</button>
        </div>
      </Section>

      {/* Save all */}
      <div className="flex justify-end gap-3 pb-4">
        <button className="btn-secondary">Cancel</button>
        <button className="btn-primary"><Save size={15} />Save All Changes</button>
      </div>
    </div>
  )
}

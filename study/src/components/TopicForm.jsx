import { useState, useEffect } from 'react'
import { X, BookOpen } from 'lucide-react'

const DIFFICULTY_OPTIONS = [
  { value: 'low',    label: 'Low',    activeClass: 'bg-emerald-50 text-emerald-700 border-emerald-400' },
  { value: 'medium', label: 'Medium', activeClass: 'bg-orange-50  text-orange-700  border-orange-400'  },
  { value: 'high',   label: 'High',   activeClass: 'bg-rose-50    text-rose-700    border-rose-400'    },
]

const SUGGESTED_SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology',
  'Computer Science', 'History', 'Geography', 'Literature',
  'Economics', 'Psychology', 'Philosophy', 'Statistics',
]

function emptyForm(defaultDate) {
  return {
    subject:     '',
    topic:       '',
    difficulty:  'medium',
    durationMins: 60,
    date:        defaultDate ?? new Date().toISOString().slice(0, 10),
    notes:       '',
  }
}

/**
 * Props:
 *  onClose      () => void
 *  onSubmit     (formData) => void
 *  initialData  topic object for editing, null for new
 *  defaultDate  pre-fill date when adding (YYYY-MM-DD)
 */
export default function TopicForm({ onClose, onSubmit, initialData, defaultDate }) {
  const [form, setForm] = useState(() => {
    if (initialData) {
      const { subject, topic, difficulty, durationMins, date, notes } = initialData
      return { subject, topic, difficulty, durationMins: durationMins ?? 60, date, notes: notes ?? '' }
    }
    return emptyForm(defaultDate)
  })
  const [errors, setErrors] = useState({})

  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.subject.trim())              e.subject     = 'Subject is required'
    if (!form.topic.trim())                e.topic       = 'Topic name is required'
    if (!form.date)                        e.date        = 'Date is required'
    if (form.durationMins < 5 || form.durationMins > 600)
      e.durationMins = 'Enter 5 – 600 minutes'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSubmit({ ...form, subject: form.subject.trim(), topic: form.topic.trim() })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto modal-enter">
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700/60 sticky top-0 bg-white dark:bg-slate-800 rounded-t-2xl z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
              <BookOpen size={16} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="font-semibold text-slate-800 dark:text-slate-100 text-base">
              {initialData ? 'Edit Topic' : 'Add Study Topic'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Subject */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
              Subject <span className="text-rose-400">*</span>
            </label>
            <input
              list="sso-subjects"
              className={`input ${errors.subject ? 'border-rose-400 focus:ring-rose-200' : ''}`}
              placeholder="e.g. Mathematics"
              value={form.subject}
              onChange={e => set('subject', e.target.value)}
              autoComplete="off"
            />
            <datalist id="sso-subjects">
              {SUGGESTED_SUBJECTS.map(s => <option key={s} value={s} />)}
            </datalist>
            {errors.subject && <p className="text-xs text-rose-500 mt-1">{errors.subject}</p>}
          </div>

          {/* Topic name */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
              Topic Name <span className="text-rose-400">*</span>
            </label>
            <input
              className={`input ${errors.topic ? 'border-rose-400 focus:ring-rose-200' : ''}`}
              placeholder="e.g. Integration by Parts"
              value={form.topic}
              onChange={e => set('topic', e.target.value)}
            />
            {errors.topic && <p className="text-xs text-rose-500 mt-1">{errors.topic}</p>}
          </div>

          {/* Difficulty + Duration */}
          <div className="grid grid-cols-2 gap-3">
            {/* Difficulty */}
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
                Difficulty
              </label>
              <div className="flex gap-1.5">
                {DIFFICULTY_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set('difficulty', opt.value)}
                    className={`
                      flex-1 py-1.5 rounded-lg text-xs font-semibold border-2 transition-all duration-150
                      ${form.difficulty === opt.value
                        ? opt.activeClass
                        : 'border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 bg-white dark:bg-slate-700'}
                    `}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="5" max="600" step="5"
                className={`input ${errors.durationMins ? 'border-rose-400' : ''}`}
                value={form.durationMins}
                onChange={e => set('durationMins', Number(e.target.value))}
              />
              {errors.durationMins && (
                <p className="text-xs text-rose-500 mt-1">{errors.durationMins}</p>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
              Scheduled Date <span className="text-rose-400">*</span>
            </label>
            <input
              type="date"
              className={`input ${errors.date ? 'border-rose-400' : ''}`}
              value={form.date}
              onChange={e => set('date', e.target.value)}
            />
            {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1.5">
              Notes{' '}
              <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <textarea
              className="input resize-none h-24"
              placeholder="What chapters to cover? Any specific problems to practice?"
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2.5 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {initialData ? 'Save Changes' : 'Add Topic'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

import { useState, useMemo } from 'react'
import { Plus, Trash2, CheckCircle2, Circle, Filter } from 'lucide-react'
import Badge from '../components/Badge'
import { usePlanner } from '../context/PlannerContext'
import { useTasks } from '../context/TasksContext'

const DEFAULT_SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology',
  'Computer Science', 'History', 'Geography', 'English',
  'Literature', 'Economics', 'Philosophy', 'Psychology',
]

const PRIORITY_CFG = {
  high:   { dot: 'bg-rose-500',    ring: 'ring-rose-400',    bg: 'bg-rose-50   dark:bg-rose-900/20',   text: 'text-rose-600   dark:text-rose-400',   label: 'High'   },
  medium: { dot: 'bg-amber-400',   ring: 'ring-amber-400',   bg: 'bg-amber-50  dark:bg-amber-900/20',  text: 'text-amber-600  dark:text-amber-400',  label: 'Medium' },
  low:    { dot: 'bg-emerald-500', ring: 'ring-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20',text: 'text-emerald-600 dark:text-emerald-400',label: 'Low'    },
}

const priorityColor  = { high: 'red', medium: 'orange', low: 'green' }

// Colored dot + label used on task cards
function PriorityLabel({ priority }) {
  const cfg = PRIORITY_CFG[priority] ?? PRIORITY_CFG.medium
  return (
    <span className="inline-flex items-center gap-1">
      <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}

// Priority sort order: high=0, medium=1, low=2
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export default function Tasks() {
  const { topics } = usePlanner()
  const { tasks, addTask: ctxAddTask, toggleTask: toggle, removeTask: remove } = useTasks()
  const [filter, setFilter]           = useState('all')
  const [newTitle, setNewTitle]       = useState('')
  const [newSubject, setNewSubject]   = useState('')
  const [newPriority, setNewPriority] = useState('medium')
  const [newDue, setNewDue]           = useState('')

  // Merge planner subjects + default list, deduplicated
  const subjectSuggestions = useMemo(() => {
    const plannerSubjects = [...new Set(topics.map(t => t.subject))]
    const merged = [...new Set([...plannerSubjects, ...DEFAULT_SUBJECTS])]
    return merged.sort()
  }, [topics])

  const addTask = () => {
    if (!newTitle.trim()) return
    ctxAddTask({
      id: Date.now(),
      title:    newTitle.trim(),
      subject:  newSubject,
      priority: newPriority,
      done:     false,
      due:      newDue || null,
    })
    setNewTitle('')
    setNewDue('')
  }

  const displayed = useMemo(() => {
    const filtered = tasks.filter(t => {
      if (filter === 'active')    return !t.done
      if (filter === 'completed') return  t.done
      return true
    })
    return [...filtered].sort((a, b) => {
      // Tasks without a due date go last
      const aDate = a.due ?? '9999-99-99'
      const bDate = b.due ?? '9999-99-99'
      if (aDate !== bDate) return aDate.localeCompare(bDate)
      // Same date: sort by priority (high first)
      return (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1)
    })
  }, [tasks, filter])

  const done  = tasks.filter(t =>  t.done).length
  const total = tasks.length

  const fmtDue = due => {
    if (!due) return null
    const TODAY = '2026-03-08'
    if (due === TODAY) return 'Today'
    const d = new Date(due + 'T00:00:00')
    const t = new Date(TODAY + 'T00:00:00')
    const diff = Math.round((d - t) / 86400000)
    if (diff === 1) return 'Tomorrow'
    if (diff === -1) return 'Yesterday'
    if (diff < 0) return `${Math.abs(diff)}d ago`
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title text-xl">Tasks</h2>
          <p className="section-subtitle">{done} of {total} tasks completed</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="card p-4">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
          <span>Overall Completion</span>
          <span className="font-semibold text-primary-600 dark:text-primary-400">{total ? Math.round((done/total)*100) : 0}%</span>
        </div>
        <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
            style={{ width: `${total ? Math.round((done/total)*100) : 0}%` }} />
        </div>
      </div>

      {/* Add task */}
      <div className="card p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input className="input flex-1" placeholder="Add a new task..." value={newTitle}
            onChange={e => setNewTitle(e.target.value)} onKeyDown={e => e.key==='Enter' && addTask()} />
          {/* Free-text subject with datalist — shows planner subjects + defaults */}
          <div className="relative sm:w-44">
            <input
              list="tasks-subjects"
              className="input w-full"
              placeholder="Subject (type or pick)"
              value={newSubject}
              onChange={e => setNewSubject(e.target.value)}
              autoComplete="off"
            />
            <datalist id="tasks-subjects">
              {subjectSuggestions.map(s => <option key={s} value={s} />)}
            </datalist>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Priority button-group with colored dots */}
          <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 divide-x divide-slate-200 dark:divide-slate-600 sm:w-fit">
            {Object.entries(PRIORITY_CFG).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setNewPriority(key)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors
                  ${ newPriority === key
                    ? `${cfg.bg} ${cfg.text}`
                    : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cfg.dot}`} />
                {cfg.label}
              </button>
            ))}
          </div>
          <input type="date" className="input sm:w-44" value={newDue}
            onChange={e => setNewDue(e.target.value)}
            min="2026-01-01" />
          <button onClick={addTask} className="btn-primary shrink-0"><Plus size={16}/>Add Task</button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all','active','completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium capitalize transition-all
              ${filter===f ? 'bg-primary-600 text-white shadow-sm'
                           : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-primary-300'}`}>
            {f}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
          <Filter size={13} /> {displayed.length} items
        </div>
      </div>

      {/* Task list */}
      <div className="space-y-2">
        {displayed.map((task, i) => (
          <div key={task.id}
            style={{ animationDelay: `${i * 40}ms` }}
            className={`card px-4 py-3.5 flex items-center gap-3 group animate-fade-in-up hover:-translate-y-0.5 hover:shadow-card-hover ${task.done ? 'opacity-60' : ''}`}>
            <button onClick={() => toggle(task.id)} className="shrink-0 text-slate-300 dark:text-slate-600 hover:text-primary-500 transition-colors">
              {task.done
                ? <CheckCircle2 size={20} className="text-primary-500" />
                : <Circle size={20} />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${
                task.done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'
              }`}>{task.title}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge color="slate">{task.subject}</Badge>
                <Badge color={priorityColor[task.priority]}><PriorityLabel priority={task.priority} /></Badge>
                {task.due && <span className="text-xs text-slate-400 dark:text-slate-500">{fmtDue(task.due)}</span>}
              </div>
            </div>
            <button onClick={() => remove(task.id)}
              className="shrink-0 p-1.5 text-slate-300 dark:text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        {displayed.length === 0 && (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500">
            <CheckCircle2 size={40} strokeWidth={1.2} className="mx-auto mb-3" />
            <p className="text-sm">No tasks here!</p>
          </div>
        )}
      </div>
    </div>
  )
}

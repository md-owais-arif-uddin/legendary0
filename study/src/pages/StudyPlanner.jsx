import { useState, useMemo } from 'react'
import {
  Plus, ChevronLeft, ChevronRight,
  Pencil, Trash2, CheckCircle2, Circle,
  BookOpen, Clock, CalendarDays, ListFilter,
  Search, Layers, ClipboardList,
} from 'lucide-react'
import { usePlanner } from '../context/PlannerContext'
import { useTasks } from '../context/TasksContext'
import {
  getSubjectColor,
  DIFFICULTY_CONFIG,
  fmtDuration,
  totalMins,
  formatDayHeader,
} from '../utils/subjectColors'
import Badge from '../components/Badge'
import TopicForm from '../components/TopicForm'

// ─── Constants ────────────────────────────────────────────────────────────────
const TODAY      = '2026-03-08'
const PRIORITY   = { high: 0, medium: 1, low: 2 }
const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS     = ['January','February','March','April','May','June','July','August','September','October','November','December']

function pad(n) { return String(n).padStart(2, '0') }

// ─── Topic card ───────────────────────────────────────────────────────────────
function TopicCard({ topic, onToggle, onEdit, onDelete }) {
  const diff      = DIFFICULTY_CONFIG[topic.difficulty] ?? DIFFICULTY_CONFIG.medium
  const subjColor = getSubjectColor(topic.subject)

  // Map to concrete Tailwind classes (dynamic class names are purged otherwise)
  const borderClass = topic.difficulty === 'high'
    ? 'border-l-rose-500'
    : topic.difficulty === 'low'
      ? 'border-l-emerald-400'
      : 'border-l-orange-400'

  return (
    <div className={`card p-4 border-l-4 ${borderClass} ${topic.completed ? 'opacity-70' : ''} group`}>
      {/* Top row: badges + actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${diff.dotClass}`} />
          <Badge color={diff.color}>{diff.label}</Badge>
          <Badge color={subjColor}>{topic.subject}</Badge>
          <Badge color="slate">
            <Clock size={10} className="mr-0.5 inline" />
            {fmtDuration(topic.durationMins)}
          </Badge>
        </div>
        <div className="flex items-center gap-0.5 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onToggle(topic.id)}
            title={topic.completed ? 'Mark incomplete' : 'Mark complete'}
            className={`p-1.5 rounded-lg transition-colors ${
              topic.completed
                ? 'text-primary-500 hover:bg-primary-50'
                : 'text-slate-400 hover:text-primary-500 hover:bg-primary-50'
            }`}
          >
            {topic.completed ? <CheckCircle2 size={17} /> : <Circle size={17} />}
          </button>
          <button
            onClick={() => onEdit(topic)}
            className="p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(topic.id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Topic name */}
      <p className={`mt-2 text-sm font-semibold leading-snug ${
        topic.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'
      }`}>
        {topic.topic}
      </p>

      {/* Notes */}
      {topic.notes && (
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{topic.notes}</p>
      )}
    </div>
  )
}

// ─── Day header for grouped all-topics view ───────────────────────────────────
function DayHeader({ dateStr, dayTopics }) {
  const done    = dayTopics.filter(t => t.completed).length
  const mins    = totalMins(dayTopics)
  const isToday = dateStr === TODAY
  const heading = formatDayHeader(dateStr, TODAY)

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 pb-2 border-b ${
      isToday ? 'border-primary-200 dark:border-primary-800' : 'border-slate-100 dark:border-slate-700/60'
    }`}>
      <h3 className={`text-sm font-semibold ${isToday ? 'text-primary-600 dark:text-primary-400' : 'text-slate-700 dark:text-slate-200'}`}>
        {heading}
      </h3>
      <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 shrink-0">
        <span>{done}/{dayTopics.length} done</span>
        <span>·</span>
        <span>{fmtDuration(mins)} total</span>
      </div>
    </div>
  )
}

// ─── Mini calendar ────────────────────────────────────────────────────────────
function MiniCalendar({ year, month, selected, topicsPerDate, tasksPerDate, onSelect, onPrev, onNext }) {
  const firstDay    = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells       = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{MONTHS[month]} {year}</h3>
        <div className="flex gap-1">
          <button onClick={onPrev} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
            <ChevronLeft size={15} />
          </button>
          <button onClick={onNext} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS_SHORT.map(d => (
          <div key={d} className="text-[10px] font-bold uppercase text-slate-400 py-1">{d}</div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />
          const key          = `${year}-${pad(month + 1)}-${pad(day)}`
          const isToday     = key === TODAY
          const isSel       = key === selected
          const dayTopicArr = topicsPerDate[key] ?? []
          const dayTaskArr  = tasksPerDate[key]  ?? []
          const count       = dayTopicArr.length + dayTaskArr.length
          const doneAll     = count > 0
            && dayTopicArr.every(t => t.completed)
            && dayTaskArr.every(t => t.done)

          return (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className={`
                relative h-8 w-full rounded-xl text-xs font-medium transition-all
                ${isSel    ? 'bg-primary-600 text-white shadow-sm' : ''}
                ${isToday && !isSel ? 'ring-2 ring-primary-400 text-primary-600 font-bold' : ''}
                ${!isSel && !isToday ? 'text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600' : ''}
              `}
            >
              {day}
              {count > 0 && !isSel && (
                <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full
                  ${doneAll ? 'bg-emerald-400' : 'bg-primary-400'}`}
                />
              )}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-4 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-400 inline-block" /> Has topics
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> All done
        </span>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
const TASK_PRIORITY_DOT = { high: 'bg-rose-500', medium: 'bg-amber-400', low: 'bg-emerald-500' }

export default function StudyPlanner() {
  const { topics, addTopic, updateTopic, deleteTopic, toggleComplete } = usePlanner()
  const { tasks, toggleTask } = useTasks()

  const [tab,            setTab]           = useState('daily')
  const [calMonth,       setCalMonth]      = useState({ year: 2026, month: 2 })
  const [selected,       setSelected]      = useState(TODAY)
  const [showForm,       setShowForm]      = useState(false)
  const [editTarget,     setEditTarget]    = useState(null)
  const [addDefaultDate, setAddDefaultDate] = useState(TODAY)
  const [search,         setSearch]        = useState('')
  const [filterSubj,  setFilterSubj]    = useState('all')
  const [filterDiff,  setFilterDiff]    = useState('all')
  const [filterStatus,setFilterStatus]  = useState('all')

  // ── Derived data ───────────────────────────────────────────────────────────
  const topicsPerDate = useMemo(() => {
    const map = {}
    topics.forEach(t => { if (!map[t.date]) map[t.date] = []; map[t.date].push(t) })
    return map
  }, [topics])

  // Tasks grouped by due date — used for calendar dots + daily panel
  const tasksPerDate = useMemo(() => {
    const map = {}
    tasks.filter(t => t.due).forEach(t => { if (!map[t.due]) map[t.due] = []; map[t.due].push(t) })
    return map
  }, [tasks])

  // Dates that have ANY item (topic or task) — used to show dots on calendar
  const allItemDates = useMemo(() => {
    const dates = new Set([...Object.keys(topicsPerDate), ...Object.keys(tasksPerDate)])
    return dates
  }, [topicsPerDate, tasksPerDate])

  const dayTopics = useMemo(() => {
    const ts = topicsPerDate[selected] ?? []
    return [...ts].sort((a, b) => PRIORITY[a.difficulty] - PRIORITY[b.difficulty])
  }, [topicsPerDate, selected])

  const allSubjects = useMemo(() => ['all', ...new Set(topics.map(t => t.subject))], [topics])

  const filteredTopics = useMemo(() => topics.filter(t => {
    if (filterSubj   !== 'all' && t.subject    !== filterSubj)   return false
    if (filterDiff   !== 'all' && t.difficulty !== filterDiff)   return false
    if (filterStatus === 'active'    &&  t.completed)            return false
    if (filterStatus === 'completed' && !t.completed)            return false
    if (search) {
      const q = search.toLowerCase()
      if (!t.topic.toLowerCase().includes(q) && !t.subject.toLowerCase().includes(q)) return false
    }
    return true
  }), [topics, filterSubj, filterDiff, filterStatus, search])

  const groupedTopics = useMemo(() => {
    const g = {}
    filteredTopics.forEach(t => { if (!g[t.date]) g[t.date] = []; g[t.date].push(t) })
    Object.keys(g).forEach(d => g[d].sort((a, b) => PRIORITY[a.difficulty] - PRIORITY[b.difficulty]))
    return g
  }, [filteredTopics])

  const sortedDates = useMemo(() => Object.keys(groupedTopics).sort(), [groupedTopics])

  // ── Stats ──────────────────────────────────────────────────────────────────
  const completedCount   = topics.filter(t => t.completed).length
  const totalPlannedMins = totalMins(topics.filter(t => !t.completed))
  const uniqueSubjCount  = new Set(topics.map(t => t.subject)).size
  const todayTopicsList  = topicsPerDate[TODAY] ?? []
  const todayDone        = todayTopicsList.filter(t => t.completed).length

  // ── Handlers ───────────────────────────────────────────────────────────────
  const openAddForm = (date = selected) => {
    setEditTarget(null); setAddDefaultDate(date); setShowForm(true)
  }
  const openEditForm  = topic => { setEditTarget(topic); setShowForm(true) }
  const closeForm     = () => { setShowForm(false); setEditTarget(null) }
  const handleFormSubmit = data => {
    editTarget ? updateTopic({ ...editTarget, ...data }) : addTopic(data)
  }
  const handleDelete = id => {
    if (window.confirm('Delete this topic? This cannot be undone.')) deleteTopic(id)
  }

  const { year, month } = calMonth
  const prevMonth = () => setCalMonth(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 })
  const nextMonth = () => setCalMonth(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 })

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="section-title text-xl">Study Planner</h2>
          <p className="section-subtitle">Organize topics, track progress, and stay on schedule</p>
        </div>
        <button onClick={() => openAddForm(selected)} className="btn-primary shrink-0">
          <Plus size={16} /> Add Topic
        </button>
      </div>

      {/* ── Stats bar ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Layers,      value: `${completedCount} / ${topics.length}`, label: 'Topics Complete',   color: 'text-primary-600', bg: 'bg-primary-50'  },
          { icon: CalendarDays,value: `${todayDone} / ${todayTopicsList.length}`,    label: "Today's Topics",   color: 'text-emerald-600', bg: 'bg-emerald-50'  },
          { icon: Clock,       value: fmtDuration(totalPlannedMins),          label: 'Hours Remaining',   color: 'text-orange-600',  bg: 'bg-orange-50'   },
          { icon: BookOpen,    value: String(uniqueSubjCount),                label: 'Subjects',           color: 'text-violet-600',  bg: 'bg-violet-50'   },
        ].map(item => (
          <div key={item.label} className="card p-4 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
              <item.icon size={17} className={item.color} />
            </div>
            <div>
              <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-2xl w-fit">
        {[
          { key: 'daily', icon: CalendarDays, label: 'Daily Plan' },
          { key: 'all',   icon: ListFilter,   label: 'All Topics' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${tab === t.key
                ? 'bg-white dark:bg-slate-600 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <t.icon size={15} />{t.label}
          </button>
        ))}
      </div>

      {/* ══════════════ DAILY PLAN ══════════════ */}
      {tab === 'daily' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="card p-5 lg:col-span-2">
            <MiniCalendar
              year={year} month={month} selected={selected}
              topicsPerDate={topicsPerDate} tasksPerDate={tasksPerDate}
              onSelect={setSelected} onPrev={prevMonth} onNext={nextMonth}
            />
          </div>

          <div className="card p-5 lg:col-span-3 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="section-title">{formatDayHeader(selected, TODAY)}</p>
                <p className="section-subtitle">
                  {dayTopics.length} topic{dayTopics.length !== 1 ? 's' : ''} ·{' '}
                  {fmtDuration(totalMins(dayTopics))} planned ·{' '}
                  {dayTopics.filter(t => t.completed).length} completed
                </p>
              </div>
              <button onClick={() => openAddForm(selected)} className="btn-primary text-xs shrink-0">
                <Plus size={14} /> Add
              </button>
            </div>

            {/* Day progress bar */}
            {dayTopics.length > 0 && (
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500 mb-1">
                  <span>Day progress</span>
                  <span>{Math.round((dayTopics.filter(t => t.completed).length / dayTopics.length) * 100)}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
                    style={{ width: `${Math.round((dayTopics.filter(t => t.completed).length / dayTopics.length) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Topic cards */}
            <div className="space-y-3">
              {dayTopics.length === 0 && (tasksPerDate[selected] ?? []).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-slate-400 dark:text-slate-500 gap-2">
                  <BookOpen size={36} strokeWidth={1.3} />
                  <p className="text-sm font-medium">No topics scheduled</p>
                  <p className="text-xs">Click "Add" to schedule a topic for this day</p>
                  <button onClick={() => openAddForm(selected)} className="btn-primary mt-1 text-xs">
                    <Plus size={14} /> Add Topic
                  </button>
                </div>
              ) : (
                <>
                  {dayTopics.map(t => (
                    <TopicCard key={t.id} topic={t}
                      onToggle={toggleComplete} onEdit={openEditForm} onDelete={handleDelete} />
                  ))}
                  {/* Tasks due on this day */}
                  {(tasksPerDate[selected] ?? []).length > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <ClipboardList size={13} className="text-slate-400" />
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">Tasks Due</span>
                      </div>
                      <div className="space-y-1.5">
                        {(tasksPerDate[selected] ?? []).map(task => (
                          <div key={task.id}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border
                              ${ task.done
                                ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-700/40 opacity-60'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                            <button onClick={() => toggleTask(task.id)}
                              className="shrink-0 text-slate-300 dark:text-slate-600 hover:text-primary-500 transition-colors">
                              {task.done
                                ? <CheckCircle2 size={16} className="text-primary-500" />
                                : <Circle size={16} />}
                            </button>
                            <span className={`w-2 h-2 rounded-full shrink-0 ${TASK_PRIORITY_DOT[task.priority] ?? 'bg-slate-300'}`} />
                            <span className={`flex-1 text-xs font-medium truncate ${
                              task.done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'
                            }`}>{task.title}</span>
                            {task.subject && (
                              <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0">{task.subject}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ ALL TOPICS ══════════════ */}
      {tab === 'all' && (
        <div className="space-y-5">
          {/* Filter bar */}
          <div className="card p-4 flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 flex-1 border border-slate-200 dark:border-slate-600">
              <Search size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Search topics or subjects…"
                className="bg-transparent text-sm text-slate-700 dark:text-slate-200 outline-none placeholder-slate-400 dark:placeholder-slate-500 py-2 w-full"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select className="input sm:w-44 text-sm" value={filterSubj} onChange={e => setFilterSubj(e.target.value)}>
              {allSubjects.map(s => <option key={s} value={s}>{s === 'all' ? 'All Subjects' : s}</option>)}
            </select>
            <select className="input sm:w-36 text-sm" value={filterDiff} onChange={e => setFilterDiff(e.target.value)}>
              <option value="all">All Levels</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select className="input sm:w-36 text-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <p className="text-xs text-slate-400 dark:text-slate-500 px-1">
            Showing {filteredTopics.length} topic{filteredTopics.length !== 1 ? 's' : ''}
            {sortedDates.length > 0 && ` across ${sortedDates.length} day${sortedDates.length !== 1 ? 's' : ''}`}
          </p>

          {sortedDates.length === 0 ? (
            <div className="card flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 gap-2">
              <BookOpen size={36} strokeWidth={1.3} />
              <p className="text-sm font-medium">
                {topics.length === 0 ? 'No topics added yet' : 'No topics match your filters'}
              </p>
              {topics.length === 0 && (
                <button onClick={() => openAddForm(TODAY)} className="btn-primary mt-2 text-xs">
                  <Plus size={14} /> Add Your First Topic
                </button>
              )}
            </div>
          ) : (
            sortedDates.map(date => (
              <div key={date} className="space-y-3">
                <DayHeader dateStr={date} dayTopics={groupedTopics[date]} />
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {groupedTopics[date].map(t => (
                    <TopicCard key={t.id} topic={t}
                      onToggle={toggleComplete} onEdit={openEditForm} onDelete={handleDelete} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── Topic form modal ── */}
      {showForm && (
        <TopicForm
          onClose={closeForm}
          onSubmit={handleFormSubmit}
          initialData={editTarget}
          defaultDate={editTarget ? undefined : addDefaultDate}
        />
      )}
    </div>
  )
}

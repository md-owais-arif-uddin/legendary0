import { useMemo } from 'react'
import { usePlanner } from '../context/PlannerContext'
import { BarChart, LineChart, DonutChart } from '../components/Charts'
import { Clock, CheckCircle, BookOpen, Flame, TrendingUp, Award } from 'lucide-react'

const TODAY = '2026-03-08'
const DAYS   = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function offsetDate(base, delta) {
  const d = new Date(base + 'T00:00:00')
  d.setDate(d.getDate() + delta)
  return d.toISOString().slice(0, 10)
}

function StatCard({ icon: Icon, label, value, sub, color = 'text-primary-600' }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</p>
          <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
          {sub && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>}
        </div>
        <div className={`p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  )
}

const SUBJECT_PALETTE = [
  '#6366f1','#10b981','#f43f5e','#f59e0b',
  '#0ea5e9','#a855f7','#f97316','#14b8a6','#84cc16','#ec4899',
]

export default function Analytics() {
  const { topics } = usePlanner()
  const completed = useMemo(() => topics.filter(t => t.completed), [topics])

  const totalMinutes   = useMemo(() => completed.reduce((s,t) => s+(t.durationMins||0), 0), [completed])
  const completionRate = topics.length ? Math.round((completed.length/topics.length)*100) : 0
  const activeSubjects = useMemo(() => new Set(topics.map(t=>t.subject)).size, [topics])

  const streak = useMemo(() => {
    const dates = new Set(completed.filter(t=>t.completedAt).map(t=>t.completedAt.slice(0,10)))
    let s=0, d=new Date(TODAY+'T00:00:00')
    while (dates.has(d.toISOString().slice(0,10))) { s++; d.setDate(d.getDate()-1) }
    return s
  }, [completed])

  const weeklyData = useMemo(() => Array.from({length:7},(_,i)=>{
    const date = offsetDate(TODAY, i-6)
    const mins = topics.filter(t=>t.date===date&&t.completed).reduce((s,t)=>s+(t.durationMins||0),0)
    const day  = new Date(date+'T00:00:00')
    return { label: DAYS[day.getDay()], value: mins, unit:'m' }
  }), [topics])

  const trendData = useMemo(() => Array.from({length:7},(_,i)=>{
    const date  = offsetDate(TODAY, i-6)
    const count = completed.filter(t=>t.date===date).length
    const day   = new Date(date+'T00:00:00')
    return { label: DAYS[day.getDay()], value: count }
  }), [completed])

  const subjectDataColored = useMemo(()=>{
    const map={}
    completed.forEach(t=>{ map[t.subject]=(map[t.subject]||0)+(t.durationMins||0) })
    return Object.entries(map).sort((a,b)=>b[1]-a[1]).map(([label,value],i)=>({
      label, value, color: SUBJECT_PALETTE[i%SUBJECT_PALETTE.length]
    }))
  }, [completed])

  const subjectBreakdown = useMemo(()=>{
    const map={}
    topics.forEach(t=>{
      if(!map[t.subject]) map[t.subject]={total:0,done:0,mins:0}
      map[t.subject].total++
      if(t.completed){map[t.subject].done++;map[t.subject].mins+=(t.durationMins||0)}
    })
    return Object.entries(map).map(([subject,v])=>({subject,...v})).sort((a,b)=>b.mins-a.mins)
  }, [topics])

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="section-title text-2xl">Analytics</h2>
        <p className="section-subtitle">Your study performance and productivity insights</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Clock} label="Total Study Time"
          value={totalMinutes>=60?`${Math.floor(totalMinutes/60)}h ${totalMinutes%60}m`:`${totalMinutes}m`}
          sub={`${completed.length} sessions completed`} color="text-primary-600" />
        <StatCard icon={CheckCircle} label="Completion Rate" value={`${completionRate}%`}
          sub={`${completed.length} / ${topics.length} topics`} color="text-emerald-600" />
        <StatCard icon={BookOpen} label="Active Subjects" value={activeSubjects}
          sub={`${topics.length} topics total`} color="text-violet-600" />
        <StatCard icon={Flame} label="Study Streak"
          value={`${streak} day${streak!==1?'s':''}`}
          sub={streak>0?'Keep it up! 🔥':'Start today'} color="text-orange-500" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-primary-500" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Weekly Study Time</h3>
            <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">last 7 days (min)</span>
          </div>
          <BarChart data={weeklyData} color="#6366f1" height={160} emptyMsg="Complete topics to see data" />
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle size={18} className="text-emerald-500" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Completion Trend</h3>
            <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">topics/day</span>
          </div>
          <LineChart data={trendData} color="#10b981" height={160} emptyMsg="Complete topics to see data" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={18} className="text-violet-500" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Subject Distribution</h3>
            <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">by minutes</span>
          </div>
          <DonutChart data={subjectDataColored} emptyMsg="Complete topics to see distribution" />
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Award size={18} className="text-amber-500" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Subject Breakdown</h3>
          </div>
          <div className="space-y-3">
            {subjectBreakdown.length===0 && (
              <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-6">No topics added yet</p>
            )}
            {subjectBreakdown.map(({subject,total,done,mins})=>{
              const pct=total?Math.round((done/total)*100):0
              return (
                <div key={subject}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700 dark:text-slate-200">{subject}</span>
                    <span className="text-slate-400 dark:text-slate-500 text-xs">{done}/{total} · {mins}m</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-500"
                      style={{width:`${pct}%`}} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {completed.length>0 && (
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-3">Insights</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {totalMinutes>0 && (
              <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 border border-primary-100 dark:border-primary-800/40">
                <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide mb-1">Avg per session</p>
                <p className="text-2xl font-bold text-primary-700 dark:text-primary-300">{Math.round(totalMinutes/completed.length)}m</p>
              </div>
            )}
            {subjectBreakdown[0] && (
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/40">
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide mb-1">Top subject</p>
                <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300 truncate">{subjectBreakdown[0].subject}</p>
              </div>
            )}
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-100 dark:border-amber-800/40">
              <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide mb-1">Progress</p>
              <p className="text-xl font-bold text-amber-700 dark:text-amber-300">
                {completionRate>=80?'🔥 On fire!':completionRate>=50?'⚡ Great pace':'📈 Building up'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

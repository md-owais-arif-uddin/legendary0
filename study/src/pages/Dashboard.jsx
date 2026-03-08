import { useMemo } from 'react'
import {
  BookOpen,
  Clock,
  CheckSquare,
  Flame,
  Calendar,
  TrendingUp,
  Trophy,
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import ProgressBar from '../components/ProgressBar'
import Badge from '../components/Badge'
import AchievementBadge from '../components/AchievementBadge'
import { usePlanner } from '../context/PlannerContext'
import { useAchievements } from '../context/AchievementsContext'
import { getSubjectColor, fmtDuration, totalMins, offsetDate } from '../utils/subjectColors'
import { relativeTime } from '../utils/helpers'

const TODAY = '2026-03-08'

export default function Dashboard() {
  const { topics } = usePlanner()

  // ── Derived stats ───────────────────────────────────────────────────────────
  const todayTopics    = useMemo(() => topics.filter(t => t.date === TODAY), [topics])
  const completedToday = useMemo(() => todayTopics.filter(t => t.completed), [todayTopics])
  const studyMinsToday = useMemo(() => totalMins(completedToday), [completedToday])
  const totalCompleted = useMemo(() => topics.filter(t => t.completed).length, [topics])

  const subjectStats = useMemo(() => {
    const map = {}
    topics.forEach(t => {
      if (!map[t.subject]) map[t.subject] = { total: 0, done: 0 }
      map[t.subject].total++
      if (t.completed) map[t.subject].done++
    })
    return Object.entries(map).map(([name, { total, done }]) => ({
      name,
      progress: Math.round((done / total) * 100),
      color: getSubjectColor(name),
    }))
  }, [topics])

  const subjectsCovered = useMemo(
    () => new Set(topics.filter(t => t.completed).map(t => t.subject)).size,
    [topics],
  )

  const upcoming = useMemo(
    () =>
      [...topics]
        .filter(t => !t.completed && t.date >= TODAY)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 4),
    [topics],
  )

  const recentActivity = useMemo(() => {
    const completed = topics
      .filter(t => t.completedAt)
      .map(t => ({ label: t.topic, sub: t.subject, action: 'Completed topic', time: t.completedAt }))
    const added = topics
      .map(t => ({ label: t.topic, sub: t.subject, action: 'Added to plan', time: t.createdAt }))
    return [...completed, ...added]
      .sort((a, b) => b.time.localeCompare(a.time))
      .slice(0, 4)
  }, [topics])

  const TOMORROW = offsetDate(TODAY, 1)

  const stats = [
    {
      title:    'Study Time Today',
      value:    studyMinsToday > 0 ? fmtDuration(studyMinsToday) : '0m',
      subtitle: `${completedToday.length} of ${todayTopics.length} topics done`,
      trend:    null,
      icon:     Clock,
      color:    'primary',
    },
    {
      title:    'Topics Completed',
      value:    `${totalCompleted} / ${topics.length}`,
      subtitle: 'all time',
      trend:    topics.length ? Math.round((totalCompleted / topics.length) * 100) : 0,
      icon:     CheckSquare,
      color:    'green',
    },
    {
      title:    'Active Streak',
      value:    '14 days',
      subtitle: 'personal best',
      trend:    null,
      icon:     Flame,
      color:    'orange',
    },
    {
      title:    'Subjects Covered',
      value:    String(subjectsCovered),
      subtitle: `of ${subjectStats.length} total`,
      trend:    null,
      icon:     BookOpen,
      color:    'purple',
    },
  ]

  const remaining = todayTopics.length - completedToday.length

  const { earned, locked } = useAchievements()

  return (
    <div className="p-4 md:p-6 space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Good morning, Alex 👋</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          {todayTopics.length > 0
            ? `You have ${remaining} topic${remaining !== 1 ? 's' : ''} remaining today — keep going!`
            : "Here's your study overview for today — let's stay focused!"}
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(s => (
          <DashboardCard key={s.title} {...s} />
        ))}
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Progress */}
        <div className="card p-5 col-span-1 space-y-4">
          <div>
            <p className="section-title">Subject Progress</p>
            <p className="section-subtitle">Completion rate per subject</p>
          </div>
          {subjectStats.length > 0 ? (
            <div className="space-y-3.5">
              {subjectStats.slice(0, 5).map(s => (
                <ProgressBar key={s.name} label={s.name} value={s.progress} color={s.color} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 py-6 text-center">No topics added yet</p>
          )}
        </div>

        {/* Upcoming Sessions */}
        <div className="card p-5 col-span-1 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-title">Upcoming Sessions</p>
              <p className="section-subtitle">Your next scheduled topics</p>
            </div>
          </div>
          {upcoming.length > 0 ? (
            <div className="space-y-2">
              {upcoming.map(u => {
                const label =
                  u.date === TODAY    ? 'Today'    :
                  u.date === TOMORROW ? 'Tomorrow' : u.date
                const badgeColor = u.date === TODAY ? 'primary' : 'slate'
                return (
                  <div key={u.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 hover:bg-primary-50/50 dark:hover:bg-primary-900/20 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
                        <Calendar size={16} className="text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[200px]">{u.topic}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{u.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-slate-500 hidden sm:inline">{fmtDuration(u.durationMins)}</span>
                      <Badge color={badgeColor}>{label}</Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-400 py-6 text-center">No upcoming sessions</p>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-title">Recent Activity</p>
            <p className="section-subtitle">Your latest study actions</p>
          </div>
          <TrendingUp size={18} className="text-slate-400" />
        </div>
        {recentActivity.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate max-w-xs">{a.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{a.action} · {a.sub}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">{relativeTime(a.time)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400 py-4 text-center">No recent activity</p>
        )}
      </div>

      {/* Achievements */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-title">Achievements</p>
            <p className="section-subtitle">{earned.length} of {earned.length + locked.length} badges earned</p>
          </div>
          <Trophy size={18} className="text-amber-500" />
        </div>
        <div className="flex flex-wrap gap-5">
          {earned.map(b => <AchievementBadge key={b.id} badge={b} earned size="sm" />)}
          {locked.slice(0, Math.max(0, 8 - earned.length)).map(b => <AchievementBadge key={b.id} badge={b} earned={false} size="sm" />)}
        </div>
      </div>
    </div>
  )
}

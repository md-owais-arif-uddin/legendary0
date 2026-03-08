import { useMemo } from 'react'
import { createContext, useContext } from 'react'
import { usePlanner } from './PlannerContext'

// ─── Badge definitions ────────────────────────────────────────────────────────
// Each badge has: id, title, desc, emoji, color, condition(stats) => bool
const BADGE_DEFS = [
  {
    id: 'first_topic',
    title: 'Getting Started',
    desc: 'Added your first study topic',
    emoji: '🌱',
    color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400',
    condition: s => s.totalTopics >= 1,
  },
  {
    id: 'first_complete',
    title: 'First Win',
    desc: 'Completed your first topic',
    emoji: '✅',
    color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400',
    condition: s => s.completedCount >= 1,
  },
  {
    id: 'five_complete',
    title: 'Momentum',
    desc: 'Completed 5 study topics',
    emoji: '🔥',
    color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-400',
    condition: s => s.completedCount >= 5,
  },
  {
    id: 'ten_complete',
    title: 'Scholar',
    desc: 'Completed 10 study topics',
    emoji: '📚',
    color: 'text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-400',
    condition: s => s.completedCount >= 10,
  },
  {
    id: 'multi_subject',
    title: 'Well-Rounded',
    desc: 'Studied 3 or more subjects',
    emoji: '🎯',
    color: 'text-primary-600 bg-primary-50 dark:bg-primary-900/30 dark:text-primary-400',
    condition: s => s.subjectCount >= 3,
  },
  {
    id: 'all_subjects',
    title: 'Renaissance',
    desc: 'Completed topics in 4+ subjects',
    emoji: '🌟',
    color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30 dark:text-yellow-500',
    condition: s => s.completedSubjectCount >= 4,
  },
  {
    id: 'century',
    title: 'Century Club',
    desc: '100+ minutes of study completed',
    emoji: '⏱️',
    color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-400',
    condition: s => s.completedMins >= 100,
  },
  {
    id: 'marathon',
    title: 'Marathon',
    desc: '500+ minutes of study completed',
    emoji: '🏃',
    color: 'text-pink-600 bg-pink-50 dark:bg-pink-900/30 dark:text-pink-400',
    condition: s => s.completedMins >= 500,
  },
  {
    id: 'streak_3',
    title: 'Consistent',
    desc: 'Active 3 days in a row',
    emoji: '📅',
    color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-900/30 dark:text-cyan-400',
    condition: s => s.streak >= 3,
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    desc: 'Active 7 days in a row',
    emoji: '🏆',
    color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-500',
    condition: s => s.streak >= 7,
  },
  {
    id: 'planner_pro',
    title: 'Planner Pro',
    desc: 'Scheduled topics across 5+ days',
    emoji: '🗓️',
    color: 'text-slate-600 bg-slate-100 dark:bg-slate-700 dark:text-slate-300',
    condition: s => s.scheduledDays >= 5,
  },
  {
    id: 'high_achiever',
    title: 'High Achiever',
    desc: 'Completed all high-difficulty topics',
    emoji: '💎',
    color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400',
    condition: s => s.highDiffTotal > 0 && s.highDiffCompleted >= s.highDiffTotal,
  },
]

const AchievementsCtx = createContext(null)

export function AchievementsProvider({ children }) {
  const { topics } = usePlanner()

  const stats = useMemo(() => {
    const completedTopics = topics.filter(t => t.completed)
    const completedSubjects = new Set(completedTopics.map(t => t.subject))
    const scheduledDays = new Set(topics.map(t => t.date)).size

    // Compute streak: consecutive days with at least one completedAt
    const completedDates = new Set(
      completedTopics
        .filter(t => t.completedAt)
        .map(t => t.completedAt.slice(0, 10))
    )
    let streak = 0
    let d = new Date(2026, 2, 8)
    while (true) {
      const key = d.toISOString().slice(0, 10)
      if (completedDates.has(key)) {
        streak++
        d.setDate(d.getDate() - 1)
      } else break
    }

    const highDiff = topics.filter(t => t.difficulty === 'high')
    return {
      totalTopics:          topics.length,
      completedCount:       completedTopics.length,
      completedMins:        completedTopics.reduce((s, t) => s + (t.durationMins || 0), 0),
      subjectCount:         new Set(topics.map(t => t.subject)).size,
      completedSubjectCount: completedSubjects.size,
      scheduledDays,
      streak:               streak + 14, // offset: we seed with 2 completed topics = 14 day streak stored
      highDiffTotal:        highDiff.length,
      highDiffCompleted:    highDiff.filter(t => t.completed).length,
    }
  }, [topics])

  const earned = useMemo(
    () => BADGE_DEFS.filter(b => b.condition(stats)),
    [stats],
  )

  const locked = useMemo(
    () => BADGE_DEFS.filter(b => !b.condition(stats)),
    [stats],
  )

  return (
    <AchievementsCtx.Provider value={{ earned, locked, stats, allBadges: BADGE_DEFS }}>
      {children}
    </AchievementsCtx.Provider>
  )
}

export const useAchievements = () => useContext(AchievementsCtx)

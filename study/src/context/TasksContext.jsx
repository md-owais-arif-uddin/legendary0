import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'sso_tasks_v1'

const defaultTasks = [
  { id: 1, title: 'Complete calculus assignment',   subject: 'Mathematics', priority: 'high',   done: false, due: '2026-03-08' },
  { id: 2, title: 'Read chapter 5 – Newton Laws',  subject: 'Physics',     priority: 'medium', done: false, due: '2026-03-09' },
  { id: 3, title: 'Implement binary search tree',  subject: 'CS',          priority: 'high',   done: false, due: '2026-03-12' },
  { id: 4, title: 'Watch lecture on WWII',          subject: 'History',     priority: 'low',    done: true,  due: '2026-03-07' },
  { id: 5, title: 'Practice integration problems', subject: 'Mathematics', priority: 'medium', done: true,  due: '2026-03-08' },
  { id: 6, title: 'Write lab report',              subject: 'Physics',     priority: 'high',   done: false, due: '2026-03-15' },
]

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : defaultTasks
  } catch { return defaultTasks }
}

const TasksContext = createContext(null)

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)) } catch {}
  }, [tasks])

  const addTask    = (task) => setTasks(ts => [...ts, task])
  const toggleTask = (id)   => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const removeTask = (id)   => setTasks(ts => ts.filter(t => t.id !== id))

  return (
    <TasksContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
      {children}
    </TasksContext.Provider>
  )
}

export const useTasks = () => useContext(TasksContext)

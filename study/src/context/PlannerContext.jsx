import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'sso_planner_v1'

// ─── Seed data shown on first load ─────────────────────────────────────────
const SEED = [
  {
    id: 's1', subject: 'Mathematics',
    topic: 'Calculus — Integration by Parts',
    difficulty: 'high', durationMins: 120, date: '2026-03-08',
    completed: false, completedAt: null,
    notes: 'Focus on substitution and integration by parts methods.',
    createdAt: '2026-03-07T09:00:00.000Z',
  },
  {
    id: 's2', subject: 'Physics',
    topic: "Newton's Laws of Motion",
    difficulty: 'medium', durationMins: 90, date: '2026-03-08',
    completed: true, completedAt: '2026-03-08T08:30:00.000Z',
    notes: 'Review all three laws with worked examples.',
    createdAt: '2026-03-07T10:00:00.000Z',
  },
  {
    id: 's3', subject: 'Computer Science',
    topic: 'Binary Search Trees',
    difficulty: 'high', durationMins: 150, date: '2026-03-09',
    completed: false, completedAt: null,
    notes: 'Implement insert, delete, in-order, pre-order traversals.',
    createdAt: '2026-03-07T11:00:00.000Z',
  },
  {
    id: 's4', subject: 'History',
    topic: 'World War II — Causes & Origins',
    difficulty: 'low', durationMins: 60, date: '2026-03-09',
    completed: false, completedAt: null, notes: '',
    createdAt: '2026-03-07T12:00:00.000Z',
  },
  {
    id: 's5', subject: 'Mathematics',
    topic: 'Differential Equations — First Order ODEs',
    difficulty: 'high', durationMins: 180, date: '2026-03-10',
    completed: false, completedAt: null,
    notes: 'Separation of variables, integrating factor method.',
    createdAt: '2026-03-07T13:00:00.000Z',
  },
  {
    id: 's6', subject: 'Physics',
    topic: 'Thermodynamics Basics',
    difficulty: 'medium', durationMins: 90, date: '2026-03-10',
    completed: false, completedAt: null, notes: '',
    createdAt: '2026-03-07T14:00:00.000Z',
  },
  {
    id: 's7', subject: 'Computer Science',
    topic: 'Graph Algorithms — BFS & DFS',
    difficulty: 'high', durationMins: 120, date: '2026-03-11',
    completed: false, completedAt: null,
    notes: 'Implement BFS, DFS; understand time/space complexity.',
    createdAt: '2026-03-07T15:00:00.000Z',
  },
  {
    id: 's8', subject: 'History',
    topic: 'Cold War Overview',
    difficulty: 'medium', durationMins: 75, date: '2026-03-12',
    completed: false, completedAt: null, notes: '',
    createdAt: '2026-03-07T16:00:00.000Z',
  },
  {
    id: 's9', subject: 'Mathematics',
    topic: 'Vector Algebra & Dot Product',
    difficulty: 'medium', durationMins: 90, date: '2026-03-13',
    completed: false, completedAt: null,
    notes: 'Dot product, cross product, vector equations of lines.',
    createdAt: '2026-03-07T17:00:00.000Z',
  },
  {
    id: 's10', subject: 'Computer Science',
    topic: 'Dynamic Programming Fundamentals',
    difficulty: 'high', durationMins: 180, date: '2026-03-14',
    completed: false, completedAt: null,
    notes: 'Memoization vs tabulation; classic DP: knapsack, LCS.',
    createdAt: '2026-03-07T18:00:00.000Z',
  },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch { /* ignore */ }
  return SEED
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state]
    case 'UPDATE':
      return state.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t)
    case 'DELETE':
      return state.filter(t => t.id !== action.payload)
    case 'TOGGLE':
      return state.map(t =>
        t.id === action.payload
          ? {
              ...t,
              completed:   !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : null,
            }
          : t,
      )
    default:
      return state
  }
}

const PlannerCtx = createContext(null)

export function PlannerProvider({ children }) {
  const [topics, dispatch] = useReducer(reducer, null, load)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(topics)) } catch { /* ignore */ }
  }, [topics])

  const addTopic = data =>
    dispatch({
      type: 'ADD',
      payload: {
        ...data,
        id: `t${Date.now()}`,
        completed: false,
        completedAt: null,
        createdAt: new Date().toISOString(),
      },
    })

  const updateTopic    = data => dispatch({ type: 'UPDATE', payload: data })
  const deleteTopic    = id   => dispatch({ type: 'DELETE', payload: id   })
  const toggleComplete = id   => dispatch({ type: 'TOGGLE', payload: id   })

  return (
    <PlannerCtx.Provider value={{ topics, addTopic, updateTopic, deleteTopic, toggleComplete }}>
      {children}
    </PlannerCtx.Provider>
  )
}

export const usePlanner = () => useContext(PlannerCtx)

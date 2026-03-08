import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PlannerProvider } from './context/PlannerContext'
import { ThemeProvider } from './context/ThemeContext'
import { AchievementsProvider } from './context/AchievementsContext'
import { TasksProvider } from './context/TasksContext'
import Sidebar from './components/Sidebar'
import Navbar  from './components/Navbar'
import Dashboard    from './pages/Dashboard'
import StudyPlanner from './pages/StudyPlanner'
import PomodoroTimer from './pages/PomodoroTimer'
import Tasks        from './pages/Tasks'
import Analytics    from './pages/Analytics'
import Settings     from './pages/Settings'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ThemeProvider>
    <PlannerProvider>
    <TasksProvider>
    <AchievementsProvider>
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden bg-surface-muted dark:bg-slate-950 transition-colors duration-300">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/"          element={<Dashboard />}    />
              <Route path="/planner"   element={<StudyPlanner />} />
              <Route path="/pomodoro"  element={<PomodoroTimer />}/>
              <Route path="/tasks"     element={<Tasks />}        />
              <Route path="/analytics" element={<Analytics />}    />
              <Route path="/settings"  element={<Settings />}     />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
    </AchievementsProvider>
    </TasksProvider>
    </PlannerProvider>
    </ThemeProvider>
  )
}

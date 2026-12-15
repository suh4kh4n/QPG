
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import QuestionBank from './pages/QuestionBank'
import Login from './pages/Login'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/dashboard"
        element={
          <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 min-w-0">
              <Topbar />
              <main>
                <Dashboard />
              </main>
            </div>
          </div>
        }
      />

      <Route
        path="/courses"
        element={
          <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 min-w-0">
              <Topbar />
              <main>
                <Courses />
              </main>
            </div>
          </div>
        }
      />
      <Route
  path="/questions"
  element={
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar />
        <main>
          <QuestionBank />
        </main>
      </div>
    </div>
  }
/>
    </Routes>

    
  )
}

export default App

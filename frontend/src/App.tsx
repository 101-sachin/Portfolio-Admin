import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import CatchAllRoute from './components/CatchAllRoute'
import Login from './pages/Login'
import Home from './pages/Home'
import User from './pages/User'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/users" element={<User />} />
        <Route path="*" element={<CatchAllRoute />} />
      </Routes>
    </AuthProvider>
  )
}

export default App

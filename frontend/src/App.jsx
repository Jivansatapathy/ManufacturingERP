import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './Admin/AdminLayout'
import ProductionPlanning from './Admin/ProductionPlanning'
import Settings from './Admin/Settings'
import LoginPage from './Login/LoginPage'
import AuthService from './services/AuthService'

const ProtectedRoute = ({ children }) => {
  if (!AuthService.isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  console.log('App component rendering...')

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="production" element={<ProductionPlanning />} />
          <Route path="settings" element={<Settings />} />
          <Route index element={<Navigate to="/admin/production" replace />} />
        </Route>
        <Route
          path="/"
          element={
            AuthService.isAuthenticated()
              ? <Navigate to="/admin/production" replace />
              : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </Router>
  )
}

export default App

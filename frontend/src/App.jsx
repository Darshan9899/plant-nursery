import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// Contexts
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'

// Pages
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PlantsPage from './pages/PlantsPage'
import PlantDetailPage from './pages/PlantDetailPage'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import AdminDashboard from './pages/AdminDashboard'
import ManagePlantsPage from './pages/ManagePlantsPage'
import ManageServicesPage from './pages/ManageServicesPage'
import ManageBookingsPage from './pages/ManageBookingsPage'
import UnauthorizedPage from './pages/UnauthorizedPage'
import NotFoundPage from './pages/NotFoundPage'

// Hooks
import ProtectedRoute from './hooks/ProtectedRoute'

import './index.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/plants" element={<PlantsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/plant/:id" element={<PlantDetailPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Protected Routes */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute requiredRoles={['user_admin', 'super_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/plants"
              element={
                <ProtectedRoute requiredRoles={['user_admin', 'super_admin']}>
                  <ManagePlantsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/services"
              element={
                <ProtectedRoute requiredRoles={['user_admin', 'super_admin']}>
                  <ManageServicesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <ProtectedRoute requiredRoles={['user_admin', 'super_admin']}>
                  <ManageBookingsPage />
                </ProtectedRoute>
              }
            />

            {/* Super Admin Routes */}
            <Route
              path="/super-admin-dashboard"
              element={
                <ProtectedRoute requiredRoles={['super_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Error Pages */}
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Router>
        <Toaster position="top-right" />
      </CartProvider>
    </AuthProvider>
  )
}

export default App

import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { FeaturesPage, PricingPage, AboutPage } from './pages/StaticPages';

import { UserDashboard, SupportDashboard } from './pages/dashboards';
import BookingWizard from './pages/BookingWizard';
import MyAppointments from './pages/MyAppointments';
import MyPayments from './pages/MyPayments';
import MyTickets from './pages/MyTickets';
import MyNotifications from './pages/MyNotifications';
import MyProfile from './pages/MyProfile';
import AdminOverview from './pages/AdminOverview';
import AdminUsers from './pages/AdminUsers';
import AdminAppointments from './pages/AdminAppointments';
import TicketsAdmin from './pages/TicketsAdmin';

export default function App() {
  return (
    <Routes>
      {/* ── Public marketing routes ───────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Register />} />
      </Route>

      {/* Legacy redirects — keep old URLs working */}
      <Route path="/register" element={<Navigate to="/signup" replace />} />
      <Route path="/services" element={<Navigate to="/features" replace />} />
      <Route path="/contact" element={<Navigate to="/about" replace />} />
      <Route path="/dashboard" element={<Navigate to="/app/overview" replace />} />
      <Route path="/dashboard/*" element={<Navigate to="/app/overview" replace />} />
      <Route path="/admin" element={<Navigate to="/app/admin" replace />} />
      <Route path="/admin/*" element={<Navigate to="/app/admin" replace />} />

      {/* ── Protected app routes ──────────────────────────────── */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* User routes */}
        <Route index element={<Navigate to="/app/overview" replace />} />
        <Route path="overview" element={<UserDashboard />} />
        <Route path="book" element={<BookingWizard />} />
        <Route path="appointments" element={<MyAppointments />} />
        <Route path="payments" element={<MyPayments />} />
        <Route path="tickets" element={<MyTickets />} />
        <Route path="notifications" element={<MyNotifications />} />
        <Route path="profile" element={<MyProfile />} />

        {/* Admin-only routes */}
        <Route
          path="admin"
          element={<ProtectedRoute roles={['admin']}><AdminOverview /></ProtectedRoute>}
        />
        <Route
          path="admin/users"
          element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>}
        />
        <Route
          path="admin/appointments"
          element={<ProtectedRoute roles={['admin']}><AdminAppointments /></ProtectedRoute>}
        />
        <Route
          path="admin/tickets"
          element={<ProtectedRoute roles={['admin', 'support']}><TicketsAdmin /></ProtectedRoute>}
        />

        {/* Support routes */}
        <Route
          path="support"
          element={<ProtectedRoute roles={['support', 'admin']}><SupportDashboard /></ProtectedRoute>}
        />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

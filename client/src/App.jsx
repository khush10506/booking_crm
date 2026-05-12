import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { About, Contact, Services } from './pages/StaticPages';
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
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute roles={['user']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<UserDashboard />} />
        <Route path="book" element={<BookingWizard />} />
        <Route path="appointments" element={<MyAppointments />} />
        <Route path="payments" element={<MyPayments />} />
        <Route path="tickets" element={<MyTickets />} />
        <Route path="notifications" element={<MyNotifications />} />
        <Route path="profile" element={<MyProfile />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="tickets" element={<TicketsAdmin />} />
      </Route>

      <Route
        path="/support"
        element={
          <ProtectedRoute roles={['support']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SupportDashboard />} />
        <Route path="tickets" element={<TicketsAdmin />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

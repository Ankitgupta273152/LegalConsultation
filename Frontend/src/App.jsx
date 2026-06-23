import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar, ProtectedRoute } from './components';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LawyersList from './pages/LawyersList';
import LawyerDetail from './pages/LawyerDetail';
import MyAppointments from './pages/MyAppointments';
import LawyerDashboard from './pages/LawyerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/lawyers" element={<LawyersList />} />
          <Route path="/lawyers/:id" element={<LawyerDetail />} />
          <Route path="/my-appointments" element={
            <ProtectedRoute roles={['user']}><MyAppointments /></ProtectedRoute>
          } />
          <Route path="/lawyer-dashboard" element={
            <ProtectedRoute roles={['lawyer']}><LawyerDashboard /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

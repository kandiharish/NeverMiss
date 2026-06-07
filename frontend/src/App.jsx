import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Explore from './pages/Explore';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import WellnessCompanion from './pages/WellnessCompanion';
import FamilyDashboard from './pages/FamilyDashboard';
import Reports from './pages/Reports';
import Appointments from './pages/Appointments';
import Home from './pages/Home';
import Profile from './pages/Profile';


// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Explore />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected Application Routes */}
            <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Home />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="wellness" element={<WellnessCompanion />} />
              <Route path="family" element={<FamilyDashboard />} />
              <Route path="reports" element={<Reports />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

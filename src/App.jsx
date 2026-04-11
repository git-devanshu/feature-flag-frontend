import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { UserOnlyRoute } from './components/UserOnlyRoute';
import { AdminRoute } from './components/AdminRoute';
import { Layout } from './components/Layout';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { EnvironmentDetail } from './pages/EnvironmentDetail';
import { Flags } from './pages/Flags';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminEnvironments } from './pages/admin/AdminEnvironments';
import { AdminLogs } from './pages/admin/AdminLogs';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/adminconsole"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="environments" element={<AdminEnvironments />} />
            <Route path="logs" element={<AdminLogs />} />
            <Route path="*" element={<Navigate to="/adminconsole/users" replace />} />
          </Route>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <UserOnlyRoute>
                  <Layout />
                </UserOnlyRoute>
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="projects/:projectId" element={<ProjectDetail />} />
            <Route path="projects/:projectId/environments/:environmentId" element={<EnvironmentDetail />} />
            <Route path="projects/:projectId/flags" element={<Flags />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

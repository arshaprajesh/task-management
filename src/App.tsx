import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { AuthProvider } from './auth/AuthProvider';
import { TaskProvider } from './context/TaskContext';

import { Dashboard } from './pages/Dashboard';
import { TaskDetails } from './pages/TaskDetails';
import { CreateTask } from './pages/CreateTask';
import { EditTask } from './pages/EditTask';
import { Login } from './pages/Login';
import type { JSX } from 'react';

/* const AuthRedirect = () => {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <p>Loading...</p>;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />;
}; */

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, isLoading } = useAuth0();
  if (isLoading) return <p>Loading...</p>;
  return isAuthenticated ? children : <Navigate to="/" replace />;
};

const App = (): JSX.Element => {
  return (
    <AuthProvider>
      <TaskProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/task/:id"
              element={
                <ProtectedRoute>
                  <TaskDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create"
              element={
                <ProtectedRoute>
                  <CreateTask />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <ProtectedRoute>
                  <EditTask />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </TaskProvider>
    </AuthProvider>
  );
};

export default App;
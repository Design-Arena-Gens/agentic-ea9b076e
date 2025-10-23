import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { ToastCenter } from './components/Toast';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { SatellitesPage } from './features/satellites/SatellitesPage';
import { ConjunctionsPage } from './features/conjunctions/ConjunctionsPage';
import { ConjunctionDetailPage } from './features/conjunctions/ConjunctionDetailPage';
import { ManeuversPage } from './features/maneuvers/ManeuversPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { AuthPage } from './features/auth/AuthPage';
import { isAuthenticated } from './utils/api';
import { useUIStore } from './store/uiStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/login" />;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);

  return (
    <div className="min-h-screen bg-dark-900">
      <Sidebar />
      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'ml-0'
        }`}
      >
        <Topbar />
        <main className="p-4 lg:p-6">{children}</main>
      </div>
      <ToastCenter />
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/satellites"
            element={
              <PrivateRoute>
                <Layout>
                  <SatellitesPage />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/conjunctions"
            element={
              <PrivateRoute>
                <Layout>
                  <ConjunctionsPage />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/conjunctions/:id"
            element={
              <PrivateRoute>
                <Layout>
                  <ConjunctionDetailPage />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/maneuvers"
            element={
              <PrivateRoute>
                <Layout>
                  <ManeuversPage />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Layout>
                  <SettingsPage />
                </Layout>
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

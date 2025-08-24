import { useTheme } from './hooks/useTheme';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import MetricsCards from './components/MetricsCards';
import AccountInsightChart from './components/AccountInsightChart';
import AudienceChart from './components/AudienceChart';
import UserProfileAndComments from './components/UserProfileAndComments';
import RecentPostsTable from './components/RecentPostsTable';
import TopPosts from './components/TopPosts';
import ThemeDemo from './components/ThemeDemo';
import IntegrationsPage from './components/IntegrationsPage';
import MetaDashboard from './components/MetaDashboard';
import MetaPageDetail from './components/MetaPageDetail';

import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';
import ForgotPassword from './components/auth/ForgotPassword';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Dashboard Component
const Dashboard = () => (
  <>
    {/* Header */}
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-400 mt-1">Hello Merlin, Welcome back!</p>
    </div>

    {/* Metrics Cards */}
    <div className="mb-8">
      <MetricsCards />
    </div>

    {/* Charts Row */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <AccountInsightChart />
      <AudienceChart />
    </div>

    {/* Content Row */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Recent Posts Table - Takes 2 columns */}
      <div className="lg:col-span-2">
        <RecentPostsTable />
      </div>
      
      {/* User Profile and Comments - Takes 1 column */}
      <div>
        <UserProfileAndComments />
      </div>
    </div>

    {/* Top Posts */}
    <div className="mb-8">
      <TopPosts />
    </div>
  </>
);

// Layout Component with Sidebar and TopBar
const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

// Auth Layout Component (without Sidebar and TopBar)
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-screen flex items-center justify-center p-4">
      {children}
    </div>
  );
};

function AppContent() {
  // Initialize theme system
  useTheme();

  return (
    <Router>
      <Routes>
        {/* Auth Routes (without sidebar/topbar) */}
        <Route path="/signin" element={
          <ProtectedRoute requireAuth={false}>
            <AuthLayout>
              <SignIn />
            </AuthLayout>
          </ProtectedRoute>
        } />
        <Route path="/signup" element={
          <ProtectedRoute requireAuth={false}>
            <AuthLayout>
              <SignUp />
            </AuthLayout>
          </ProtectedRoute>
        } />
        <Route path="/forgot-password" element={
          <ProtectedRoute requireAuth={false}>
            <AuthLayout>
              <ForgotPassword />
            </AuthLayout>
          </ProtectedRoute>
        } />
        
        {/* Main App Routes (with sidebar/topbar) */}
        <Route path="/*" element={
          <ProtectedRoute requireAuth={true}>
            <Layout>
              <Routes>
                {/* Redirect root to dashboard */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                
                {/* Dashboard route */}
                <Route path="/dashboard" element={<Dashboard />} />
                
                {/* Integrations route */}
                <Route path="/integrations" element={<IntegrationsPage />} />
                
                {/* Meta Dashboard route */}
                <Route path="/meta-dashboard" element={<MetaDashboard />} />
                
                {/* Meta Page Detail route */}
                <Route path="/meta-page-detail/:pageId" element={<MetaPageDetail />} />
                
                {/* Theme Demo route */}
                <Route path="/theme-demo" element={<ThemeDemo />} />
                
                {/* Catch all route - redirect to dashboard */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

export default App;

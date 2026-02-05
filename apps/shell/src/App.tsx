import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { Layout } from "@mfe/ui";
import { useAuth } from "@mfe/core";

// Lazy load remote microfrontends
const AuthRoutes = lazy(() => import("auth_mfe/AuthRoutes"));
const DashboardRoutes = lazy(() => import("dashboard_mfe/DashboardRoutes"));
const LoansRoutes = lazy(() => import("loans_mfe/LoansRoutes"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-lg text-gray-600">Loading...</div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <Layout
      currentPath={location.pathname}
      isAuthenticated={isAuthenticated}
      sidebarProps={{
        onNavigate: (path) => navigate(path),
      }}
      headerProps={{
        user,
        onLogout: logout,
      }}
    >
      {children}
    </Layout>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/login/*" element={
        <Suspense fallback={<LoadingFallback />}>
          <AuthRoutes />
        </Suspense>
      } />
      <Route path="/dashboard/*" element={
        <ProtectedRoute>
          <LayoutWrapper>
            <Suspense fallback={<LoadingFallback />}>
              <DashboardRoutes />
            </Suspense>
          </LayoutWrapper>
        </ProtectedRoute>
      } />
      <Route path="/loans/*" element={
        <ProtectedRoute>
          <LayoutWrapper>
            <Suspense fallback={<LoadingFallback />}>
              <LoansRoutes />
            </Suspense>
          </LayoutWrapper>
        </ProtectedRoute>
      } />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookmarkProvider } from './context/BookmarkContext';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import HeritageDetailPage from './pages/HeritageDetailPage';
import CategoryLandingPage from './pages/categories/CategoryLandingPage';
import StoriesPage from './pages/StoriesPage';
import InteractiveMapPage from './pages/InteractiveMapPage';
import VirtualToursPage from './pages/VirtualToursPage';
import CulturalQuizzesPage from './pages/CulturalQuizzesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import UserDashboard from './pages/dashboard/UserDashboard';
import HistorianDashboard from './pages/dashboard/HistorianDashboard';
import InstitutionDashboard from './pages/dashboard/InstitutionDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';

// Error Boundary to prevent white screen crashes
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[Heritage360 ErrorBoundary Caught]:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ textAlign: 'center', padding: '6rem 2rem', color: '#f3f4f6' }}>
          <h2 style={{ color: 'var(--gold-primary)', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Cultural Discovery Portal
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
            The interface encountered a momentary rendering issue. Click below to reload the display or return to the main discovery catalog.
          </p>
          {this.state.error?.message && (
            <div style={{ maxWidth: '500px', margin: '0 auto 1.5rem', padding: '0.65rem 1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-sm)', color: '#f87171', fontSize: '0.85rem' }}>
              {this.state.error.message}
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="btn btn-primary"
            >
              Reload Portal
            </button>
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.href = '/';
              }}
              className="btn btn-secondary"
            >
              Return to Home Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Protected Route Helpers
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated || user?.accountStatus !== 'active') return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard/user" replace />;
  }
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <BookmarkProvider>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-deep)' }}>
              <Navbar />
              <main style={{ flex: 1 }}>
                <ErrorBoundary>
                  <Routes>
                  {/* Public Discovery Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/explore" element={<ExplorePage />} />
                  <Route path="/heritage/:slugOrId" element={<HeritageDetailPage />} />
                  <Route path="/category/:slug" element={<CategoryLandingPage />} />
                  <Route path="/stories" element={<StoriesPage />} />
                  <Route path="/map" element={<InteractiveMapPage />} />
                  <Route path="/virtual-tours" element={<VirtualToursPage />} />
                  <Route path="/quizzes" element={<CulturalQuizzesPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Authentication Pages */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                  {/* Dashboards */}
                  <Route
                    path="/dashboard/user"
                    element={
                      <ProtectedRoute>
                        <UserDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/historian"
                    element={
                      <ProtectedRoute allowedRoles={['historian', 'admin']}>
                        <HistorianDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/institution"
                    element={
                      <ProtectedRoute allowedRoles={['institution', 'admin']}>
                        <InstitutionDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/admin"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* 404 Catch-All */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ErrorBoundary>
            </main>
              <Footer />
            </div>
          </BookmarkProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AuthProvider, useAuth } from '@/lib/auth';
import Layout from '@/components/Layout';
import Landing from '@/pages/Landing';
import Home from '@/pages/Home';
import SmartReply from '@/pages/SmartReply';
import Products from '@/pages/Products';
import Faqs from '@/pages/Faqs';
import Leads from '@/pages/Leads';
import Orders from '@/pages/Orders';
import Settings from '@/pages/Settings';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';

function Protected({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 text-neutral-400">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-300 border-t-[#128C7E]" />
      </div>
    );
  }
  if (!session) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/dashboard"
            element={
              <Protected>
                <Layout>
                  <Home />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/reply"
            element={
              <Protected>
                <Layout>
                  <SmartReply />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/products"
            element={
              <Protected>
                <Layout>
                  <Products />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/faqs"
            element={
              <Protected>
                <Layout>
                  <Faqs />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/leads"
            element={
              <Protected>
                <Layout>
                  <Leads />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/orders"
            element={
              <Protected>
                <Layout>
                  <Orders />
                </Layout>
              </Protected>
            }
          />
          <Route
            path="/settings"
            element={
              <Protected>
                <Layout>
                  <Settings />
                </Layout>
              </Protected>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <SpeedInsights />
      </BrowserRouter>
    </AuthProvider>
  );
}

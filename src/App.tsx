import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { lazy, Suspense, useLayoutEffect } from "react";
import { AuthProvider } from "@/contexts/AuthContext";

import { OfflineBanner } from "@/components/OfflineBanner";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ReferenceStudy from "./pages/ReferenceStudy";
import AdminDashboard from "./pages/AdminDashboard";
import VipRedirect from "./pages/VipRedirect";
import Onboarding from "./pages/Onboarding";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();
const Landing = lazy(() => import("./pages/ReferenceLanding"));
const PaymentSuccessPreview = lazy(() => import("./pages/PaymentSuccessPreview"));
const landing = <Suspense fallback={<div className="student-page" />}><Landing /></Suspense>;

function ScrollToTop() {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.key]);
  return null;
}

const workspace = (page: React.ReactNode) => <div className="app-workspace">{page}</div>;

function LegacyCourse({ reader = false }: { reader?: boolean }) {
  const { id, questionId } = useParams();
  const query = reader
    ? "?read=" + encodeURIComponent(id + "/" + (Number(questionId) + 1))
    : "?course=" + encodeURIComponent(id || "");
  return <Navigate to={"/dashboard" + query} replace />;
}

const AppContent = () => {
  return (
    <>
      <OfflineBanner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={landing} />
          <Route path="/index" element={landing} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/admin" element={workspace(<AdminDashboard />)} />
          <Route path="/dashboard" element={<ReferenceStudy />} />
          {import.meta.env.DEV && <Route path="/__preview/payment-success" element={<Suspense fallback={null}><PaymentSuccessPreview /></Suspense>} />}
          <Route path="/course/:id" element={<LegacyCourse />} />
          <Route path="/course/:id/answer/:questionId" element={<LegacyCourse reader />} />
          <Route path="/course/:id/quiz" element={<Navigate to="/dashboard" replace />} />
          <Route path="/quiz-hub" element={<Navigate to="/dashboard" replace />} />
          <Route path="/request-course" element={<Navigate to="/dashboard" replace />} />
          <Route path="/profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="/library" element={<Navigate to="/dashboard" replace />} />
          <Route path="/saved" element={<Navigate to="/dashboard?panel=saved" replace />} />
          <Route path="/saved/revise" element={<Navigate to="/dashboard?view=revision" replace />} />
          
          <Route path="/upload" element={<Navigate to="/dashboard" replace />} />
          <Route path="/ambassador" element={<Navigate to="/dashboard" replace />} />
          <Route path="/withdraw" element={<Navigate to="/dashboard" replace />} />
          <Route path="/modifier" element={<Navigate to="/dashboard" replace />} />
          <Route path="/become-ambassador" element={<Navigate to="/dashboard" replace />} />
          <Route path="/vip/:code" element={<VipRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

      </BrowserRouter>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <AppContent />
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

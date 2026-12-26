import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/contexts/AuthContext";

import { OfflineBanner } from "@/components/OfflineBanner";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ModifierDashboard from "./pages/ModifierDashboard";
import CourseDetail from "./pages/CourseDetail";
import AnswerView from "./pages/AnswerView";
import RequestCourse from "./pages/RequestCourse";
import Quiz from "./pages/Quiz";
import QuizHub from "./pages/QuizHub";
import VipRedirect from "./pages/VipRedirect";
import Onboarding from "./pages/Onboarding";
import NotFound from "./pages/NotFound";
import SavedQuestions from "./pages/SavedQuestions";
import SavedRevision from "./pages/SavedRevision";

const queryClient = new QueryClient();
const Landing = lazy(() => import("./pages/ReferenceLanding"));
const landing = <Suspense fallback={<div className="student-page" />}><Landing /></Suspense>;

const workspace = (page: React.ReactNode) => <div className="app-workspace">{page}</div>;

const AppContent = () => {
  return (
    <>
      <Toaster />
      <Sonner />
      <OfflineBanner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={landing} />
          <Route path="/index" element={landing} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/admin" element={workspace(<AdminDashboard />)} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/course/:id/answer/:questionId" element={<AnswerView />} />
          <Route path="/course/:id/quiz" element={<Quiz />} />
          <Route path="/quiz-hub" element={<QuizHub />} />
          <Route path="/request-course" element={<RequestCourse />} />
          <Route path="/profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="/library" element={<Navigate to="/dashboard" replace />} />
          <Route path="/saved" element={<SavedQuestions />} />
          <Route path="/saved/revise" element={<SavedRevision />} />
          
          <Route path="/upload" element={<Navigate to="/dashboard" replace />} />
          <Route path="/ambassador" element={<Navigate to="/dashboard" replace />} />
          <Route path="/withdraw" element={<Navigate to="/dashboard" replace />} />
          <Route path="/modifier" element={<ModifierDashboard />} />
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

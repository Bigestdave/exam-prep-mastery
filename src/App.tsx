import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/contexts/AuthContext";

import { OfflineBanner } from "@/components/OfflineBanner";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CourseDetail from "./pages/CourseDetail";
import AnswerView from "./pages/AnswerView";
import Profile from "./pages/Profile";
import RequestCourse from "./pages/RequestCourse";
import Library from "./pages/Library";

import AmbassadorUpload from "./pages/AmbassadorUpload";
import AmbassadorDashboard from "./pages/AmbassadorDashboard";
import Quiz from "./pages/Quiz";
import QuizHub from "./pages/QuizHub";
import VipRedirect from "./pages/VipRedirect";
import Withdraw from "./pages/Withdraw";
import Onboarding from "./pages/Onboarding";
import ModifierDashboard from "./pages/ModifierDashboard";
import BecomeAmbassador from "./pages/BecomeAmbassador";
import NotFound from "./pages/NotFound";
import SavedQuestions from "./pages/SavedQuestions";
import SavedRevision from "./pages/SavedRevision";
import { LegacyAuthFrame } from "@/components/LegacyAuthFrame";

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
          <Route path="/forgot-password" element={<LegacyAuthFrame><ForgotPassword /></LegacyAuthFrame>} />
          <Route path="/reset-password" element={<LegacyAuthFrame><ResetPassword /></LegacyAuthFrame>} />
          <Route path="/onboarding" element={<LegacyAuthFrame><Onboarding /></LegacyAuthFrame>} />
          <Route path="/admin" element={workspace(<AdminDashboard />)} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/course/:id/answer/:questionId" element={<AnswerView />} />
          <Route path="/course/:id/quiz" element={workspace(<Quiz />)} />
          <Route path="/quiz-hub" element={workspace(<QuizHub />)} />
          <Route path="/profile" element={workspace(<Profile />)} />
          <Route path="/request-course" element={workspace(<RequestCourse />)} />
          <Route path="/library" element={<Library />} />
          <Route path="/saved" element={<SavedQuestions />} />
          <Route path="/saved/revise" element={<SavedRevision />} />
          
          <Route path="/upload" element={workspace(<AmbassadorUpload />)} />
          <Route path="/ambassador" element={workspace(<AmbassadorDashboard />)} />
          <Route path="/withdraw" element={workspace(<Withdraw />)} />
          <Route path="/modifier" element={workspace(<ModifierDashboard />)} />
          <Route path="/become-ambassador" element={workspace(<BecomeAmbassador />)} />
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

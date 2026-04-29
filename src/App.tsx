import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CoursesProvider } from "@/context/CoursesContext";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Courses from "./pages/Courses.tsx";
import CourseDetail from "./pages/CourseDetail.tsx";
import Learn from "./pages/Learn.tsx";

import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";
import FacultyLogin from "./pages/FacultyLogin.tsx";
import FacultySignup from "./pages/FacultySignup.tsx";
import { DashboardLayout } from "./components/DashboardLayout";
import DashboardRouter from "./pages/DashboardRouter";
import DashboardCourses from "./pages/DashboardCourses";
import DashboardPlaceholder from "./pages/DashboardPlaceholder.tsx";
import UploadCourse from "./pages/UploadCourse.tsx";
import { FAQ } from "./components/FAQ.tsx";
import AdminUsers from "./pages/admin/AdminUsers.tsx";
import AdminApprovals from "./pages/admin/AdminApprovals.tsx";
import AdminPayments from "./pages/admin/AdminPayments.tsx";
import AdminCategories from "./pages/admin/AdminCategories.tsx";
import AdminSettings from "./pages/admin/AdminSettings.tsx";
import AdminAnalytics from "./pages/admin/AdminAnalytics.tsx";
import AdminSubscriptions from "./pages/admin/AdminSubscriptions.tsx";
import LearningPathBuilder from "./pages/instructor/LearningPathBuilder.tsx";
import LearnerManagement from "./pages/instructor/LearnerManagement.tsx";
import CompletionSettings from "./pages/instructor/CompletionSettings.tsx";
import TeacherContent from "./pages/instructor/TeacherContent.tsx";
import StudentRewards from "./pages/student/StudentRewards.tsx";
import FacultyUpload from "./pages/faculty/FacultyUpload.tsx";
import FacultyAnalytics from "./pages/faculty/FacultyAnalytics.tsx";
import Settings from "./pages/Settings.tsx";

const queryClient = new QueryClient();

const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const RequireEducator = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "faculty") return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const RequireAdmin = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CoursesProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:id" element={<CourseDetail />} />
              <Route path="/learn/:id" element={<RequireAuth><Learn /></RequireAuth>} />
              <Route path="/faq" element={<FAQ />} />

              <Route path="/login" element={<Login />} />
              <Route path="/login/faculty" element={<FacultyLogin />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/signup/faculty" element={<FacultySignup />} />
              <Route
                path="/dashboard"
                element={
                  <RequireAuth>
                    <DashboardLayout />
                  </RequireAuth>
                }
              >
                <Route index element={<DashboardRouter />} />
                <Route path="courses" element={<DashboardCourses />} />
                <Route
                  path="upload"
                  element={
                    <RequireEducator>
                      <FacultyUpload />
                    </RequireEducator>
                  }
                />
                <Route
                  path="upload/legacy"
                  element={
                    <RequireEducator>
                      <UploadCourse />
                    </RequireEducator>
                  }
                />
                <Route
                  path="analytics"
                  element={
                    <RequireEducator>
                      <FacultyAnalytics />
                    </RequireEducator>
                  }
                />
                <Route
                  path="paths"
                  element={
                    <RequireEducator>
                      <LearningPathBuilder />
                    </RequireEducator>
                  }
                />
                <Route
                  path="learners"
                  element={
                    <RequireEducator>
                      <LearnerManagement />
                    </RequireEducator>
                  }
                />
                <Route
                  path="completion"
                  element={
                    <RequireEducator>
                      <CompletionSettings />
                    </RequireEducator>
                  }
                />
                <Route
                  path="content"
                  element={
                    <RequireEducator>
                      <TeacherContent />
                    </RequireEducator>
                  }
                />
                <Route path="wishlist" element={<DashboardPlaceholder title="Wishlist" desc="Courses you've saved for later." />} />
                <Route path="rewards" element={<RequireAuth><StudentRewards /></RequireAuth>} />
                <Route path="reviews" element={<DashboardPlaceholder title="Reviews" desc="Feedback from your learners." />} />
                <Route path="quiz" element={<DashboardPlaceholder title="My Quiz" desc="Quizzes you've created and taken." />} />
                <Route path="orders" element={<DashboardPlaceholder title="Order History" desc="All your purchases and earnings." />} />
                <Route path="notifications" element={<DashboardPlaceholder title="Notifications" desc="Your recent alerts and updates." />} />
                <Route path="settings" element={<Settings />} />

                {/* Admin routes */}
                <Route path="admin/analytics" element={<RequireAdmin><AdminAnalytics /></RequireAdmin>} />
                <Route path="admin/subscriptions" element={<RequireAdmin><AdminSubscriptions /></RequireAdmin>} />
                <Route path="admin/users" element={<RequireAdmin><AdminUsers /></RequireAdmin>} />
                <Route path="admin/approvals" element={<RequireAdmin><AdminApprovals /></RequireAdmin>} />
                <Route path="admin/payments" element={<RequireAdmin><AdminPayments /></RequireAdmin>} />
                <Route path="admin/categories" element={<RequireAdmin><AdminCategories /></RequireAdmin>} />
                <Route path="admin/settings" element={<RequireAdmin><AdminSettings /></RequireAdmin>} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CoursesProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

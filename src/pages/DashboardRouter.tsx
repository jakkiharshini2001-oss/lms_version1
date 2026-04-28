import { useAuth } from "@/context/AuthContext";
import DashboardOverview from "./DashboardOverview";
import StudentDashboard from "./StudentDashboard";
import AdminOverview from "./admin/AdminOverview";

const DashboardRouter = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user?.role === "admin") return <AdminOverview />;
  if (user?.role === "faculty") return <DashboardOverview />;
  return <StudentDashboard />;
};

export default DashboardRouter;

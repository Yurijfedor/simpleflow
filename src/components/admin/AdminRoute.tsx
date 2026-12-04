import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import { useAdmin } from "../../contexts/useAdmin";

export default function AdminRoute() {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: adminLoading, error } = useAdmin();

  if (authLoading || adminLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (error || !isAdmin) {
    return <div>Access denied.</div>;
  }

  return <Outlet />;
}

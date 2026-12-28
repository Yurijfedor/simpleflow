import { Navigate } from "react-router-dom";
import { useAuth } from "../../../contexts/useAuth";
import { useAdmin } from "../../../contexts/useAdmin";
import { useMarketingClient } from "../../../contexts/useMarketingClient";

export default function PortalEntryRoute() {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: adminLoading, error: adminError } = useAdmin();
  const {
    hasAccess,
    loading: clientLoading,
    error: clientError,
  } = useMarketingClient();

  if (authLoading || adminLoading || clientLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/portal/login" replace />;
  }

  if (adminError || clientError) {
    return (
      <main>
        <h1>Portal-Zugang konnte nicht überprüft werden</h1>
        <p>{adminError || clientError}</p>
      </main>
    );
  }

  if (isAdmin) {
    return <Navigate to="/admin/marketing" replace />;
  }

  if (hasAccess) {
    return <Navigate to="/portal/marketing" replace />;
  }

  return <Navigate to="/portal/marketing" replace />;
}

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../../contexts/useAuth";
import { useMarketingClient } from "../../../contexts/useMarketingClient";
import SignOutButton from "../../auth/SignOutButton";

export default function MarketingClientRoute() {
  const { user, loading: authLoading } = useAuth();
  const { hasAccess, loading, error } = useMarketingClient();

  if (authLoading || loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/portal/login" replace />;
  }

  if (error) {
    return <div>Unable to verify client access: {error}</div>;
  }

  if (!hasAccess) {
    return (
      <main>
        <h1>Kein Marketing-Projekt zugewiesen</h1>
        <p>
          Ihr Konto ist angemeldet, hat aber noch keinen Zugriff auf ein
          Marketing-Projekt.
        </p>
        <SignOutButton redirectTo="/portal/login" />
      </main>
    );
  }

  return <Outlet />;
}

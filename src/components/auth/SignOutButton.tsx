import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import "./SignOutButton.css";

type SignOutButtonProps = {
  redirectTo?: string;
};

export default function SignOutButton({
  redirectTo = "/",
}: SignOutButtonProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setLoading(true);
    setError("");

    try {
      await signOut();
      navigate(redirectTo, { replace: true });
    } catch {
      setError("Abmelden fehlgeschlagen. Bitte erneut versuchen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        className="sign-out-button"
        type="button"
        onClick={handleSignOut}
        disabled={loading}
      >
        {loading ? "Abmelden..." : "Abmelden"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}

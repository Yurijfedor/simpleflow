import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";

import "../admin/AdminLoginPage.css";

export default function PortalLoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signIn(email, password);
      navigate("/portal/marketing");
    } catch {
      setError("Ungültige E-Mail-Adresse oder ungültiges Passwort.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">
          Simple<span>Flow</span>.
        </div>

        <h1>Willkommen zurück</h1>
        <p className="admin-login-subtitle">
          Melden Sie sich in Ihrem Kundenportal an.
        </p>

        <form className="admin-login-form" onSubmit={handleLogin}>
          <label htmlFor="portal-email">E-Mail</label>
          <input
            id="portal-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="username"
          />

          <label htmlFor="portal-password">Passwort</label>
          <input
            id="portal-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />

          <button
            type="submit"
            className="admin-login-submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Anmelden"}
          </button>
        </form>

        {error && (
          <p className="admin-login-error" role="alert">
            {error}
          </p>
        )}

        <p className="admin-login-footer">
          © {new Date().getFullYear()} SimpleFlow · Kundenportal
        </p>
      </div>
    </main>
  );
}

import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import { supabase } from "../../lib/supabase";

import "./AdminLoginPage.css";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [recoveryMode, setRecoveryMode] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await signIn(email, password);
      navigate("/admin");
    } catch {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordRecovery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });

      if (error) throw error;

      setMessage(
        "Password recovery email has been sent. Please check your inbox.",
      );
    } catch (err) {
      console.error("Password recovery error:", err);

      setError(
        err instanceof Error ? err.message : "Could not send recovery email.",
      );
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
        <h1>{recoveryMode ? "Passwort zurücksetzen" : "Willkommen zurück"}</h1>

        <p className="admin-login-subtitle">
          {recoveryMode
            ? "Geben Sie Ihre E-Mail-Adresse ein."
            : "Melden Sie sich in Ihrem Admin-Bereich an."}
        </p>

        {recoveryMode ? (
          <form className="admin-login-form" onSubmit={handlePasswordRecovery}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />

            <button
              type="submit"
              className="admin-login-submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send recovery email"}
            </button>

            <button
              type="button"
              className="admin-login-secondary"
              onClick={() => {
                setRecoveryMode(false);
                setError("");
                setMessage("");
              }}
            >
              Back to login
            </button>
          </form>
        ) : (
          <form className="admin-login-form" onSubmit={handleLogin}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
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
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <button
              type="button"
              className="admin-login-secondary"
              onClick={() => {
                setRecoveryMode(true);
                setError("");
                setMessage("");
              }}
            >
              Forgot password?
            </button>
          </form>
        )}

        {error && (
          <p className="admin-login-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="admin-login-message" role="status">
            {message}
          </p>
        )}
        <p className="admin-login-footer">
          © {new Date().getFullYear()} SimpleFlow · Admin Bereich
        </p>
      </div>
    </main>
  );
}

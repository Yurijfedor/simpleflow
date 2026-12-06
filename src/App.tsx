import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./contexts/useAuth";
import { supabase } from "./lib/supabase";

import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import LegalPage from "./pages/LegalPage";
import Seo from "./components/layout/Seo";
import AdminRoute from "./components/admin/AdminRoute";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import LeadsTable from "./components/admin/LeadsTable";

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function AdminLoginPage() {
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
    <main>
      <h1>{recoveryMode ? "Reset password" : "Admin login"}</h1>

      {recoveryMode ? (
        <form onSubmit={handlePasswordRecovery}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send recovery email"}
          </button>

          <button
            type="button"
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
        <form onSubmit={handleLogin}>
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

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <button
            type="button"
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

      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
    </main>
  );
}

function AdminDashboardPage() {
  return (
    <main>
      <header>
        <h1>SimpleFlow CRM</h1>
        <p>Manage your customer inquiries.</p>
      </header>

      <LeadsTable />
    </main>
  );
}

function App() {
  return (
    <>
      <Seo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/impressum" element={<LegalPage />} />
        <Route path="/datenschutz" element={<LegalPage />} />

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/reset-password" element={<ResetPasswordPage />} />

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>

        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;

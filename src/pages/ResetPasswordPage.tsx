import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/useAuth";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const {
    user,
    loading: authLoading,
    isPasswordRecovery,
    completePasswordRecovery,
  } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    completePasswordRecovery();
    setSuccess(true);
  }

  if (success) {
    return (
      <main>
        <h1>Password updated</h1>
        <p>Your password has been changed successfully.</p>
        <button onClick={() => navigate("/admin/login")}>Go to login</button>
      </main>
    );
  }

  if (authLoading) {
    return <main>Checking recovery session...</main>;
  }

  if (!user || !isPasswordRecovery) {
    return (
      <main>
        <h1>Invalid or expired recovery link</h1>
        <p>Please request a new password recovery email.</p>
        <button onClick={() => navigate("/admin/login")}>Go to login</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Set a new password</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="password">New password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
          autoComplete="new-password"
        />

        <label htmlFor="confirmPassword">Confirm password</label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          minLength={8}
          required
          autoComplete="new-password"
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save new password"}
        </button>
      </form>
    </main>
  );
}

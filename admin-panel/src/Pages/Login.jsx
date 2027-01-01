import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const remember = formData.get("remember") === "on";

    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const { data } = await axios.post(`${apiUrl}/api/auth/login`, {
        email,
        password,
      });

      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("admin_token", data.token);
      storage.setItem("admin_user", JSON.stringify(data.user));
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          (error.code === "ERR_NETWORK"
            ? "Cannot reach the server. Make sure the backend is running and try again."
            : "Unable to sign in. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-brand" aria-label="Admin panel introduction">
        <div className="brand-mark">S</div>
        <div>
          <p className="brand-eyebrow">SureFix</p>
          <h1>Administration<br />Workspace</h1>
          <p className="brand-copy">
            Manage users, services, requests, and platform activity from one secure place.
          </p>
        </div>
      </section>

      <section className="admin-login-form-area">
        <form className="admin-login-card" onSubmit={handleSubmit}>
          <div className="login-heading">
            <p className="admin-label">Admin access</p>
            <h2>Welcome back</h2>
            <p>Sign in to manage the SureFix platform.</p>
          </div>

          {errorMessage && (
            <div className="login-error" role="alert">
              {errorMessage}
            </div>
          )}

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="admin@example.com"
            required
          />

          <div className="password-label-row">
            <label htmlFor="password">Password</label>
            <button
              className="text-button"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />

          <label className="remember-row">
            <input name="remember" type="checkbox" />
            <span>Keep me signed in</span>
          </label>

          <button className="login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default Login;

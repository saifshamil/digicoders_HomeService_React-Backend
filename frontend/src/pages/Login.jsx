import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiShield,
  FiTool,
} from "react-icons/fi";

const Login = () => {
  const location = useLocation();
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
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/auth/login`,
        { email, password },
      );

      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("surefix_token", data.token);
      storage.setItem("surefix_user", JSON.stringify(data.user));
      navigate("/", { replace: true });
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
    <main className="min-h-screen bg-slate-50 transition-colors dark:bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-linear-to-br from-blue-700 to-blue-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

          <a href="/" className="relative flex items-center gap-3">
            <img
              src="/homelogo.webp"
              alt=""
              className="h-12 w-12 rounded-xl bg-white object-contain p-1"
            />
            <span className="text-2xl font-extrabold">
              Sure<span className="text-cyan-300">Fix</span>
            </span>
          </a>

          <div className="relative max-w-lg">
            <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <FiTool className="h-8 w-8 text-cyan-300" />
            </span>
            <h1 className="text-4xl font-black leading-tight xl:text-5xl">
              Reliable home services, one click away.
            </h1>
            <p className="mt-5 text-lg leading-8 text-blue-100">
              Sign in to manage your bookings, contact professionals, and keep
              your home running smoothly.
            </p>
          </div>

          <div className="relative flex items-center gap-3 text-sm font-semibold text-blue-100">
            <FiShield className="text-cyan-300" />
            Your account information is secure and protected.
          </div>
        </section>

        <section className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-12">
          <div className="w-full max-w-md">
            <a
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600 dark:text-slate-300"
            >
              <FiArrowLeft />
              Back to home
            </a>

            <div className="mb-8 lg:hidden">
              <a href="/" className="inline-flex items-center gap-2">
                <img
                  src="/homelogo.webp"
                  alt=""
                  className="h-11 w-11 rounded-xl object-contain"
                />
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Sure<span className="text-blue-600">Fix</span>
                </span>
              </a>
            </div>

            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
              Welcome back
            </p>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Sign in to your account
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-300">
              Enter your details to continue to SureFix.
            </p>

            {location.state?.message && (
              <p
                role="status"
                className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
              >
                {location.state.message}
              </p>
            )}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                >
                  {errorMessage}
                </p>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  Email address
                </label>
                <div className="relative">
                  <FiMail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-950"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-bold text-slate-700 dark:text-slate-200"
                  >
                    Password
                  </label>
                  <a
                    href="#forgot-password"
                    className="text-sm font-bold text-blue-600 hover:text-blue-700"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <FiLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    minLength={8}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-950"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Keep me signed in
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
              New to SureFix?{" "}
              <a
                href="/signup"
                className="font-bold text-blue-600 hover:text-blue-700"
              >
                Create an account
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
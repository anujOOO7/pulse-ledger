import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { ApiError } from "../services/api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const queryClient = useQueryClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    try {
      const { token, user } = await authService.register({ email, password });
      setAuth(token, user);
      queryClient.clear();
      navigate("/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left brand panel */}
      <div className="hidden w-[420px] shrink-0 flex-col justify-between bg-coral p-10 lg:flex">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 text-lg text-white">⚡</div>
          <span className="font-display text-lg font-bold text-white">Pulse Ledger</span>
        </div>
        <div>
          <h1 className="font-display text-4xl font-bold leading-snug text-white text-balance">
            Your finances,<br />finally clear.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Join thousands of people who use Pulse Ledger to track spending, set budgets, and grow their savings.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-white/80">
            {["Track income & expenses", "Set category budgets & get alerts", "Spot recurring subscriptions"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-white/60">✓</span> {f}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-white/50">Pulse Ledger © {new Date().getFullYear()}</p>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-4 dark:bg-night">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-coral text-lg text-white">⚡</div>
            <span className="font-display text-lg font-bold text-ink-900 dark:text-white">Pulse Ledger</span>
          </div>

          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">Create your account</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-white/50">Start tracking your finances for free</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-ink-700 dark:text-white/80">Email address</span>
              <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-ink-700 dark:text-white/80">Password</span>
              <Input type="password" placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-ink-700 dark:text-white/80">Confirm password</span>
              <Input type="password" placeholder="Repeat your password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required autoComplete="new-password" />
            </label>

            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full py-3" disabled={loading}>
              {loading ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500 dark:text-white/50">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-coral hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

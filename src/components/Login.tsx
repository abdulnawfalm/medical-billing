import { useState } from "react";
import { Activity, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { validateLogin, DEMO_CREDENTIALS, type User } from "./types/auth";

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (): void => {
    const user = validateLogin(email, password);
    if (user) {
      setError("");
      onLogin(user);
    } else {
      setError("Invalid email or password.");
    }
  };

  const fillDemo = (): void => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError("");
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-3">
            <Activity size={24} strokeWidth={2.25} />
          </div>
          <h1 className="text-xl font-bold text-slate-900">MedBill Pro</h1>
          <p className="text-sm text-slate-400">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="you@example.com"
                  className={`${inputClass} pl-9 pr-3`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="••••••••"
                  className={`${inputClass} pl-9 pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Sign in
            </button>
          </div>

          {/* Demo credentials */}
          <div className="mt-5 rounded-lg bg-slate-50 border border-slate-100 p-3 text-xs text-slate-500">
            <p className="font-medium text-slate-600 mb-1">Demo credentials</p>
            <p>
              Email: <span className="font-mono text-slate-700">{DEMO_CREDENTIALS.email}</span>
            </p>
            <p>
              Password: <span className="font-mono text-slate-700">{DEMO_CREDENTIALS.password}</span>
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 font-medium text-blue-600 hover:text-blue-700"
            >
              Fill demo credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
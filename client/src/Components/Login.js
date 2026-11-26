import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, User, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const Login = ({ onLoginSuccess }) => {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!employeeId.trim() || !password.trim()) {
      setError("Please enter both Employee ID and Password.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeeId: employeeId.trim().toUpperCase(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid Employee ID or Password.");
        setLoading(false);
        return;
      }

      localStorage.setItem("vorldx_user", JSON.stringify(data.employee));
      if (onLoginSuccess) {
        onLoginSuccess(data.employee);
      }
      navigate("/dashboard");
    } catch (err) {
      setError("Unable to connect to server. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (id) => {
    setEmployeeId(id);
    setPassword("1234");
    setError("");
  };

  return (
    <div className="relative min-h-screen bg-slate-950 flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-8">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-500/20 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 shadow-lg">
            <ShieldCheck className="w-7 h-7 text-indigo-300" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            VorldX Attendance Portal
          </h1>
          <p className="text-slate-300/80 text-sm mt-1">
            Sign in to access workforce attendance and operations
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-2xl bg-red-500/15 backdrop-blur-md border border-red-400/30 flex items-center gap-2.5 text-red-300 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-300/80 mb-2">
              Employee ID
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="e.g. EMP-101"
                className="w-full bg-white/[0.05] backdrop-blur-md border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-slate-400/60 focus:outline-none focus:border-indigo-400/70 focus:bg-white/[0.08] uppercase transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-300/80 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-white/[0.05] backdrop-blur-md border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-slate-400/60 focus:outline-none focus:border-indigo-400/70 focus:bg-white/[0.08] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600/90 to-indigo-500/90 hover:from-indigo-500 hover:to-cyan-500/90 border border-white/20 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-950/50 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{loading ? "Signing In..." : "Sign In"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-xs text-slate-400 text-center mb-3">
            Quick Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => fillDemoCredentials("EMP-101")}
              className="text-xs py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md text-slate-200 border border-white/15 transition cursor-pointer"
            >
              HR Admin (EMP-101)
            </button>
            <button
              type="button"
              onClick={() => fillDemoCredentials("EMP-102")}
              className="text-xs py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md text-slate-200 border border-white/15 transition cursor-pointer"
            >
              Employee (EMP-102)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
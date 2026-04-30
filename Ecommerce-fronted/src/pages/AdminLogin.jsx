import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const user = await login(form);
      if (user?.role === "admin") {
        showToast("Admin access granted", "success");
        navigate("/admin");
      } else if (user) {
        showToast("Access Denied: You do not have administrator privileges.", "error");
        navigate("/");
      }
    } catch (error) {
      showToast(error.message || "Login failed", "error");
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-lg rounded-[2.5rem] bg-slate-950 p-10 text-white shadow-2xl ring-1 ring-slate-800">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Admin Portal</p>
          <div className="rounded-full bg-slate-800 p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
        </div>
        
        <h1 className="text-4xl font-black tracking-tight text-white">Authorized<br/>Personnel Only</h1>
        <p className="mt-4 text-sm text-slate-400">Please sign in with your administrator credentials to access the master control panel.</p>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Admin Email</label>
            <input
              type="email"
              placeholder="admin@mystore.com"
              required
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none transition-all focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none transition-all focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10"
            />
          </div>
          
          <button type="submit" disabled={loading} className="mt-4 w-full rounded-full bg-amber-400 px-6 py-4 text-sm font-black text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300 shadow-lg shadow-amber-900/20">
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
        
        <div className="mt-8 border-t border-slate-800 pt-6 text-center">
          <Link to="/login" className="text-sm font-bold text-slate-400 transition-colors hover:text-white">
            ← Return to Customer Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await login(form);
    navigate(location.state?.from || "/");
  };

  return (
    <div className="mx-auto max-w-lg rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">Welcome back</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Login to your account</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
        <button type="submit" disabled={loading} className="w-full rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          New here? <Link to="/joinus" className="font-bold text-slate-950 hover:underline">Create an account</Link>
        </p>
        <p className="text-sm text-slate-600">
          <Link to="/admin-login" className="font-bold text-amber-600 hover:underline">Admin Login &rarr;</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const JoinUs = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await register(form);
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-600">Join Cartly</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Create your shopping account</h1>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <input
          placeholder="Username"
          required
          value={form.username}
          onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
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
        <select
          value={form.role}
          onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
        </select>
        <button type="submit" disabled={loading} className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white">
          {loading ? "Creating..." : "Register"}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-600">
        Already registered? <Link to="/login" className="font-bold text-slate-950">Login here</Link>
      </p>
    </div>
  );
};

export default JoinUs;

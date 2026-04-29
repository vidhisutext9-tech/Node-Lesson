import { useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useShop } from "../hooks/useShop";

const Profile = () => {
  const { user, updateProfile, loading } = useAuth();
  const { orders, cartCount, wishlistCount } = useShop();
  const [form, setForm] = useState({
    username: user?.username || "",
    email: user?.email || "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await updateProfile(form);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <aside className="rounded-[2rem] bg-slate-950 p-6 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-300">Account snapshot</p>
        <h1 className="mt-4 text-3xl font-black">{user?.username}</h1>
        <p className="mt-2 text-sm text-slate-300">{user?.email}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
            {user?.role}
          </span>
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
            {cartCount} cart items
          </span>
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
            {wishlistCount} saved
          </span>
        </div>
        <Link to="/orders" className="mt-8 inline-block rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950">
          View orders
        </Link>
      </aside>

      <div className="space-y-8">
        <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <SectionHeading eyebrow="Profile" title="Update account details" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Username</span>
              <input
                value={form.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Email</span>
              <input
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </label>
          </div>
          <button type="submit" disabled={loading} className="mt-6 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white">
            {loading ? "Saving..." : "Save changes"}
          </button>
        </form>

        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <SectionHeading eyebrow="Recent order" title="Latest order status" />
          {orders[0] ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
              <div>
                <p className="text-sm text-slate-500">Items: {orders[0].items?.length || 0}</p>
                <p className="mt-1 text-lg font-bold text-slate-950">Total: Rs {orders[0].totalbill}</p>
              </div>
              <StatusBadge status={orders[0].status} />
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-600">No orders placed yet.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";
import { useAuth } from "../hooks/useAuth";
import { formatCurrency, getProductImage } from "../utils/format";

const emptyForm = {
  name: "",
  description: "",
  stock: 0,
  price: 0,
  discount: 0,
  sku: "",
  images: "",
  brand: "",
  category: "",
};

// --- Premium SVG Icons ---
const IconDashboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
);
const IconBox = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
);
const IconCart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
);
const IconUsers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);
const IconFileText = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><line x1="10" x2="8" y1="9" y2="9" /></svg>
);
const IconPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y1="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
);

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { products, orders, adminUsers, saveProduct, deleteProduct, updateOrderStatus, deleteUser, updateUserRole, busy } = useShop();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Product Form State
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [isEditingProduct, setIsEditingProduct] = useState(false);

  const totalRevenue = useMemo(() => orders.reduce((sum, o) => sum + Number(o.totalbill || 0), 0), [orders]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      stock: product.stock,
      price: product.price,
      discount: product.discount,
      sku: product.sku,
      images: product.images?.join(", "),
      brand: product.brand,
      category: product.category,
    });
    setIsEditingProduct(true);
  };

  const handleAddNew = () => {
    setEditingId("");
    setForm(emptyForm);
    setIsEditingProduct(true);
  };

  const handleCancelEdit = () => {
    setEditingId("");
    setForm(emptyForm);
    setIsEditingProduct(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await saveProduct(
      {
        ...form,
        stock: Number(form.stock),
        price: Number(form.price),
        discount: Number(form.discount),
        images: form.images.split(",").map((item) => item.trim()).filter(Boolean),
      },
      editingId || undefined,
    );
    handleCancelEdit();
  };

  const TABS = [
    { id: "dashboard", label: "Overview", icon: <IconDashboard /> },
    { id: "products", label: "Inventory", icon: <IconBox /> },
    { id: "orders", label: "Sales", icon: <IconCart /> },
    { id: "users", label: "Users", icon: <IconUsers /> },
    { id: "pages", label: "Design CMS", icon: <IconFileText /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* --- ADMIN TOP NAVBAR (SAME AS CUSTOMER UI) --- */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-4">
            <div
              onClick={() => navigate("/")}
              className="cursor-pointer text-2xl font-black tracking-tight text-slate-950"
            >
              Cartly
            </div>
            <div className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-amber-700">
              Admin Portal
            </div>
          </div>

          <div className="relative flex items-center gap-4">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-4 text-left outline-none"
            >
              <div className="hidden flex-col items-end sm:flex">
                <p className="text-sm font-black text-slate-950 uppercase">{user?.username || "Administrator"}</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Active Session</p>
              </div>
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-950 font-black text-white text-xs shadow-lg ring-4 ring-white transition-all hover:ring-slate-100">
                {user?.username?.charAt(0).toUpperCase() || "A"}
              </div>
            </button>

            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                <div className="absolute right-0 top-14 z-20 w-56 animate-in fade-in zoom-in-95 duration-200 overflow-hidden rounded-[1.5rem] bg-white p-2 shadow-2xl ring-1 ring-slate-200">
                  <div className="px-4 py-3 border-b border-slate-50 mb-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Account</p>
                    <p className="text-xs font-bold text-slate-900 truncate">{user?.email}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate("/profile");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-xs font-bold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-950"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    My Profile
                  </button>
                  <button 
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-xs font-bold text-rose-500 transition-all hover:bg-rose-50"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-8">
        <div className="mb-10">
          <SectionHeading
            eyebrow="System Administration"
            title="Management Dashboard"
            description="Enterprise-grade control over your products, users, and storefront performance."
          />
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* --- ULTRA MODERN SIDEBAR --- */}
          <aside className="w-full shrink-0 lg:w-[280px]">
            <div className="sticky top-24 space-y-6">
              <div className="overflow-hidden rounded-[2.5rem] bg-slate-950 p-4 shadow-2xl shadow-slate-200 ring-1 ring-white/10">
                <div className="mb-4 px-6 pt-6">
                  <h2 className="text-xl font-black tracking-tight text-white">Console</h2>
                </div>
                <nav className="space-y-1.5 p-2">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsEditingProduct(false);
                      }}
                      className={`group relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-bold transition-all ${activeTab === tab.id
                          ? "bg-white text-slate-950 shadow-lg"
                          : "text-slate-400 hover:bg-slate-900 hover:text-white"
                        }`}
                    >
                      <span className={`${activeTab === tab.id ? "text-amber-500" : "text-slate-500 group-hover:text-white"}`}>
                        {tab.icon}
                      </span>
                      {tab.label}
                      {activeTab === tab.id && (
                        <span className="absolute right-4 h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                      )}
                    </button>
                  ))}

                  <div className="my-4 h-px bg-slate-800/50 mx-4"></div>

                  <button
                    onClick={() => {
                      if (window.confirm("Confirm sign out from administrative session?")) {
                        logout();
                        navigate("/");
                      }
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-bold text-rose-400 transition-colors hover:bg-rose-500/10 hover:text-rose-300"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>
                    Sign Out
                  </button>
                </nav>
              </div>

              {/* Quick Info Card */}
              <div className="rounded-[2.5rem] bg-amber-400 p-8 text-slate-950 shadow-xl shadow-amber-100">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-800/60">New Feature</p>
                <h4 className="mt-2 text-lg font-black leading-tight">AI Product Descriptions</h4>
                <p className="mt-2 text-sm text-slate-900/70 leading-relaxed">Automatically generate SEO optimized text for your products.</p>
                <button className="mt-6 w-full rounded-2xl bg-slate-950 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-slate-800">Learn More</button>
              </div>
            </div>
          </aside>

          {/* --- MAIN DASHBOARD CONTENT --- */}
          <main className="flex-1">
            <div className="rounded-[3rem] bg-white p-6 shadow-xl shadow-slate-100 ring-1 ring-slate-200/60 md:p-12">

              {/* --- DASHBOARD TAB --- */}
              {activeTab === "dashboard" && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-500">
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      { label: "Gross Volume", value: formatCurrency(totalRevenue), trend: "+12.5%", color: "amber" },
                      { label: "Successful Sales", value: orders.length, trend: "+4.2%", color: "emerald" },
                      { label: "Total Inventory", value: products.length, trend: "Stable", color: "blue" },
                      { label: "User Base", value: adminUsers.length, trend: "+2 new", color: "slate" },
                    ].map((stat, i) => (
                      <div key={i} className="group relative overflow-hidden rounded-[2rem] bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 hover:ring-1 hover:ring-slate-200">
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{stat.label}</p>
                        <p className="mt-3 text-3xl font-black tracking-tight text-slate-900">{stat.value}</p>
                        <div className="mt-4 flex items-center gap-2">
                          <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-emerald-600' : 'text-slate-500'}`}>{stat.trend}</span>
                          <span className="text-[10px] font-medium text-slate-400">vs last month</span>
                        </div>
                        <div className={`absolute -right-2 -top-2 h-16 w-16 rounded-full bg-${stat.color}-500/5 blur-2xl group-hover:bg-${stat.color}-500/10`}></div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
                    <section className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-black text-slate-950">Recent Transactions</h3>
                        <button className="text-sm font-bold text-amber-600 hover:underline">View All &rarr;</button>
                      </div>
                      <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-slate-50/50 text-xs font-black uppercase tracking-widest text-slate-400">
                            <tr>
                              <th className="px-8 py-5">Order ID</th>
                              <th className="px-8 py-5">Amount</th>
                              <th className="px-8 py-5">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {orders.slice(0, 6).map((order, i) => (
                              <tr key={order._id || i} className="group hover:bg-slate-50/50">
                                <td className="px-8 py-5 font-mono text-xs font-bold text-slate-400 group-hover:text-slate-900">#{order._id?.slice(-8) || i}</td>
                                <td className="px-8 py-5 font-black text-slate-900">{formatCurrency(order.totalbill)}</td>
                                <td className="px-8 py-5">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                                    {order.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    <section className="space-y-6">
                      <h3 className="text-xl font-black text-slate-950">System Logs</h3>
                      <div className="space-y-4">
                        {[
                          { title: "Price Update", desc: "Nike Air Jordan updated by Admin", time: "2m ago" },
                          { title: "New Order", desc: "Customer #4292 placed an order", time: "15m ago" },
                          { title: "Stock Alert", desc: "MacBook Pro is running low", time: "1h ago" },
                        ].map((log, i) => (
                          <div key={i} className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5">
                            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]"></div>
                            <div className="flex-1">
                              <p className="text-sm font-black text-slate-900">{log.title}</p>
                              <p className="text-xs text-slate-500">{log.desc}</p>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400">{log.time}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              )}

              {/* --- INVENTORY TAB --- */}
              {activeTab === "products" && !isEditingProduct && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-6 duration-500">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-3xl font-black tracking-tight text-slate-950">Inventory Control</h3>
                      <p className="mt-1 text-sm text-slate-500">Managing {products.length} items across all categories.</p>
                    </div>
                    <button onClick={handleAddNew} className="flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white shadow-lg shadow-slate-200 transition-all hover:scale-105 hover:bg-slate-800 active:scale-95">
                      <IconPlus />
                      Add New Product
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-[2.5rem] border border-slate-100">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <tr>
                          <th className="px-8 py-6">Product Details</th>
                          <th className="px-8 py-6">Category</th>
                          <th className="px-8 py-6">Price</th>
                          <th className="px-8 py-6">Status</th>
                          <th className="px-8 py-6 text-right">Management</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {products.map((product) => (
                          <tr key={product._id} className="group transition-colors hover:bg-slate-50/50">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                <div className="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                                  <img src={getProductImage(product)} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                                </div>
                                <div>
                                  <p className="font-black text-slate-900 leading-tight">{product.name}</p>
                                  <p className="mt-0.5 text-xs font-bold text-slate-400 uppercase tracking-tighter">{product.brand}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 uppercase">{product.category}</span>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-base font-black text-slate-900">{formatCurrency(product.price)}</p>
                              {product.discount > 0 && <p className="text-[10px] font-bold text-rose-500 italic">-{product.discount}% OFF</p>}
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-2">
                                <div className={`h-1.5 w-1.5 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-rose-500'}`}></div>
                                <span className="text-xs font-black text-slate-700">{product.stock} Units</span>
                              </div>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => handleEdit(product)} className="rounded-xl bg-amber-50 p-2 text-amber-600 transition-colors hover:bg-amber-600 hover:text-white">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                </button>
                                <button onClick={() => deleteProduct(product._id)} className="rounded-xl bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* --- ADVANCED PRODUCT FORM --- */}
              {activeTab === "products" && isEditingProduct && (
                <div className="mx-auto max-w-3xl animate-in zoom-in-95 duration-300">
                  <div className="mb-10 flex items-center justify-between">
                    <div>
                      <h3 className="text-3xl font-black tracking-tight text-slate-950">{editingId ? "Edit Resource" : "Register Product"}</h3>
                      <p className="mt-1 text-sm text-slate-500">Filling out all details ensures better search visibility for customers.</p>
                    </div>
                    <button onClick={handleCancelEdit} className="rounded-full bg-slate-100 p-2 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-900">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-6 md:grid-cols-2">
                    {[
                      ["name", "Commercial Name", "text", true],
                      ["brand", "Manufacturer", "text", false],
                      ["category", "Department", "text", false],
                      ["sku", "Internal SKU / Part Number", "text", false],
                      ["price", "Base Price (₹)", "number", false],
                      ["discount", "Applied Discount (%)", "number", false],
                      ["stock", "Inventory Level", "number", false],
                      ["images", "Media Gallery (Comma separated URLs)", "text", true],
                    ].map(([name, label, type, full]) => (
                      <div key={name} className={`${full ? "md:col-span-2" : ""}`}>
                        <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-500">{label}</label>
                        <input
                          type={type}
                          name={name}
                          value={form[name]}
                          onChange={handleChange}
                          required
                          className="w-full rounded-[1.25rem] border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-950 outline-none transition-all focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-400/5"
                        />
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-500">Marketing Description</label>
                      <textarea
                        name="description"
                        rows="5"
                        value={form.description}
                        onChange={handleChange}
                        required
                        className="w-full rounded-[1.25rem] border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-950 outline-none transition-all focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-400/5"
                      />
                    </div>
                    <div className="pt-4 md:col-span-2">
                      <button type="submit" disabled={busy} className="group relative w-full overflow-hidden rounded-full bg-slate-950 py-5 text-sm font-black text-white shadow-2xl transition-all hover:-translate-y-1 active:scale-95">
                        <span className="relative z-10">{busy ? "COMMITTING CHANGES..." : editingId ? "SAVE UPDATES" : "PUBLISH TO STOREFRONT"}</span>
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-amber-400 to-amber-500 transition-transform group-hover:translate-x-0"></div>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* --- SALES / ORDERS TAB --- */}
              {activeTab === "orders" && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-6 duration-500">
                  <h3 className="text-3xl font-black tracking-tight text-slate-950">Sales Analytics</h3>
                  <div className="overflow-hidden rounded-[2.5rem] border border-slate-100">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <tr>
                          <th className="px-8 py-6">Ref</th>
                          <th className="px-8 py-6">Customer</th>
                          <th className="px-8 py-6">Revenue</th>
                          <th className="px-8 py-6">Status Management</th>
                          <th className="px-8 py-6">Fulfillment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.length ? (
                          orders.map((order, i) => (
                            <tr key={order._id || i} className="group hover:bg-slate-50/50">
                              <td className="px-8 py-6 font-mono text-xs font-bold text-slate-400 group-hover:text-slate-900">TXN-{order._id?.slice(-8).toUpperCase() || i}</td>
                              <td className="px-8 py-6">
                                <p className="font-black text-slate-900 uppercase tracking-tighter">{order.userId?.username || order.shippingAddress?.fullName || "Guest Customer"}</p>
                                <p className="text-[10px] font-bold text-slate-400">{order.userId?.email || "No Email Provided"}</p>
                              </td>
                              <td className="px-8 py-6 text-base font-black text-slate-950">{formatCurrency(order.totalbill)}</td>
                              <td className="px-8 py-6">
                                <div className="flex items-center gap-3">
                                  <select
                                    value={order.status}
                                    onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                    className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest outline-none transition-all ring-1 ${order.status === 'complete' ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' :
                                        order.status === 'dispatch' ? 'bg-blue-50 text-blue-700 ring-blue-200' :
                                          order.status === 'pending' ? 'bg-amber-50 text-amber-700 ring-amber-200' :
                                            'bg-slate-50 text-slate-700 ring-slate-200'
                                      }`}
                                  >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="dispatch">Dispatch</option>
                                    <option value="complete">Complete</option>
                                    <option value="cancel">Cancel</option>
                                  </select>
                                  {busy && <div className="h-2 w-2 animate-ping rounded-full bg-amber-500"></div>}
                                </div>
                              </td>
                              <td className="px-8 py-6">
                                <p className="text-xs font-bold text-slate-500">{order.items?.length || 0} Products Included</p>
                                <p className="text-[10px] font-medium text-slate-400 italic capitalize">{order.shippingAddress?.city || "Direct Sale"}</p>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr><td colSpan="5" className="px-8 py-20 text-center text-slate-400 font-bold">Waiting for your first organic sale...</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* --- USERS TAB --- */}
              {activeTab === "users" && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-6 duration-500">
                  <h3 className="text-3xl font-black tracking-tight text-slate-950">Identity Management</h3>
                  <div className="overflow-hidden rounded-[2.5rem] border border-slate-100">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <tr>
                          <th className="px-8 py-6">ID</th>
                          <th className="px-8 py-6">Profile</th>
                          <th className="px-8 py-6">Contact</th>
                          <th className="px-8 py-6">Authorization</th>
                          <th className="px-8 py-6 text-right">Management</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {adminUsers.map((user) => (
                          <tr key={user._id} className="group hover:bg-slate-50/50">
                            <td className="px-8 py-6 font-mono text-xs text-slate-400">{user._id.slice(-8)}</td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-amber-500 font-black text-slate-950 text-xs shadow-lg shadow-amber-100">
                                  {user.username.charAt(0).toUpperCase()}
                                </div>
                                <p className="font-black text-slate-900 uppercase tracking-tighter">{user.username}</p>
                              </div>
                            </td>
                            <td className="px-8 py-6 font-bold text-slate-500">{user.email}</td>
                            <td className="px-8 py-6">
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-100 text-slate-600'}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => {
                                    const newRole = window.prompt("Enter new role (user, admin, manager):", user.role);
                                    if (newRole && newRole !== user.role) updateUserRole(user._id, newRole);
                                  }}
                                  className="rounded-xl bg-amber-50 p-2 text-amber-600 transition-colors hover:bg-amber-600 hover:text-white"
                                >
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                </button>
                                <button
                                  onClick={() => {
                                    if (window.confirm(`Are you sure you want to delete user ${user.username}?`)) deleteUser(user._id);
                                  }}
                                  className="rounded-xl bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
                                >
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* --- DESIGN CMS TAB --- */}
              {activeTab === "pages" && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-6 duration-500">
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-black tracking-tight text-slate-950">Storefront Design</h3>
                    <button className="rounded-xl bg-slate-950 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-xl">Live Preview</button>
                  </div>

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="group rounded-[2.5rem] bg-slate-50 p-10 transition-all hover:bg-white hover:shadow-2xl hover:ring-1 hover:ring-slate-200">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600"><IconDashboard /></div>
                        <h4 className="text-lg font-black text-slate-900">Home Experience</h4>
                      </div>
                      <div className="space-y-5">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hero Headline</label>
                          <input defaultValue="Discover Quality Products" className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-950 outline-none focus:border-amber-400" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Supporting Narrative</label>
                          <textarea defaultValue="Shop the best brands with exclusive discounts." rows="3" className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-950 outline-none focus:border-amber-400" />
                        </div>
                        <button className="w-full rounded-[1.25rem] bg-amber-400 py-4 text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg shadow-amber-100 transition-transform active:scale-95">Save Layout</button>
                      </div>
                    </div>

                    <div className="group rounded-[2.5rem] bg-slate-50 p-10 transition-all hover:bg-white hover:shadow-2xl hover:ring-1 hover:ring-slate-200">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600"><IconUsers /></div>
                        <h4 className="text-lg font-black text-slate-900">About Narrative</h4>
                      </div>
                      <div className="space-y-5">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Core Mission</label>
                          <textarea defaultValue="To provide the best e-commerce experience globally." rows="3" className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-950 outline-none focus:border-amber-400" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Contact Node</label>
                          <input defaultValue="support@mystore.com" className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-950 outline-none focus:border-amber-400" />
                        </div>
                        <button className="w-full rounded-[1.25rem] bg-slate-950 py-4 text-xs font-black uppercase tracking-widest text-white shadow-lg transition-transform active:scale-95">Save Narrative</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Admin;

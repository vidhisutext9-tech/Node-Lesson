import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";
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

// --- SVG Icons ---
const IconDashboard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);
const IconBox = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
);
const IconCart = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
);
const IconUsers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const IconFileText = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
);

const Admin = () => {
  const { products, orders, adminUsers, saveProduct, deleteProduct, busy } = useShop();
  const [activeTab, setActiveTab] = useState("dashboard");
  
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
    { id: "dashboard", label: "Dashboard", icon: <IconDashboard /> },
    { id: "products", label: "Products", icon: <IconBox /> },
    { id: "orders", label: "Orders", icon: <IconCart /> },
    { id: "users", label: "Customers", icon: <IconUsers /> },
    { id: "pages", label: "Pages CMS", icon: <IconFileText /> },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Admin panel" title="Master Control Dashboard" description="Manage all aspects of your store from one secure location." />

      <div className="flex min-h-[70vh] flex-col gap-6 lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full shrink-0 overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-xl lg:w-64">
          <div className="p-6">
            <h2 className="mb-6 px-4 text-xs font-bold uppercase tracking-widest text-slate-400">Main Menu</h2>
            <nav className="flex flex-col gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsEditingProduct(false);
                  }}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    activeTab === tab.id ? "bg-white text-slate-950" : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200">
          <div className="h-full overflow-y-auto p-6 md:p-10">
            
            {/* --- DASHBOARD TAB --- */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-slate-950">Overview</h3>
                </div>
                
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-sm font-bold uppercase text-slate-500">Total Revenue</p>
                    <p className="mt-2 text-3xl font-black text-slate-950">{formatCurrency(totalRevenue)}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-sm font-bold uppercase text-slate-500">Total Orders</p>
                    <p className="mt-2 text-3xl font-black text-slate-950">{orders.length}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-sm font-bold uppercase text-slate-500">Products</p>
                    <p className="mt-2 text-3xl font-black text-slate-950">{products.length}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                    <p className="text-sm font-bold uppercase text-slate-500">Customers</p>
                    <p className="mt-2 text-3xl font-black text-slate-950">{adminUsers.length}</p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-4 text-lg font-bold text-slate-950">Recent Orders</h4>
                  <div className="overflow-x-auto rounded-2xl border border-slate-100">
                    <table className="w-full text-left text-sm text-slate-600">
                      <thead className="bg-slate-50 font-bold text-slate-900">
                        <tr>
                          <th className="px-6 py-4">Order ID</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.slice(0, 5).map((order, i) => (
                          <tr key={order._id || i}>
                            <td className="px-6 py-4 font-medium text-slate-900">#{order._id?.slice(-6) || i}</td>
                            <td className="px-6 py-4">{formatCurrency(order.totalbill)}</td>
                            <td className="px-6 py-4">
                              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700">{order.status}</span>
                            </td>
                          </tr>
                        ))}
                        {!orders.length && <tr><td colSpan="3" className="px-6 py-4 text-center">No recent orders</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* --- PRODUCTS TAB --- */}
            {activeTab === "products" && !isEditingProduct && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-2xl font-black text-slate-950">Product Catalog</h3>
                  <button onClick={handleAddNew} className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105">
                    + Add New Product
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 font-bold text-slate-900">
                      <tr>
                        <th className="px-4 py-4">Item</th>
                        <th className="px-4 py-4">Category</th>
                        <th className="px-4 py-4">Price</th>
                        <th className="px-4 py-4">Stock</th>
                        <th className="px-4 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((product) => (
                        <tr key={product._id} className="transition-colors hover:bg-slate-50/50">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <img src={getProductImage(product)} alt="" className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200" />
                              <div>
                                <p className="font-bold text-slate-900">{product.name}</p>
                                <p className="text-xs text-slate-400">{product.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">{product.category}</td>
                          <td className="px-4 py-4 font-medium text-slate-900">{formatCurrency(product.price)}</td>
                          <td className="px-4 py-4">
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${product.stock > 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                              {product.stock} in stock
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button onClick={() => handleEdit(product)} className="mr-3 font-bold text-blue-600 hover:text-blue-800">Edit</button>
                            <button onClick={() => deleteProduct(product._id)} className="font-bold text-rose-600 hover:text-rose-800">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* --- ADD/EDIT PRODUCT FORM --- */}
            {activeTab === "products" && isEditingProduct && (
              <div className="mx-auto max-w-2xl space-y-6 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-slate-950">{editingId ? "Edit Product" : "Create New Product"}</h3>
                  <button onClick={handleCancelEdit} className="text-sm font-bold text-slate-500 hover:text-slate-800">Cancel</button>
                </div>
                
                <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
                  {[
                    ["name", "Product Name", "text"],
                    ["brand", "Brand", "text"],
                    ["category", "Category", "text"],
                    ["sku", "SKU", "text"],
                    ["price", "Price (₹)", "number"],
                    ["discount", "Discount (%)", "number"],
                    ["stock", "Stock Quantity", "number"],
                    ["images", "Image URLs (comma separated)", "text"],
                  ].map(([name, label, type]) => (
                    <label key={name} className={`space-y-1 text-sm font-bold text-slate-700 ${name === "images" || name === "name" ? "md:col-span-2" : ""}`}>
                      <span>{label}</span>
                      <input
                        type={type}
                        name={name}
                        value={form[name]}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-colors focus:border-slate-900 focus:bg-white"
                      />
                    </label>
                  ))}
                  <label className="space-y-1 text-sm font-bold text-slate-700 md:col-span-2">
                    <span>Description</span>
                    <textarea
                      name="description"
                      rows="4"
                      value={form.description}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-colors focus:border-slate-900 focus:bg-white"
                    />
                  </label>
                  <div className="flex gap-4 md:col-span-2">
                    <button type="submit" disabled={busy} className="flex-1 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                      {busy ? "Saving..." : editingId ? "Update Product" : "Publish Product"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* --- ORDERS TAB --- */}
            {activeTab === "orders" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-2xl font-black text-slate-950">Order Management</h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 font-bold text-slate-900">
                      <tr>
                        <th className="px-6 py-4">Order ID</th>
                        <th className="px-6 py-4">Total Bill</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Items</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.length ? (
                        orders.map((order, i) => (
                          <tr key={order._id || i}>
                            <td className="px-6 py-4 font-medium text-slate-900">#{order._id?.slice(-8) || i}</td>
                            <td className="px-6 py-4 font-bold">{formatCurrency(order.totalbill)}</td>
                            <td className="px-6 py-4">
                              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">{order.status}</span>
                            </td>
                            <td className="px-6 py-4">{order.items?.length || 0} items</td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="4" className="px-6 py-8 text-center">No orders found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* --- CUSTOMERS TAB --- */}
            {activeTab === "users" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-2xl font-black text-slate-950">Customer Login Data</h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 font-bold text-slate-900">
                      <tr>
                        <th className="px-6 py-4">User ID</th>
                        <th className="px-6 py-4">Username</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {adminUsers.length ? (
                        adminUsers.map((user) => (
                          <tr key={user._id}>
                            <td className="px-6 py-4 font-mono text-xs text-slate-400">{user._id.slice(-6)}</td>
                            <td className="px-6 py-4 font-bold text-slate-900">{user.username}</td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4">
                              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'}`}>
                                {user.role}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="4" className="px-6 py-8 text-center">Only admins can view this list.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* --- PAGES CMS TAB --- */}
            {activeTab === "pages" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-2xl font-black text-slate-950">Pages Content Management</h3>
                <p className="text-sm text-slate-500">Edit text and configurations for your website's static pages.</p>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 p-6">
                    <h4 className="mb-4 font-bold text-slate-900">Home Page Settings</h4>
                    <div className="space-y-4">
                      <label className="block space-y-1 text-sm font-medium text-slate-700">
                        <span>Hero Headline</span>
                        <input defaultValue="Discover Quality Products" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none" />
                      </label>
                      <label className="block space-y-1 text-sm font-medium text-slate-700">
                        <span>Hero Subtext</span>
                        <textarea defaultValue="Shop the best brands with exclusive discounts." rows="2" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none" />
                      </label>
                      <button className="w-full rounded-xl bg-slate-900 py-2.5 font-bold text-white transition-colors hover:bg-slate-800">Save Home Page</button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 p-6">
                    <h4 className="mb-4 font-bold text-slate-900">About Page Settings</h4>
                    <div className="space-y-4">
                      <label className="block space-y-1 text-sm font-medium text-slate-700">
                        <span>Company Mission</span>
                        <textarea defaultValue="To provide the best e-commerce experience globally." rows="2" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none" />
                      </label>
                      <label className="block space-y-1 text-sm font-medium text-slate-700">
                        <span>Contact Email</span>
                        <input defaultValue="support@mystore.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none" />
                      </label>
                      <button className="w-full rounded-xl bg-slate-900 py-2.5 font-bold text-white transition-colors hover:bg-slate-800">Save About Page</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;

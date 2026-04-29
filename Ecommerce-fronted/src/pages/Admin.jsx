import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";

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

const Admin = () => {
  const { products, orders, adminUsers, saveProduct, deleteProduct, busy } = useShop();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");

  const orderedProducts = useMemo(() => [...products].slice(0, 8), [products]);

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
    setForm(emptyForm);
    setEditingId("");
  };

  return (
    <div className="space-y-8">
      <SectionHeading eyebrow="Admin panel" title="Manage products and monitor activity" />

      <div className="grid gap-8 xl:grid-cols-[1fr_1fr]">
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:grid-cols-2">
          {[
            ["name", "Name"],
            ["brand", "Brand"],
            ["category", "Category"],
            ["sku", "SKU"],
            ["price", "Price"],
            ["discount", "Discount"],
            ["stock", "Stock"],
            ["images", "Image URLs"],
          ].map(([name, label]) => (
            <label key={name} className={`space-y-2 text-sm font-medium text-slate-700 ${name === "images" ? "md:col-span-2" : ""}`}>
              <span>{label}</span>
              <input
                name={name}
                value={form[name]}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </label>
          ))}
          <label className="space-y-2 text-sm font-medium text-slate-700 md:col-span-2">
            <span>Description</span>
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
            />
          </label>
          <button type="submit" disabled={busy} className="rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white md:col-span-2">
            {busy ? "Saving..." : editingId ? "Update product" : "Add product"}
          </button>
        </form>

        <div className="space-y-4 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-black text-slate-950">Manage existing products</h3>
          {orderedProducts.map((product) => (
            <div key={product._id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-4">
              <div>
                <p className="font-bold text-slate-900">{product.name}</p>
                <p className="text-sm text-slate-500">{product.category}</p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => handleEdit(product)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">
                  Update
                </button>
                <button type="button" onClick={() => deleteProduct(product._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-black text-slate-950">Recent orders</h3>
          <div className="mt-5 space-y-3">
            {orders.length ? (
              orders.map((order, index) => (
                <div key={`${order._id || "order"}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
                  Order #{index + 1} | Total Rs {order.totalbill} | Status {order.status}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No order data yet.</p>
            )}
          </div>
        </section>

        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-black text-slate-950">Users</h3>
          <div className="mt-5 space-y-3">
            {adminUsers.length ? (
              adminUsers.map((entry) => (
                <div key={entry._id} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
                  {entry.username} | {entry.email} | {entry.role}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">Admin user list will appear for admin accounts.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Admin;

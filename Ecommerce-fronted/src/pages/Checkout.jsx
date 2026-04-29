import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";
import { formatCurrency } from "../utils/format";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, placeOrder, busy } = useShop();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const order = await placeOrder(form);
    if (order) {
      navigate("/order-confirmation", { state: { order, address: form } });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <SectionHeading eyebrow="Checkout" title="Shipping details" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["fullName", "Full name"],
            ["phone", "Phone number"],
            ["city", "City"],
            ["pincode", "Pincode"],
          ].map(([name, label]) => (
            <label key={name} className="space-y-2 text-sm font-medium text-slate-700">
              <span>{label}</span>
              <input
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </label>
          ))}
        </div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          <span>Address</span>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            rows="4"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={!cart.length || busy}
          className="rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {busy ? "Placing order..." : "Place order"}
        </button>
      </form>

      <aside className="rounded-[2rem] bg-amber-400 p-6 text-slate-950">
        <p className="text-sm font-bold uppercase tracking-[0.18em]">Summary</p>
        <div className="mt-5 space-y-3 text-sm">
          {cart.map((item) => (
            <div key={item.product._id} className="flex justify-between gap-3">
              <span>{item.product.name} x {item.quantity}</span>
              <span>{formatCurrency(item.quantity * (item.product.discount ? item.product.price - Math.round((item.product.price * item.product.discount) / 100) : item.product.price))}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-slate-900/10 pt-6 text-lg font-black">
          Total: {formatCurrency(cartTotal)}
        </div>
      </aside>
    </div>
  );
};

export default Checkout;

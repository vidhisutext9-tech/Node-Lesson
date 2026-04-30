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
    paymentMethod: "cod",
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
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-400/5 transition-all"
          />
        </label>

        <div className="space-y-4">
          <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">Payment Method</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { id: "cod", label: "Cash on Delivery", icon: "💵" },
              { id: "online", label: "Online Payment", icon: "💳" },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setForm(c => ({ ...c, paymentMethod: method.id }))}
                className={`flex items-center gap-3 rounded-2xl border p-4 transition-all ${
                  form.paymentMethod === method.id 
                  ? "border-amber-400 bg-amber-50 ring-4 ring-amber-400/10" 
                  : "border-slate-100 bg-slate-50 hover:border-slate-200"
                }`}
              >
                <span className="text-xl">{method.icon}</span>
                <span className={`text-sm font-bold ${form.paymentMethod === method.id ? "text-amber-900" : "text-slate-600"}`}>
                  {method.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {form.paymentMethod === "online" && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500 space-y-6 rounded-[2rem] bg-slate-50 p-8 ring-1 ring-slate-200">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex items-center gap-4">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png" alt="GPay" className="h-6 opacity-80" />
                <div className="h-4 w-px bg-slate-300"></div>
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/2560px-Paytm_Logo_%28standalone%29.svg.png" alt="Paytm" className="h-4 opacity-80" />
              </div>
              <h4 className="text-lg font-black text-slate-900">Scan to Pay</h4>
              <p className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-widest">Complete your payment of {formatCurrency(cartTotal)}</p>
            </div>

            <div className="flex justify-center">
              <div className="relative rounded-[2rem] bg-white p-4 shadow-2xl shadow-slate-200 ring-1 ring-slate-100">
                <img 
                  src="/payment_qr.png" 
                  alt="Payment QR Code" 
                  className="h-48 w-48 object-contain"
                />
                <div className="absolute -bottom-2 -right-2 rounded-full bg-amber-400 p-2 shadow-lg ring-4 ring-white">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-950"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-amber-700">Instructions</p>
                <p className="mt-1 text-xs font-bold text-amber-900 leading-relaxed">
                  1. Open GPay or Paytm on your phone.<br/>
                  2. Scan the QR code above.<br/>
                  3. Enter the amount: <span className="text-sm font-black">{formatCurrency(cartTotal)}</span><br/>
                  4. After payment, click "Place order" below.
                </p>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!cart.length || busy}
          className="w-full rounded-full bg-slate-950 py-5 text-sm font-black text-white shadow-2xl transition-all hover:-translate-y-1 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {busy ? "COMMITTING ORDER..." : form.paymentMethod === "online" ? "I HAVE PAID - PLACE ORDER" : "CONFIRM & PLACE ORDER"}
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

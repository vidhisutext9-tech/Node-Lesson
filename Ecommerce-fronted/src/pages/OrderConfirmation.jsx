import { Link, useLocation } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { formatCurrency } from "../utils/format";

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;
  const address = location.state?.address;

  if (!order) {
    return (
      <div className="rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200">
        <SectionHeading eyebrow="Order" title="No recent order to show" />
        <Link to="/orders" className="mt-6 inline-block rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
          View order history
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <SectionHeading eyebrow="Success" title="Your order has been placed" description="We pushed the order through your backend and saved the result for account history." />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-slate-50 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Order status</p>
          <div className="mt-3">
            <StatusBadge status={order.status} />
          </div>
          <p className="mt-6 text-sm text-slate-600">Order total</p>
          <p className="text-3xl font-black text-slate-950">{formatCurrency(order.totalbill)}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Deliver to</p>
          <p className="mt-3 text-sm text-slate-700">{address?.fullName}</p>
          <p className="text-sm text-slate-700">{address?.phone}</p>
          <p className="mt-2 text-sm text-slate-700">{address?.address}</p>
          <p className="text-sm text-slate-700">{address?.city} - {address?.pincode}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/orders" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
          View orders
        </Link>
        <Link to="/products" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700">
          Continue shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;

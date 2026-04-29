import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { useShop } from "../hooks/useShop";
import { formatCurrency } from "../utils/format";

const OrderHistory = () => {
  const { orders } = useShop();

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Orders" title="Order history" description="The current backend returns one or more orders for the signed-in user, and we normalize that response here." />
      {orders.length ? (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <article key={`${order._id || "order"}-${index}`} className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Order #{index + 1}</p>
                  <p className="mt-1 text-2xl font-black text-slate-950">{formatCurrency(order.totalbill)}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <div className="mt-5 grid gap-3">
                {(order.items || []).map((item, itemIndex) => (
                  <div key={`${item.productId}-${itemIndex}`} className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    <span>Product ID: {item.productId}</span>
                    <span>Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] bg-white p-8 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">
          No orders yet.
        </div>
      )}
    </div>
  );
};

export default OrderHistory;

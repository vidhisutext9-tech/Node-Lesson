import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import QuantitySelector from "../components/QuantitySelector";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";
import { formatCurrency, getDiscountedPrice, getProductImage } from "../utils/format";

const Cart = () => {
  const { cart, cartTotal, updateCartQuantity, removeFromCart } = useShop();

  if (!cart.length) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add products from the catalog and they will show up here with live quantity controls."
        action={
          <Link to="/products" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
            Start shopping
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        <SectionHeading eyebrow="Cart" title="Review your selected products" />
        {cart.map(({ product, quantity }) => (
          <article key={product._id} className="grid gap-4 rounded-[1.75rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 md:grid-cols-[120px_1fr_auto] md:items-center">
            <img src={getProductImage(product)} alt={product.name} className="h-28 w-full rounded-2xl object-cover md:w-28" />
            <div>
              <h3 className="text-xl font-bold text-slate-950">{product.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{product.brand}</p>
              <p className="mt-3 text-lg font-black text-slate-950">{formatCurrency(getDiscountedPrice(product))}</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <QuantitySelector
                value={quantity}
                onChange={(next) => updateCartQuantity(product._id, next)}
                max={Math.max(1, Number(product.stock) || 1)}
              />
              <button type="button" onClick={() => removeFromCart(product._id)} className="text-sm font-bold text-rose-600">
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-300">Order summary</p>
        <div className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between">
            <span>Items total</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{formatCurrency(cartTotal > 3000 ? 0 : 199)}</span>
          </div>
        </div>
        <div className="mt-6 flex justify-between border-t border-white/10 pt-6 text-lg font-black">
          <span>Total</span>
          <span>{formatCurrency(cartTotal > 3000 ? cartTotal : cartTotal + 199)}</span>
        </div>
        <Link to="/checkout" className="mt-8 block rounded-full bg-amber-400 px-5 py-3 text-center text-sm font-bold text-slate-950">
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
};

export default Cart;

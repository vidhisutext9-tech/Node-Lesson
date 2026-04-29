import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import QuantitySelector from "../components/QuantitySelector";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";
import { formatCurrency, getDiscountedPrice, getProductImage } from "../utils/format";

const ProductDetail = () => {
  const { id } = useParams();
  const { products, fetchProducts, addToCart, toggleWishlist, wishlistIds } = useShop();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!products.length) {
      fetchProducts();
    }
  }, []);

  const product = useMemo(
    () => products.find((item) => item._id === id),
    [products, id],
  );

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        description="This item may not exist yet or your catalog is still loading."
        action={
          <Link to="/products" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
            Back to products
          </Link>
        }
      />
    );
  }

  const discountedPrice = getDiscountedPrice(product);
  const outOfStock = Number(product.stock) <= 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200">
        <img src={getProductImage(product)} alt={product.name} className="h-full min-h-[420px] w-full object-cover" />
      </div>

      <div className="space-y-6">
        <SectionHeading eyebrow={product.category} title={product.name} description={product.description} />

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-black text-slate-950">{formatCurrency(discountedPrice)}</p>
              {product.discount ? (
                <p className="mt-1 text-sm text-slate-400 line-through">{formatCurrency(product.price)}</p>
              ) : null}
            </div>
            <span className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] ${outOfStock ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
              {outOfStock ? "Out of stock" : `${product.stock} available`}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Brand</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{product.brand}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">SKU</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{product.sku}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(1, Number(product.stock) || 1)} />
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => addToCart(product, quantity)}
              className="rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700"
            >
              {wishlistIds.includes(product._id) ? "Remove wishlist" : "Add wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

import { Link } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { formatCurrency, getDiscountedPrice, getProductImage } from "../utils/format";

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlistIds } = useShop();
  const discountedPrice = getDiscountedPrice(product);
  const outOfStock = Number(product.stock) <= 0;
  const isSaved = wishlistIds.includes(product._id);

  return (
    <article className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <img src={getProductImage(product)} alt={product.name} className="h-60 w-full object-cover" />
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={`absolute right-4 top-4 rounded-full px-3 py-2 text-xs font-bold shadow-sm ${
            isSaved ? "bg-rose-500 text-white" : "bg-white/95 text-slate-700"
          }`}
        >
          {isSaved ? "Saved" : "Wishlist"}
        </button>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600">{product.category}</p>
            <h3 className="mt-2 text-xl font-bold text-slate-950">{product.name}</h3>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${outOfStock ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
            {outOfStock ? "Out of stock" : `${product.stock} in stock`}
          </span>
        </div>

        <p className="line-clamp-2 text-sm text-slate-600">{product.description}</p>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-black text-slate-950">{formatCurrency(discountedPrice)}</p>
            {product.discount ? (
              <p className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</p>
            ) : null}
          </div>
          <p className="text-sm font-medium text-slate-500">{product.brand}</p>
        </div>

        <div className="flex gap-3">
          <Link
            to={`/products/${product._id}`}
            className="flex-1 rounded-full border border-slate-300 px-4 py-3 text-center text-sm font-bold text-slate-800"
          >
            View
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            disabled={outOfStock}
            className="flex-1 rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

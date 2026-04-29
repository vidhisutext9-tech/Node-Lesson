import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { useShop } from "../hooks/useShop";

const Wishlist = () => {
  const { wishlist } = useShop();

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Wishlist" title="Your saved products" />
      {wishlist.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nothing saved yet"
          description="Tap wishlist on any product card and it will appear here."
          action={
            <Link to="/products" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
              Browse products
            </Link>
          }
        />
      )}
    </div>
  );
};

export default Wishlist;

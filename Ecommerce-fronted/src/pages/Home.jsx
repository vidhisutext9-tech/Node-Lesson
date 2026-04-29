import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { useAuth } from "../hooks/useAuth";
import { useShop } from "../hooks/useShop";

const Home = () => {
  const { token } = useAuth();
  const { products } = useShop();

  const featuredProducts = products.slice(0, 4);
  const categories = [...new Set(products.map((item) => item.category))].slice(0, 5);

  return (
    <div className="space-y-10">
      <HeroBanner />

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Fast checkout", "JWT auth, order creation, and instant feedback."],
          ["Curated catalog", "Filter, search, sort, and product detail workflows."],
          ["Admin control", "Manage products and monitor customer records."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-xl font-bold text-slate-950">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{copy}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Featured"
          title="Top picks from your inventory"
          description="These cards are powered by your existing product schema and react to stock, discounts, and wishlist state."
          action={
            <Link to="/products" className="text-sm font-bold text-slate-900">
              See full catalog
            </Link>
          }
        />
        {!token ? (
          <EmptyState
            title="Login to unlock the live catalog"
            description="Your backend protects product routes, so the storefront opens fully after sign-in."
            action={
              <Link to="/login" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
                Login now
              </Link>
            }
          />
        ) : featuredProducts.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No products yet"
            description="Add products from the admin area or backend and they will appear here."
          />
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-amber-400 p-8 text-slate-950">
          <p className="text-xs font-bold uppercase tracking-[0.22em]">Deals and offers</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight">Stack discounts and spotlight new arrivals.</h2>
          <p className="mt-3 max-w-xl text-sm">
            Discount-aware pricing and inventory signals are already stitched into the product cards.
          </p>
          <Link to="/products" className="mt-6 inline-block rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
            Explore deals
          </Link>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <SectionHeading eyebrow="Categories" title="Browse by department" />
          <div className="mt-6 flex flex-wrap gap-3">
            {categories.length ? (
              categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  {category}
                </Link>
              ))
            ) : (
              <p className="text-sm text-slate-500">Categories will appear after product data loads.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

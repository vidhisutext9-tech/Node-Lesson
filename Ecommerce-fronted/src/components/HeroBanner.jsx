import { Link } from "react-router-dom";

const HeroBanner = () => (
  <section className="grid gap-8 overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white shadow-xl lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-12">
    <div className="flex flex-col justify-center">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">Festival Drop</p>
      <h1 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
        Build a storefront that feels fast, rich, and ready to sell.
      </h1>
      <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
        Explore live inventory, wishlist picks, smooth checkout, account pages, and admin tooling on top of your Express API.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/products" className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950">
          Browse catalog
        </Link>
        <Link to="/joinus" className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white">
          Create account
        </Link>
      </div>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
        <p className="text-sm text-slate-300">Hot right now</p>
        <p className="mt-2 text-3xl font-black">4.8/5</p>
        <p className="mt-3 text-sm text-slate-300">Customer-rated shopping flow with stock-aware actions.</p>
      </div>
      <div className="rounded-3xl bg-amber-400 p-5 text-slate-950">
        <p className="text-sm font-semibold uppercase tracking-[0.18em]">Deal zone</p>
        <p className="mt-2 text-3xl font-black">Up to 35% off</p>
        <p className="mt-3 text-sm">Use the admin area to keep your featured list fresh.</p>
      </div>
      <div className="rounded-3xl bg-sky-500 p-5 md:col-span-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-100">Commerce blocks</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-2xl font-black">Products</p>
            <p className="text-sm text-sky-100">Search, sort, filter, and detail views.</p>
          </div>
          <div>
            <p className="text-2xl font-black">Orders</p>
            <p className="text-sm text-sky-100">Checkout flow plus status tracking.</p>
          </div>
          <div>
            <p className="text-2xl font-black">Accounts</p>
            <p className="text-sm text-sky-100">JWT auth, profile edits, and protected routes.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroBanner;

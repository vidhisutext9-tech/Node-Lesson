const Footer = () => (
  <footer className="border-t border-slate-200 bg-white/80">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-6">
      <div>
        <p className="text-lg font-bold text-slate-950">Cartly</p>
        <p>Modern commerce UI wired for your Node backend.</p>
      </div>
      <div className="flex flex-wrap gap-6">
        <span>Secure checkout</span>
        <span>Inventory aware</span>
        <span>Admin ready</span>
      </div>
    </div>
  </footer>
);

export default Footer;

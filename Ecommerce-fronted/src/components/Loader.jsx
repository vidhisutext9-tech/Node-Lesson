const Loader = ({ label = "Loading..." }) => (
  <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 text-slate-500">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-amber-500" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);

export default Loader;

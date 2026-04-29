const EmptyState = ({ title, description, action }) => (
  <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-16 text-center shadow-sm">
    <h3 className="text-2xl font-bold text-slate-950">{title}</h3>
    <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">{description}</p>
    {action ? <div className="mt-6">{action}</div> : null}
  </div>
);

export default EmptyState;

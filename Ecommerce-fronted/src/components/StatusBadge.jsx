const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  confrom: "bg-sky-100 text-sky-700",
  cancel: "bg-rose-100 text-rose-700",
  delivered: "bg-emerald-100 text-emerald-700",
};

const StatusBadge = ({ status = "pending" }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${statusStyles[status] || "bg-slate-100 text-slate-700"}`}>
    {status}
  </span>
);

export default StatusBadge;

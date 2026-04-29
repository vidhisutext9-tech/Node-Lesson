const QuantitySelector = ({ value, onChange, min = 1, max = 10 }) => (
  <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
    <button
      type="button"
      onClick={() => onChange(Math.max(min, value - 1))}
      className="px-4 py-2 text-lg text-slate-700"
    >
      -
    </button>
    <span className="min-w-10 text-center text-sm font-semibold text-slate-900">{value}</span>
    <button
      type="button"
      onClick={() => onChange(Math.min(max, value + 1))}
      className="px-4 py-2 text-lg text-slate-700"
    >
      +
    </button>
  </div>
);

export default QuantitySelector;

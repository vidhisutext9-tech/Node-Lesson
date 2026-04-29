const SearchBar = ({ value, onChange, placeholder = "Search products" }) => (
  <label className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
    <span className="text-slate-400">Search</span>
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full border-0 bg-transparent text-sm text-slate-800 outline-none"
    />
  </label>
);

export default SearchBar;

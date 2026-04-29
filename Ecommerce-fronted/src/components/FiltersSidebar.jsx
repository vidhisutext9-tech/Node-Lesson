import { SORT_OPTIONS } from "../utils/constants";

const FiltersSidebar = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  priceLimit,
  setPriceLimit,
  sortBy,
  setSortBy,
}) => (
  <aside className="space-y-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
    <div>
      <p className="text-sm font-bold text-slate-900">Category</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`rounded-full px-4 py-2 text-sm ${
            selectedCategory === "All" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm ${
              selectedCategory === category ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>

    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-900">Max price</p>
        <span className="text-sm text-slate-500">Rs {priceLimit}</span>
      </div>
      <input
        type="range"
        min="500"
        max="250000"
        step="500"
        value={priceLimit}
        onChange={(event) => setPriceLimit(Number(event.target.value))}
        className="mt-3 w-full accent-amber-500"
      />
    </div>

    <div>
      <p className="text-sm font-bold text-slate-900">Sort by</p>
      <select
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
        className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  </aside>
);

export default FiltersSidebar;

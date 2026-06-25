const CATEGORIES = ['', 'Electronics', 'Gaming', 'Clothing', 'Books', 'Home']

export default function CategoryFilter({ value, onChange, disabled }) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
      <label htmlFor="category" className="text-sm font-medium text-slate-700">
        Category
      </label>
      <select
        id="category"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {CATEGORIES.map((category) => (
          <option key={category || 'all'} value={category}>
            {category || 'All Categories'}
          </option>
        ))}
      </select>
    </div>
  )
}

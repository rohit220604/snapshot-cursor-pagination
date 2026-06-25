export default function LoadMoreButton({ hasMore, loading, onClick }) {
  if (!hasMore) return null

  return (
    <div className="flex justify-center pt-4">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Loading...' : 'Load More'}
      </button>
    </div>
  )
}

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Products
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Browse, filter, and manage products via the backend API.
        </p>
      </div>
    </header>
  )
}

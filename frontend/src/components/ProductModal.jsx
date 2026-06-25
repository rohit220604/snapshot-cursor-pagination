import { useEffect, useState } from 'react'

const emptyForm = { name: '', category: '', price: '' }

export default function ProductModal({
  isOpen,
  mode,
  product,
  saving,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (!isOpen) return

    if (mode === 'edit' && product) {
      setForm({
        name: product.name,
        category: product.category,
        price: String(product.price),
      })
    } else {
      setForm(emptyForm)
    }
  }, [isOpen, mode, product])

  if (!isOpen) return null

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
    }

    onSubmit(payload)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40"
      />

      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-900">
          {mode === 'create' ? 'Add Product' : 'Edit Product'}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label htmlFor="modal-category" className="mb-1.5 block text-sm font-medium text-slate-700">
              Category
            </label>
            <input
              id="modal-category"
              type="text"
              required
              value={form.category}
              onChange={handleChange('category')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label htmlFor="price" className="mb-1.5 block text-sm font-medium text-slate-700">
              Price
            </label>
            <input
              id="price"
              type="number"
              required
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={handleChange('price')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? 'Saving...' : mode === 'create' ? 'Create' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

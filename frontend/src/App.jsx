import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import ProductTable from './components/ProductTable'
import ProductModal from './components/ProductModal'
import LoadMoreButton from './components/LoadMoreButton'
import { useProducts } from './hooks/useProducts'

export default function App() {
  const {
    products,
    category,
    setCategory,
    loading,
    loadingMore,
    saving,
    hasMore,
    loadMore,
    addProduct,
    editProduct,
  } = useProducts()

  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('create')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const openCreateModal = () => {
    setModalMode('create')
    setSelectedProduct(null)
    setModalOpen(true)
  }

  const openEditModal = (product) => {
    setModalMode('edit')
    setSelectedProduct(product)
    setModalOpen(true)
  }

  const closeModal = () => {
    if (saving) return
    setModalOpen(false)
    setSelectedProduct(null)
  }

  const handleSubmit = async (payload) => {
    const success =
      modalMode === 'create'
        ? await addProduct(payload)
        : await editProduct(selectedProduct.id, payload)

    if (success) {
      setModalOpen(false)
      setSelectedProduct(null)
    }
  }

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter
            value={category}
            onChange={setCategory}
            disabled={loading}
          />
          <button
            type="button"
            onClick={openCreateModal}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
          >
            Add Product
          </button>
        </div>

        <ProductTable
          products={products}
          loading={loading}
          onEdit={openEditModal}
        />

        <LoadMoreButton
          hasMore={hasMore}
          loading={loadingMore}
          onClick={loadMore}
        />
      </main>

      <ProductModal
        isOpen={modalOpen}
        mode={modalMode}
        product={selectedProduct}
        saving={saving}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  )
}

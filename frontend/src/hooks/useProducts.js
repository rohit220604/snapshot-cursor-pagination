import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { fetchProducts, createProduct, updateProduct } from '../api/products'

function getErrorMessage(error) {
  return error.response?.data?.message || 'Something went wrong'
}

export function useProducts() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('')
  const [pagination, setPagination] = useState({
    hasMore: false,
    snapshotTime: null,
    nextCursor: null,
  })
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [saving, setSaving] = useState(false)

  const fetchFirstPage = useCallback(async (selectedCategory) => {
    setLoading(true)
    try {
      const params = { limit: 20 }
      if (selectedCategory) params.category = selectedCategory

      const { data } = await fetchProducts(params)

      if (data.success) {
        setProducts(data.data)
        setPagination({
          hasMore: data.pagination.hasMore,
          snapshotTime: data.pagination.snapshotTime,
          nextCursor: data.pagination.nextCursor ?? null,
        })
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFirstPage(category)
  }, [category, fetchFirstPage])

  const loadMore = async () => {
    if (!pagination.hasMore || !pagination.nextCursor) return

    setLoadingMore(true)
    try {
      const params = {
        limit: 20,
        snapshotTime: pagination.snapshotTime,
        cursorUpdatedAt: pagination.nextCursor.cursorUpdatedAt,
        cursorId: pagination.nextCursor.cursorId,
      }
      if (category) params.category = category

      const { data } = await fetchProducts(params)

      if (data.success) {
        setProducts((prev) => [...prev, ...data.data])
        setPagination({
          hasMore: data.pagination.hasMore,
          snapshotTime: data.pagination.snapshotTime,
          nextCursor: data.pagination.nextCursor ?? null,
        })
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoadingMore(false)
    }
  }

  const addProduct = async (payload) => {
    setSaving(true)
    try {
      const { data } = await createProduct(payload)
      if (data.success) {
        toast.success(data.message || 'Product created successfully.')
        await fetchFirstPage(category)
        return true
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
    return false
  }

  const editProduct = async (id, payload) => {
    setSaving(true)
    try {
      const { data } = await updateProduct(id, payload)
      if (data.success) {
        toast.success(data.message || 'Product updated successfully.')
        setProducts((prev) =>
          prev.map((product) => (product.id === id ? data.data : product)),
        )
        return true
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
    return false
  }

  return {
    products,
    category,
    setCategory,
    loading,
    loadingMore,
    saving,
    hasMore: pagination.hasMore,
    loadMore,
    addProduct,
    editProduct,
  }
}

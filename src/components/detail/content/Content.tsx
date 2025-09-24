import { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import styles from './Content.module.css'

type ApiProduct = {
  id: number
  title: string
  image: string
  price: number
  description: string
  category: string
}

export default function Content() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<ApiProduct | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    let active = true
    if (!id) return
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data: ApiProduct = await res.json()
        if (active) setProduct(data)
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load product')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [id])

  const price = useMemo(() => {
    if (typeof product?.price === 'number') return product.price.toFixed(2)
    return undefined
  }, [product])

  type CartItem = { id: number | string; title: string; image: string; price: number; qty: number }
  const STORAGE_KEY = 'cart'
  const readCart = (): CartItem[] => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const arr = JSON.parse(raw)
      return Array.isArray(arr) ? arr : []
    } catch {
      return []
    }
  }
  const writeCart = (items: CartItem[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items))

  const addCurrentToCart = () => {
    if (!product) return
    const items = readCart()
    const idx = items.findIndex((it) => String(it.id) === String(product.id))
    if (idx >= 0) {
      items[idx] = { ...items[idx], qty: items[idx].qty + 1 }
    } else {
      items.push({ id: product.id, title: product.title, image: product.image, price: product.price, qty: 1 })
    }
    writeCart(items)
  }

  const handleAddToCart = () => {
    addCurrentToCart()
    setShowToast(true)
    window.setTimeout(() => setShowToast(false), 2000)
  }

  const handleBuyNow = () => {
    addCurrentToCart()
    navigate('/cart')
  }

  return (
    <div className={styles.content}>
      <div className={`${styles.toast} ${showToast ? styles.toast_show : ''}`} role="status" aria-live="polite">
        Added to cart successfully
      </div>
      <div className={styles.content_back}>
        <Link to="/">← Back to Products</Link>
      </div>
      {loading && <p className={styles.loading}>Loading product…</p>}
      {error && !loading && <p role="alert">{error}</p>}
      {!loading && !error && product && (
        <div className={styles.product}>
          <div>
            <img className={styles.product_image} src={product.image} alt={product.title} />
          </div>
          <div>
            <h1 className={styles.product_title}>{product.title}</h1>
            {price && <p className={styles.product_price}>${price}</p>}
            <p className={styles.product_category}>{product.category}</p>
            <p>{product.description}</p>
            <div className={styles.product_actions}>
              <button className={styles.product_actions_button} onClick={handleBuyNow}>Buy Now</button>
              <button className={styles.product_actions_button} onClick={handleAddToCart}>Add to Cart</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
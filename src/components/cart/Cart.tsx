import { useEffect, useMemo, useState } from 'react'
import styles from './Cart.module.css'
import { Link } from 'react-router-dom'

type CartItem = {
  id: number | string
  title: string
  image: string
  price: number
  qty: number
}

const STORAGE_KEY = 'cart'

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    if (Array.isArray(arr)) return arr
    return []
  } catch {
    return []
  }
}

function writeCart(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    setItems(readCart())
  }, [])

  const total = useMemo(() => {
    return items.reduce((sum, it) => sum + it.price * it.qty, 0)
  }, [items])

  const updateQty = (id: CartItem['id'], delta: number) => {
    setItems((prev) => {
      const next = prev
        .map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it))
      writeCart(next)
      return [...next]
    })
  }

  const removeItem = (id: CartItem['id']) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      writeCart(next)
      return next
    })
  }

  const clearCart = () => {
    writeCart([])
    setItems([])
  }

  const checkout = () => {
    alert('order placed successfully.')
  }

  return (
    <div className={styles.cart}>
      <div className={styles.cart_header}>
        <h1>Cart</h1>
        <div>
          <Link to="/">← Continue Shopping</Link>
        </div>
      </div>

      {items.length === 0 && (
        <p>Your cart is empty.</p>
      )}

      {items.length > 0 && (
        <>
          <div className={styles.cart_list}>
            {items.map((it) => (
              <div key={it.id} className={styles.cart_item}>
                <img className={styles.cart_item_image} src={it.image} alt={it.title} />
                <div>
                  <div className={styles.cart_item_title}>{it.title}</div>
                  <div className={styles.cart_item_price}>${it.price.toFixed(2)}</div>
                </div>
                <div className={styles.qty_controls}>
                  <button className={styles.btn} onClick={() => updateQty(it.id, -1)}>-</button>
                  <span>{it.qty}</span>
                  <button className={styles.btn} onClick={() => updateQty(it.id, 1)}>+</button>
                </div>
                <div>
                  <button className={`${styles.btn} ${styles.remove_btn}`} onClick={() => removeItem(it.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <div>
              <strong>Total:</strong> ${total.toFixed(2)}
            </div>
            <div className={styles.summary_actions}>
              <button className={styles.btn} onClick={clearCart}>
                Clear
              </button>
              <button className={styles.checkout_btn} onClick={checkout} disabled={items.length === 0}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}


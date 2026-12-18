import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/Shared'

export default function Cart() {
  const { cart, listings, removeFromCart, clearCart, createRequest, notify } = useApp()
  const navigate = useNavigate()
  const items = cart
    .map((id) => listings.find((listing) => listing.id === id && listing.status === 'active'))
    .filter(Boolean)
  const total = items.reduce((sum, item) => sum + item.sellingPrice, 0)

  const checkout = () => {
    let added = 0
    items.forEach((item) => {
      if (createRequest(item)) added += 1
    })
    if (added > 0) {
      clearCart()
      notify(`${added} purchase request${added === 1 ? '' : 's'} sent`)
      navigate('/dashboard')
    }
  }

  return (
    <main className="page-container cart-page">
      <div className="explore-header">
        <div><span className="eyebrow">Shopping bag</span><h1>My cart</h1></div>
      </div>
      {items.length ? (
        <div className="cart-layout">
          <section className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={`/product/${item.id}`}><img src={item.images?.[0]} alt={item.name} /></Link>
                <div className="cart-item-info">
                  <p className="card-meta">{item.category} · {item.size}</p>
                  <Link to={`/product/${item.id}`}><h2>{item.name}</h2></Link>
                  <p>{item.brand} · {item.condition}</p>
                  <strong>₹{item.sellingPrice}</strong>
                </div>
                <button className="cart-remove" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button>
              </article>
            ))}
          </section>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div><span>Items</span><strong>{items.length}</strong></div>
            <div><span>Total</span><strong>₹{total}</strong></div>
            <button className="btn primary full" onClick={checkout}><ShoppingBag size={18} />Request purchase</button>
            <button className="cart-clear" onClick={clearCart}>Clear cart</button>
            <small>Demo checkout only. No payment is collected.</small>
          </aside>
        </div>
      ) : (
        <EmptyState icon={ShoppingBag} title="Your cart is empty" text="Browse the marketplace and add pieces you want to buy." action="Explore clothing" to="/explore" />
      )}
    </main>
  )
}

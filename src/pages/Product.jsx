import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, Repeat2, ShoppingBag, Gift, Flag, Star, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { StatusBadge } from '../components/Shared'

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { listings, currentUser, getUser, wishlist, cart, toggleWishlist, addToCart, createRequest, addReport, notify } = useApp()
  const listing = listings.find((item) => item.id === id)
  const [imageIndex, setImageIndex] = useState(0)
  const [swapOpen, setSwapOpen] = useState(false)
  const [offeredId, setOfferedId] = useState('')
  if (!listing) return <main className="page-container"><h1>Listing not found</h1></main>
  const seller = getUser(listing.sellerId)
  const own = currentUser?.id === listing.sellerId
  const eligible = listings.filter((item) => item.sellerId === currentUser?.id && item.status === 'active' && item.id !== listing.id && ['Brand New With Tags','Brand New Without Tags','Never Worn'].includes(item.condition))
  const submitRequest = () => {
    if (listing.transactionType === 'SWAP' && !offeredId) { notify('Select a clothing item to offer'); return }
    if (createRequest(listing, offeredId || null)) navigate('/dashboard')
  }
  const actionLabel = listing.transactionType === 'BUY' ? 'Request to Buy' : listing.transactionType === 'SWAP' ? 'Request Swap' : 'Request Free Item'
  return (
    <main className="page-container product-page">
      <div className="product-layout">
        <section className="gallery">
          <div className="main-image"><img src={listing.images?.[imageIndex] || 'https://placehold.co/900x1100/f1ede4/51483f?text=ReSwap'} alt={listing.name} /></div>
          {listing.images?.length > 1 && <div className="thumbs">{listing.images.map((image, index) => <button key={image} className={index === imageIndex ? 'active' : ''} onClick={() => setImageIndex(index)}><img src={image} alt="" /></button>)}</div>}
        </section>
        <section className="product-info">
          <span className={`type-chip type-${listing.transactionType.toLowerCase().replace(' ', '-')}`}>{listing.transactionType}</span>
          <h1>{listing.name}</h1>
          <p className="product-price">{listing.transactionType === 'BUY' ? <>₹{listing.sellingPrice} <s>₹{listing.originalPrice}</s></> : listing.transactionType === 'GIVE AWAY' ? 'Free' : 'Available to swap'}</p>
          <div className="detail-grid">
            <div><span>Category</span><strong>{listing.category}</strong></div><div><span>Brand</span><strong>{listing.brand}</strong></div>
            <div><span>Size</span><strong>{listing.size}</strong></div><div><span>Condition</span><strong>{listing.condition}</strong></div>
          </div>
          <p className="description">{listing.description}</p>
          <div className="seller-card"><img src={seller?.avatar} alt="" /><div><strong>{seller?.name}</strong><span><Star size={14} fill="currentColor" /> {seller?.rating} seller rating</span></div><button onClick={() => navigate('/messages')}><MessageCircle size={17} /> Message</button></div>
          {listing.status === 'completed' ? <StatusBadge status="Completed" /> : own ? <button className="btn secondary full" disabled>Your listing</button> : (
            <div className="product-actions">
              {listing.transactionType === 'BUY' && (
                <button className="btn secondary full" onClick={() => addToCart(listing.id)}>
                  <ShoppingBag size={18} />{cart.includes(listing.id) ? 'Added to cart' : 'Add to cart'}
                </button>
              )}
              <button className="btn primary full" onClick={() => listing.transactionType === 'SWAP' ? setSwapOpen(true) : listing.transactionType === 'BUY' ? navigate('/cart') : submitRequest()}>{listing.transactionType === 'BUY' ? <ShoppingBag size={18} /> : listing.transactionType === 'SWAP' ? <Repeat2 size={18} /> : <Gift size={18} />}{listing.transactionType === 'BUY' ? 'View cart' : actionLabel}</button>
              <button className={`btn secondary icon-only ${wishlist.includes(listing.id) ? 'saved' : ''}`} onClick={() => toggleWishlist(listing.id)}><Heart size={19} fill={wishlist.includes(listing.id) ? 'currentColor' : 'none'} /></button>
            </div>
          )}
          <button className="report-link" onClick={() => addReport('listing', listing.id, 'Inappropriate listing')}><Flag size={14} /> Report this listing</button>
        </section>
      </div>
      {swapOpen && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setSwapOpen(false)}><div className="modal"><div className="modal-heading"><div><span className="eyebrow">Swap offer</span><h2>Choose your item</h2></div><button onClick={() => setSwapOpen(false)}>×</button></div>{eligible.length ? <div className="swap-options">{eligible.map((item) => <button key={item.id} className={offeredId === item.id ? 'selected' : ''} onClick={() => setOfferedId(item.id)}><img src={item.images?.[0]} alt="" /><div><strong>{item.name}</strong><span>{item.brand} · {item.size}</span><small>{item.condition}</small></div></button>)}</div> : <p className="modal-empty">You need an active brand-new or unused listing to offer a swap. <button onClick={() => navigate('/upload')}>Add an item</button></p>}<button className="btn primary full" onClick={submitRequest} disabled={!offeredId}>Send Swap Request</button></div></div>}
    </main>
  )
}

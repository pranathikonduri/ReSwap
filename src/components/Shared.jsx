import { Link } from 'react-router-dom'
import { Heart, Search, ShoppingBag, Repeat2, Gift } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function StatusBadge({ status }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>
}

export function ProductCard({ listing, compact = false, match }) {
  const { getUser, wishlist, toggleWishlist } = useApp()
  const seller = getUser(listing.sellerId)
  const saved = wishlist.includes(listing.id)
  const Icon = listing.transactionType === 'SWAP' ? Repeat2 : listing.transactionType === 'GIVE AWAY' ? Gift : ShoppingBag
  return (
    <article className={`product-card ${compact ? 'compact-card' : ''}`}>
      <Link to={`/product/${listing.id}`} className="card-image">
        <img src={listing.images?.[0] || 'https://placehold.co/700x850/f1ede4/51483f?text=ReSwap'} alt={listing.name} />
        <span className={`type-chip type-${listing.transactionType.toLowerCase().replace(' ', '-')}`}><Icon size={13} /> {listing.transactionType}</span>
        {match && <span className="match-chip">{match}% match</span>}
      </Link>
      <button className={`heart-btn ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(listing.id)} aria-label="Toggle wishlist">
        <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
      </button>
      <div className="card-content">
        <p className="card-meta">{listing.category} · {listing.size}</p>
        <Link to={`/product/${listing.id}`}><h3>{listing.name}</h3></Link>
        <p className="card-brand">{listing.brand} · {listing.condition}</p>
        <div className="card-bottom">
          {listing.transactionType === 'BUY'
            ? <p className="price">₹{listing.sellingPrice} <s>₹{listing.originalPrice}</s></p>
            : <p className="price">{listing.transactionType === 'GIVE AWAY' ? 'Free' : 'Swap'}</p>}
          <span className="seller-dot"><img src={seller?.avatar} alt="" /> {seller?.name.split(' ')[0]}</span>
        </div>
      </div>
    </article>
  )
}

export function EmptyState({ icon: Icon = Search, title, text, action, to }) {
  return (
    <div className="empty-state">
      <Icon size={38} />
      <h3>{title}</h3>
      <p>{text}</p>
      {action && <Link className="btn primary" to={to}>{action}</Link>}
    </div>
  )
}

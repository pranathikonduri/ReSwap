import { useApp } from '../context/AppContext'
import { ProductCard, EmptyState } from '../components/Shared'
import { Heart } from 'lucide-react'

export default function Wishlist() {
  const { wishlist, listings } = useApp()
  const items = wishlist.map((id) => listings.find((item) => item.id === id)).filter(Boolean)
  return <main className="page-container"><div className="explore-header"><div><span className="eyebrow">Saved pieces</span><h1>My wishlist</h1></div></div>{items.length ? <div className="product-grid">{items.map((item) => <ProductCard key={item.id} listing={item} />)}</div> : <EmptyState icon={Heart} title="Nothing saved yet" text="Browse the marketplace and save the pieces you love." action="Explore clothing" to="/explore" />}</main>
}

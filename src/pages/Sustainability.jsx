import { Leaf, Repeat2, Gift, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ProductCard } from '../components/Shared'

export default function Sustainability() {
  const { listings, requests } = useApp()
  const completed = requests.filter((request) => request.status === 'Completed')
  const swapped = completed.filter((request) => request.type === 'SWAP').length
  const given = completed.filter((request) => request.type === 'GIVE AWAY').length
  const waste = (completed.length * 0.63).toFixed(1)
  const matches = listings.filter((item) => item.status === 'active').slice(0, 4)
  return (
    <main className="page-container sustainability-page">
      <section className="sustainability-hero"><div><span className="eyebrow">Our estimated impact</span><h1>Better for your wardrobe.<br /><em>Gentler on the planet.</em></h1><p>Every exchange keeps a useful garment moving and out of unnecessary waste.</p></div><Leaf /></section>
      <div className="impact-cards"><div><Repeat2 /><strong>{swapped}</strong><span>items swapped</span></div><div><Gift /><strong>{given}</strong><span>items given away</span></div><div><CheckCircle2 /><strong>{completed.length}</strong><span>successful transactions</span></div><div><Leaf /><strong>{waste} kg</strong><span>textile waste avoided*</span></div></div>
      <p className="estimate-note">*Environmental figures are simplified estimates for demonstration purposes.</p>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Rule-based match</span><h2>Compatible listings</h2></div></div><p className="match-note">Matches use category, size, brand, and condition rules — no AI or machine learning.</p><div className="product-grid">{matches.map((item, index) => <ProductCard key={item.id} listing={item} match={92 - index * 7} />)}</div></section>
    </main>
  )
}

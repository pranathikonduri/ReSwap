import { Link } from 'react-router-dom'
import { ArrowRight, Repeat2, ShoppingBag, Gift, Leaf, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ProductCard } from '../components/Shared.jsx'

export default function Home() {
  const { listings } = useApp()
  const active = listings.filter((item) => item.status === 'active')
  const categories = [
    ["Women's Wear", 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85'],
    ["Men's Wear", 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85'],
    ["Kids' Wear", 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=85'],
    ['Accessories', 'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=700&q=85'],
  ]
  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">A better wardrobe starts here</span>
          <h1>Give unused fashion<br /><em>a new life.</em></h1>
          <p>Buy, swap, or give away new and unused clothing with a community that believes great style deserves a second chance.</p>
          <div className="hero-actions"><Link className="btn primary" to="/explore">Explore clothing <ArrowRight size={17} /></Link><Link className="btn secondary" to="/upload">Sell your piece</Link></div>
        </div>
        <div className="hero-art">
          <div className="hero-main-photo"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=88" alt="Fashion collection" /></div>
          <div className="hero-float"><Repeat2 size={18} /><div><strong>Community swap</strong><span>New favorites, less waste</span></div></div>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow">Curated categories</span><h2>Find your next favourite</h2></div><Link to="/explore">View all <ArrowRight size={16} /></Link></div>
        <div className="category-grid">
          {categories.map(([name, image]) => <Link className="category-card" key={name} to={`/explore?category=${encodeURIComponent(name)}`}><img src={image} alt={name} /><span>{name}<ArrowRight size={16} /></span></Link>)}
        </div>
      </section>

      <section className="section latest-section">
        <div className="section-heading"><div><span className="eyebrow">Fresh finds</span><h2>Latest listings</h2></div><Link to="/explore">Explore all <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{active.slice(0, 4).map((listing) => <ProductCard key={listing.id} listing={listing} />)}</div>
      </section>

      <section className="how-section">
        <div className="how-heading"><span className="eyebrow">How ReSwap works</span><h2>One wardrobe can start<br />many new stories.</h2></div>
        <div className="how-grid">
          <div><span className="how-icon"><ShoppingBag /></span><b>01</b><h3>Buy thoughtfully</h3><p>Find brand-new and unused pieces at friendlier prices.</p></div>
          <div><span className="how-icon"><Repeat2 /></span><b>02</b><h3>Swap with ease</h3><p>Exchange an unused item you own for one you will wear.</p></div>
          <div><span className="how-icon"><Gift /></span><b>03</b><h3>Give it away</h3><p>Pass on clothing you no longer need, completely free.</p></div>
        </div>
      </section>

      <section className="impact-banner">
        <div className="impact-image"><img src="https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&w=900&q=85" alt="Community clothing rack" /></div>
        <div className="impact-copy"><Leaf size={28} /><span className="eyebrow">Fashion, reconsidered</span><h2>Keep good clothes in motion.</h2><p>Every unused garment given a new purpose helps reduce waste and makes better use of the fashion already around us.</p><div className="impact-stats"><div><strong>6.3 kg</strong><span>textile waste avoided per 10 swaps*</span></div><div><strong>100%</strong><span>peer-to-peer marketplace</span></div></div><small>*Demonstration estimate</small></div>
      </section>

      <section className="trust-strip"><ShieldCheck /><div><strong>Community first</strong><span>Rate, report, and block users in our frontend demo</span></div><Link className="btn secondary" to="/explore">Start exploring</Link></section>
    </main>
  )
}

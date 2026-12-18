import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ProductCard, EmptyState } from '../components/Shared'

export default function Explore() {
  const { listings } = useApp()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [sort, setSort] = useState('newest')
  const category = params.get('category') || ''
  const query = params.get('q') || ''
  const [size, setSize] = useState('')
  const [brand, setBrand] = useState('')
  const [condition, setCondition] = useState('')
  const [type, setType] = useState('')
  const [maxPrice, setMaxPrice] = useState(5000)

  const updateCategory = (value) => {
    const next = new URLSearchParams(params)
    value ? next.set('category', value) : next.delete('category')
    setParams(next)
  }
  const clear = () => { updateCategory(''); setSize(''); setBrand(''); setCondition(''); setType(''); setMaxPrice(5000) }
  const results = useMemo(() => {
    let items = listings.filter((item) => item.status === 'active')
    if (query) items = items.filter((item) => `${item.name} ${item.brand}`.toLower().includes(query.toLower()))
    if (category) items = items.filter((item) => item.category === category)
    if (size) items = items.filter((item) => item.size === size)
    if (brand) items = items.filter((item) => item.brand.toLower().includes(brand.toLower()))
    if (condition) items = items.filter((item) => item.condition === condition)
    if (type) items = items.filter((item) => item.transactionType === type)
    items = items.filter((item) => item.sellingPrice <= maxPrice)
    if (sort === 'low') items = [...items].sort((a, b) => a.sellingPrice - b.sellingPrice)
    if (sort === 'high') items = [...items].sort((a, b) => b.sellingPrice - a.sellingPrice)
    return items
  }, [listings, query, category, size, brand, condition, type, maxPrice, sort])

  const panel = (
    <aside className={filtersOpen ? 'filter-panel open' : 'filter-panel'}>
      <div className="filter-title"><h3>Filters</h3><button onClick={() => setFiltersOpen(false)}><X size={18} /></button></div>
      <label>Category<select value={category} onChange={(e) => updateCategory(e.target.value)}><option value="">All categories</option>{["Women's Wear","Men's Wear","Kids' Wear",'Unisex Wear','Accessories'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Size<select value={size} onChange={(e) => setSize(e.target.value)}><option value="">All sizes</option>{['XS','S','M','L','XL','32','6Y','One Size'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Brand<input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Search brand" /></label>
      <label>Condition<select value={condition} onChange={(e) => setCondition(e.target.value)}><option value="">Any unused condition</option>{['Brand New With Tags','Brand New Without Tags','Never Worn'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Transaction<select value={type} onChange={(e) => setType(e.target.value)}><option value="">All types</option><option>BUY</option><option>SWAP</option><option>GIVE AWAY</option></select></label>
      <label>Maximum price <strong>₹{maxPrice}</strong><input type="range" min="0" max="5000" step="100" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} /></label>
      <button className="btn secondary clear-btn" onClick={clear}>Clear all filters</button>
    </aside>
  )
  return (
    <main className="page-container explore-page">
      <div className="explore-header"><div><span className="eyebrow">Marketplace</span><h1>{category || 'Explore clothing'}</h1></div><div className="explore-tools"><button className="filter-mobile" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={17} /> Filters</button><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort listings"><option value="newest">Newest</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div></div>
      <div className="explore-layout">{panel}<section>{results.length ? <div className="product-grid explore-grid">{results.map((listing) => <ProductCard key={listing.id} listing={listing} />)}</div> : <EmptyState title="No pieces found" text="Try clearing a filter or browsing a different category." action="Clear filters" to="/explore" />}</section></div>
    </main>
  )
}

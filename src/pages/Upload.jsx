import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, ImagePlus, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { compressImage } from '../utils/images'

export default function Upload() {
  const { addListing, notify } = useApp()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [images, setImages] = useState([])
  const [error, setError] = useState('')
  const [drag, setDrag] = useState(false)
  const [form, setForm] = useState({ name:'', category:"Women's Wear", brand:'', size:'M', description:'', originalPrice:'', sellingPrice:'', condition:'', tagsStatus:'', transactionType:'BUY' })
  const [errors, setErrors] = useState({})
  const set = (key, value) => setForm((old) => ({ ...old, [key]: value, ...(key === 'transactionType' ? (value === 'GIVE AWAY' ? { sellingPrice: '0' } : value === 'SWAP' ? { sellingPrice: '' } : {}) : {}) }))
  const processFiles = async (files) => {
    setError('')
    const incoming = [...files]
    if (images.length + incoming.length > 4) { setError('You can add up to 4 photos per listing.'); return }
    const next = []
    for (const file of incoming) {
      try { next.push(await compressImage(file)) } catch (err) { setError(err.message) }
    }
    setImages((old) => [...old, ...next])
  }
  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Add a clothing name.'
    if (!form.brand.trim()) next.brand = 'Add a brand.'
    if (!form.description.trim()) next.description = 'Add a short description.'
    if (!form.condition) next.condition = 'Select an unused condition.'
    if (!form.tagsStatus) next.tagsStatus = 'Select the tags status.'
    if (!form.originalPrice || Number(form.originalPrice) < 0) next.originalPrice = 'Enter a valid original price.'
    if (form.transactionType === 'BUY' && (!form.sellingPrice || Number(form.sellingPrice) < 0)) next.sellingPrice = 'Enter a valid selling price.'
    if (form.transactionType === 'BUY' && Number(form.sellingPrice) > Number(form.originalPrice)) next.sellingPrice = 'Selling price cannot exceed original price.'
    if (!images.length) setError('Add at least one clothing photo.')
    setErrors(next)
    if (Object.keys(next).length || !images.length) return
    const listing = addListing({
      ...form, originalPrice: Number(form.originalPrice), sellingPrice: form.transactionType === 'BUY' ? Number(form.sellingPrice) : 0,
      images,
    })
    if (!listing) return
    navigate(`/product/${listing.id}`)
  }
  return (
    <main className="page-container upload-page">
      <div className="upload-heading"><span className="eyebrow">Sell or share</span><h1>List a new piece</h1><p>Upload clothing that is brand new or has never been worn.</p></div>
      <form className="upload-layout" onSubmit={submit}>
        <section className="upload-card photo-card">
          <div className="form-heading"><span>01</span><div><h2>Clothing photos</h2><p>Up to 4 images · 5 MB each</p></div></div>
          <div className={drag ? 'dropzone dragging' : 'dropzone'} onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); processFiles(e.dataTransfer.files) }}>
            <UploadCloud size={36} /><strong>Add photos</strong><p>Drag and drop or choose from your computer</p><button type="button" className="btn secondary" onClick={() => inputRef.current?.click()}><ImagePlus size={17} /> Upload photos</button>
            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => processFiles(e.target.files)} />
          </div>
          {error && <p className="form-error">{error}</p>}
          {images.length > 0 && <div className="image-previews">{images.map((image, index) => <div key={image.slice(-30)+index}><img src={image} alt={`Preview ${index+1}`} />{index === 0 && <span>Main</span>}<button type="button" onClick={() => setImages((old) => old.filter((_, i) => i !== index))}><X size={15} /></button></div>)}</div>}
        </section>
        <section className="upload-card">
          <div className="form-heading"><span>02</span><div><h2>Listing details</h2><p>Describe the piece clearly</p></div></div>
          <div className="form-grid">
            <label className="span-2">Clothing name<input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Satin midi dress" />{errors.name && <small>{errors.name}</small>}</label>
            <label>Category<select value={form.category} onChange={(e) => set('category', e.target.value)}>{["Women's Wear","Men's Wear","Kids' Wear",'Unisex Wear','Accessories'].map((x) => <option key={x}>{x}</option>)}</select></label>
            <label>Brand<input value={form.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Brand name" />{errors.brand && <small>{errors.brand}</small>}</label>
            <label>Size<input value={form.size} onChange={(e) => set('size', e.target.value)} placeholder="S, M, L, 32..." /></label>
            <label>Transaction type<select value={form.transactionType} onChange={(e) => set('transactionType', e.target.value)}><option>BUY</option><option>SWAP</option><option>GIVE AWAY</option></select></label>
            <label>Original price (₹)<input type="number" min="0" value={form.originalPrice} onChange={(e) => set('originalPrice', e.target.value)} />{errors.originalPrice && <small>{errors.originalPrice}</small>}</label>
            {form.transactionType === 'BUY' && <label>Selling price (₹)<input type="number" min="0" value={form.sellingPrice} onChange={(e) => set('sellingPrice', e.target.value)} />{errors.sellingPrice && <small>{errors.sellingPrice}</small>}</label>}
            {form.transactionType === 'SWAP' && <div className="auto-field"><span>Swap price</span><strong>Not required</strong></div>}
            {form.transactionType === 'GIVE AWAY' && <div className="auto-field"><span>Giving price</span><strong>Free · ₹0</strong></div>}
            <label>Condition<select value={form.condition} onChange={(e) => set('condition', e.target.value)}><option value="">Select unused condition</option>{['Brand New With Tags','Brand New Without Tags','Never Worn'].map((x) => <option key={x}>{x}</option>)}</select>{errors.condition && <small>{errors.condition}</small>}</label>
            <label>Tags status<select value={form.tagsStatus} onChange={(e) => set('tagsStatus', e.target.value)}><option value="">Select status</option><option>With Tags</option><option>Without Tags</option></select>{errors.tagsStatus && <small>{errors.tagsStatus}</small>}</label>
            <label className="span-2">Description<textarea rows="4" value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Share the fit, fabric, and why this piece is ready for a new owner." />{errors.description && <small>{errors.description}</small>}</label>
          </div>
          <button className="btn primary publish-btn" type="submit">Publish listing</button>
        </section>
      </form>
    </main>
  )
}

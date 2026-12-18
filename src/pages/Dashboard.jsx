import { Link } from 'react-router-dom'
import { Package, Clock3, CheckCircle2, Heart, Repeat2, Gift, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ProductCard, StatusBadge, EmptyState } from '../components/Shared'

export default function Dashboard() {
  const { currentUser, listings, requests, wishlist, getUser, setRequestStatus } = useApp()
  const mine = listings.filter((item) => item.sellerId === currentUser.id)
  const sent = requests.filter((item) => item.requesterId === currentUser.id)
  const received = requests.filter((item) => item.sellerId === currentUser.id)
  const active = mine.filter((item) => item.status === 'active').length
  const pending = [...sent, ...received].filter((item) => item.status === 'Pending').length
  const accepted = [...sent, ...received].filter((item) => item.status === 'Accepted').length
  const confirmed = [...sent, ...received].filter((item) => item.status === 'Confirmed').length
  const completed = [...sent, ...received].filter((item) => item.status === 'Completed').length
  const RequestRow = ({ request, received: isReceived }) => {
    const listing = listings.find((item) => item.id === request.listingId)
    const other = getUser(isReceived ? request.requesterId : request.sellerId)
    const offered = listings.find((item) => item.id === request.offeredListingId)
    if (!listing) return null
    return <div className="request-row"><img src={listing.images?.[0]} alt="" /><div className="request-main"><div><strong>{listing.name}</strong><StatusBadge status={request.status} /></div><p>{request.type} · {isReceived ? 'From' : 'Seller'}: {other?.name}</p>{offered && <p className="offered">Offered: {offered.name} · {offered.condition}</p>}<small>{new Date(request.createdAt).toLocaleDateString()}</small></div><div className="request-actions">
      {isReceived && request.status === 'Pending' && <><button className="btn primary" onClick={() => setRequestStatus(request.id, 'Accepted')}>Accept</button><button className="btn secondary" onClick={() => setRequestStatus(request.id, 'Rejected')}>Reject</button></>}
      {!isReceived && request.status === 'Pending' && <button className="btn secondary" onClick={() => setRequestStatus(request.id, 'Cancelled')}>Cancel</button>}
      {!isReceived && request.status === 'Accepted' && <button className="btn primary" onClick={() => setRequestStatus(request.id, 'Confirmed')}>Confirm</button>}
      {request.status === 'Confirmed' && <button className="btn primary" onClick={() => setRequestStatus(request.id, 'Completed')}>Mark Completed</button>}
      {request.status === 'Accepted' && isReceived && <button className="btn secondary" onClick={() => setRequestStatus(request.id, 'Cancelled')}>Cancel</button>}
      {request.status === 'Confirmed' && isReceived && <button className="btn secondary" onClick={() => setRequestStatus(request.id, 'Cancelled')}>Cancel</button>}
    </div></div>
  }
  return (
    <main className="page-container dashboard-page">
      <div className="dashboard-profile"><div className="profile-avatar"><img src={currentUser.avatar} alt="" /></div><div><span className="eyebrow">Welcome back</span><h1>{currentUser.name}</h1><p><Star size={14} fill="currentColor" /> {currentUser.rating} rating · Member since {currentUser.joined}</p></div><Link className="btn primary" to="/upload">List new item</Link></div>
      <div className="stats-grid">
        <div><Package /><span><strong>{active}</strong>Active listings</span></div><div><Clock3 /><span><strong>{pending}</strong>Pending requests</span></div><div><Repeat2 /><span><strong>{accepted}</strong>Accepted requests</span></div><div><CheckCircle2 /><span><strong>{confirmed}</strong>Confirmed transactions</span></div><div><Gift /><span><strong>{completed}</strong>Completed</span></div>
      </div>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Your closet</span><h2>My listings</h2></div><Link to="/upload">Add item</Link></div>{mine.length ? <div className="mini-listings">{mine.map((item) => <ProductCard key={item.id} listing={item} compact />)}</div> : <EmptyState title="Your closet is empty" text="Publish a new unused piece." action="List an item" to="/upload" />}</section>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Action center</span><h2>Sent requests</h2></div></div>{sent.length ? sent.map((request) => <RequestRow key={request.id} request={request} />) : <EmptyState title="No sent requests" text="Explore the marketplace and make a request." action="Explore" to="/explore" />}</section>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Incoming</span><h2>Received requests</h2></div></div>{received.length ? received.map((request) => <RequestRow key={request.id} request={request} received />) : <EmptyState title="No received requests" text="Requests for your listings will appear here." />}</section>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Saved</span><h2>Wishlist</h2></div><Link to="/wishlist">View all</Link></div>{wishlist.length ? <div className="mini-listings">{wishlist.slice(0,4).map((listingId) => { const item = listings.find((listing) => listing.id === listingId); return item ? <ProductCard key={item.id} listing={item} compact /> : null })}</div> : <EmptyState icon={Heart} title="No saved pieces" text="Tap the heart on a listing to save it." />}</section>
    </main>
  )
}

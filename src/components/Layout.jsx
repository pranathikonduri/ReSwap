import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, Search, ShoppingBag, User, Upload, Leaf, Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context/AppContext'
import BrandWordmark from './BrandWordmark'

export function Navbar() {
  const { currentUser, users, switchUser, logout, cart } = useApp()
  const [open, setOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const navigate = useNavigate()
  const submitSearch = (event) => {
    event.preventDefault()
    const term = new FormData(event.currentTarget).get('q')?.trim()
    navigate(term ? `/explore?q=${encodeURIComponent(term)}` : '/explore')
  }
  return (
    <header className="navbar">
      <div className="nav-main">
        <Link className="brand" to="/" aria-label="Refresh, ReSwap home">
          <BrandWordmark />
        </Link>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/sustainability">Our Impact</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
        <form className="nav-search" onSubmit={submitSearch}>
          <Search size={17} />
          <input name="q" placeholder="Search clothing" />
        </form>
        <div className="nav-actions">
          <Link className="icon-link" to="/wishlist" title="Wishlist"><Heart size={20} /></Link>
          <Link className="icon-link cart-link" to="/cart" title="Cart"><ShoppingBag size={20} />{cart.length > 0 && <span>{cart.length}</span>}</Link>
          <Link className="icon-link" to="/messages" title="Messages"><MessageCircle size={20} /></Link>
          <Link className="btn sell-btn" to="/upload"><Upload size={17} /> Sell</Link>
          <div className="account-wrap">
            <button className="account-btn" onClick={() => setAccountOpen(!accountOpen)}>
              {currentUser ? <><img src={currentUser.avatar} alt="" /><span>{currentUser.name.split(' ')[0]}</span></> : <><User size={18} /><span>Login</span></>}
              <ChevronDown size={14} />
            </button>
            {accountOpen && (
              <div className="account-menu">
                {currentUser && <div className="demo-label">Demo account switcher</div>}
                {users.map((user) => (
                  <button key={user.id} onClick={() => { switchUser(user.id); setAccountOpen(false) }}>
                    <img src={user.avatar} alt="" /><span>{user.name}</span>
                  </button>
                ))}
                <Link to="/auth" onClick={() => setAccountOpen(false)}>Open sign in</Link>
                {currentUser && <button className="logout-option" onClick={() => { logout(); setAccountOpen(false); navigate('/login', { replace: true }) }}>Log out</button>}
              </div>
            )}
          </div>
          <button className="menu-btn" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><Link className="brand footer-brand" to="/"><BrandWordmark /></Link><p>Give Unused Fashion a New Life.</p></div>
        <div><h4>Marketplace</h4><Link to="/explore">Explore</Link><Link to="/upload">List an item</Link><Link to="/dashboard">My dashboard</Link></div>
        <div><h4>Community</h4><Link to="/sustainability">Sustainability</Link><Link to="/messages">Messages</Link><Link to="/admin">Admin demo</Link></div>
        <div className="footer-impact"><Leaf size={22} /><p><strong>Small swaps. Real impact.</strong><br />Keep unused fashion in use.</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Refresh, ReSwap</span><span>Frontend demonstration · No real payments or delivery</span></div>
    </footer>
  )
}


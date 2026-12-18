import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { users, seedListings } from '../data/seed'
import { readStorage, writeStorage, uid } from '../utils/storage'

const AppContext = createContext(null)
const K = {
  listings: 'reswap_listings',
  requests: 'reswap_requests',
  wishlist: 'reswap_wishlist',
  cart: 'reswap_cart',
  messages: 'reswap_messages',
  reports: 'reswap_reports',
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [listings, setListings] = useState(() => {
    const savedListings = readStorage(K.listings, seedListings)
    const savedIds = new Set(savedListings.map((listing) => listing.id))
    const mergedListings = [
      ...savedListings,
      ...seedListings.filter((listing) => !savedIds.has(listing.id)),
    ]
    writeStorage(K.listings, mergedListings)
    return mergedListings
  })
  const [requests, setRequests] = useState(() => readStorage(K.requests, []))
  const [wishlist, setWishlist] = useState(() => readStorage(K.wishlist, []))
  const [cart, setCart] = useState(() => readStorage(K.cart, []))
  const [messages, setMessages] = useState(() => readStorage(K.messages, []))
  const [reports, setReports] = useState(() => readStorage(K.reports, []))
  const [toast, setToast] = useState('')

  useEffect(() => { writeStorage(K.listings, listings) }, [listings])
  useEffect(() => { writeStorage(K.requests, requests) }, [requests])
  useEffect(() => { writeStorage(K.wishlist, wishlist) }, [wishlist])
  useEffect(() => { writeStorage(K.cart, cart) }, [cart])
  useEffect(() => { writeStorage(K.messages, messages) }, [messages])
  useEffect(() => { writeStorage(K.reports, reports) }, [reports])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  const notify = (text) => setToast(text)
  const switchUser = (id) => {
    const user = users.find((item) => item.id === id)
    if (user) { setCurrentUser(user); notify(`Switched to ${user.name}`) }
  }
  const login = (name) => {
    const normalized = name.trim().toLowerCase()
    const user = users.find((item) =>
      item.name.toLowerCase() === normalized ||
      item.name.split(' ')[0].toLowerCase() === normalized
    )
    if (!user) return false
    setCurrentUser(user)
    return true
  }
  const logout = () => setCurrentUser(null)
  const addListing = (listing) => {
    const next = { ...listing, id: uid('listing'), sellerId: currentUser.id, status: 'active', createdAt: new Date().toISOString() }
    const nextListings = [next, ...listings]
    if (!writeStorage(K.listings, nextListings)) {
      notify('Storage is full. Remove some images or select smaller files.')
      return null
    }
    setListings(nextListings)
    notify('Listing published successfully')
    return next
  }

  const createRequest = (listing, offeredListingId = null) => {
    if (!currentUser) return false
    const duplicate = requests.find((item) => item.listingId === listing.id && item.requesterId === currentUser.id && !['Rejected', 'Cancelled', 'Completed'].includes(item.status))
    if (duplicate) { notify('You already have an active request for this item'); return false }
    const type = listing.transactionType === 'BUY' ? 'BUY' : listing.transactionType === 'SWAP' ? 'SWAP' : 'GIVE AWAY'
    setRequests((items) => [{
      id: uid('request'), listingId: listing.id, requesterId: currentUser.id, sellerId: listing.sellerId,
      offeredListingId, type, status: 'Pending', createdAt: new Date().toISOString(),
    }, ...items])
    notify('Request sent')
    return true
  }

  const setRequestStatus = (requestId, status) => {
    setRequests((items) => items.map((request) => {
      if (request.id !== requestId) return request
      const transitions = {
        Pending: ['Accepted', 'Rejected', 'Cancelled'],
        Accepted: ['Confirmed', 'Cancelled'],
        Confirmed: ['Completed', 'Cancelled'],
      }
      if (!transitions[request.status]?.includes(status)) return request
      const updated = { ...request, status }
      if (status === 'Completed') {
        setListings((all) => all.map((listing) => listing.id === request.listingId ? { ...listing, status: 'completed' } : listing))
      }
      if (status === 'Cancelled' && request.status === 'Confirmed') {
        setListings((all) => all.map((listing) => listing.id === request.listingId ? { ...listing, status: 'active' } : listing))
      }
      return updated
    }))
  }

  const toggleWishlist = (listingId) => {
    setWishlist((items) => {
      const exists = items.includes(listingId)
      notify(exists ? 'Removed from wishlist' : 'Saved to wishlist')
      return exists ? items.filter((id) => id !== listingId) : [...items, listingId]
    })
  }
  const addToCart = (listingId) => {
    setCart((items) => {
      if (items.includes(listingId)) {
        notify('This item is already in your cart')
        return items
      }
      notify('Added to cart')
      return [...items, listingId]
    })
  }
  const removeFromCart = (listingId) => {
    setCart((items) => items.filter((id) => id !== listingId))
    notify('Removed from cart')
  }
  const clearCart = () => setCart([])
  const sendMessage = (partnerId, text) => {
    if (!text.trim() || !currentUser) return
    setMessages((items) => [...items, {
      id: uid('message'), senderId: currentUser.id, receiverId: partnerId,
      text: text.trim(), createdAt: new Date().toISOString(),
    }])
  }
  const addReport = (targetType, targetId, reason) => {
    setReports((items) => [...items, { id: uid('report'), targetType, targetId, reason, reporterId: currentUser?.id, status: 'Open', createdAt: new Date().toISOString() }])
    notify('Report submitted')
  }
  const resolveReport = (reportId, status) => setReports((items) => items.map((item) => item.id === reportId ? { ...item, status } : item))
  const removeListing = (listingId) => {
    setListings((items) => items.filter((item) => item.id !== listingId))
    notify('Listing removed')
  }
  const getUser = (id) => users.find((item) => item.id === id)
  const value = useMemo(() => ({
    users, currentUser, listings, requests, wishlist, cart, messages, reports, toast, notify,
    switchUser, login, logout, addListing, createRequest, setRequestStatus, toggleWishlist,
    addToCart, removeFromCart, clearCart, sendMessage, addReport, resolveReport, removeListing, getUser,
  }), [currentUser, listings, requests, wishlist, cart, messages, reports, toast])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}

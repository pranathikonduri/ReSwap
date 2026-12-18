import { ShieldCheck, Users, Package, ClipboardList, CheckCircle2, Flag, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Admin() {
  const { users, listings, requests, reports, resolveReport, removeListing } = useApp()
  const stats = [
    [Users, users.length, 'Total users'], [Package, listings.filter((x) => x.status === 'active').length, 'Active listings'],
    [ClipboardList, requests.length, 'Total requests'], [CheckCircle2, requests.filter((x) => x.status === 'Completed').length, 'Completed'],
  ]
  return (
    <main className="page-container admin-page">
      <div className="admin-heading"><div><span className="eyebrow">Local demo</span><h1>Admin dashboard</h1></div><span className="demo-badge"><ShieldCheck size={15} /> Demo access</span></div>
      <p className="demo-note">This is a frontend demonstration, not secure production authorization.</p>
      <div className="stats-grid admin-stats">{stats.map(([Icon, value, label]) => <div key={label}><Icon /><span><strong>{value}</strong>{label}</span></div>)}</div>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Moderation</span><h2>Reports</h2></div><span className="count-chip">{reports.length}</span></div>
        {reports.length ? reports.map((report) => <div className="report-row" key={report.id}><Flag /><div><strong>{report.targetType} report</strong><p>{report.reason}</p><small>{report.status}</small></div><div><button className="btn secondary" onClick={() => resolveReport(report.id, 'Dismissed')}>Dismiss</button>{report.targetType === 'listing' && <button className="btn primary" onClick={() => removeListing(report.targetId)}>Remove listing</button>}</div></div>) : <div className="empty-state"><ShieldCheck /><h3>No reports</h3><p>The marketplace is clear.</p></div>}
      </section>
      <section className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">Listings</span><h2>Marketplace management</h2></div></div><div className="admin-list">{listings.map((listing) => <div key={listing.id}><img src={listing.images?.[0]} alt="" /><div><strong>{listing.name}</strong><span>{listing.category} · {listing.status}</span></div><button className="icon-danger" onClick={() => removeListing(listing.id)} title="Remove listing"><Trash2 size={17} /></button></div>)}</div></section>
    </main>
  )
}

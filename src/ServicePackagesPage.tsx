import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, BriefcaseBusiness, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, CirclePause,
  Copy, FileText, Home, Layers3, MapPin, Menu, Mountain, Package,
  PenLine, Plane, Plus, Search, Tag, Trash2, UserRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import { readSavedServices, removeSavedService, updateSavedService } from './serviceStorage'
import './ClientPage.css'
import './ServicePackagesPage.css'

type PackageCategory = 'Visa' | 'Tour' | 'Umrah' | 'Ticket' | 'Other'
type PackageStatus = 'Active' | 'Inactive' | 'Draft' | 'Archived'
type ServicePackage = {
  id: number
  name: string
  description: string
  category: PackageCategory
  destination: string
  duration: string
  price: number
  status: PackageStatus
  inclusions: string[]
}

const initialPackages: ServicePackage[] = [
  { id: 1, name: 'USA Visit Visa Package', description: 'Complete visa processing with documentation', category: 'Visa', destination: 'USA', duration: '15–20 Days', price: 118000, status: 'Active', inclusions: ['Visa Processing', 'Document Preparation', 'Application Submission', 'Basic Consultation'] },
  { id: 2, name: 'Europe Tour Package', description: 'Multiple countries tour with stays & tickets', category: 'Tour', destination: 'Europe', duration: '10 Days', price: 649000, status: 'Active', inclusions: ['Hotel Accommodation', 'Return Air Ticket', 'City Tours', 'Travel Insurance'] },
  { id: 3, name: 'Umrah Basic Package', description: 'Visa, hotel, transport & guidance', category: 'Umrah', destination: 'KSA', duration: '15 Days', price: 285000, status: 'Active', inclusions: ['Umrah Visa', 'Hotel Accommodation', 'Airport Transfers', 'Ziyarat Tour'] },
  { id: 4, name: 'Dubai Visit Visa Package', description: 'Visa processing with optional ticket & hotel', category: 'Visa', destination: 'UAE', duration: '7–10 Days', price: 75000, status: 'Inactive', inclusions: ['Visa Processing', 'Document Preparation', 'Application Submission'] },
  { id: 5, name: 'Turkey Tour Package', description: 'Visa, flights, hotel & city tour', category: 'Tour', destination: 'Turkey', duration: '8 Days', price: 395000, status: 'Active', inclusions: ['Return Air Ticket', 'Hotel Accommodation', 'Guided City Tour', 'Travel Insurance'] },
]

const extraPackageData: Array<Pick<ServicePackage, 'name' | 'category' | 'destination' | 'duration' | 'price'>> = [
  { name: 'UK Standard Visitor Visa', category: 'Visa', destination: 'UK', duration: '15–25 Days', price: 95000 },
  { name: 'Canada Visitor Visa', category: 'Visa', destination: 'Canada', duration: '20–35 Days', price: 110000 },
  { name: 'Australia Tourist Visa', category: 'Visa', destination: 'Australia', duration: '15–30 Days', price: 125000 },
  { name: 'Schengen Visa Assistance', category: 'Visa', destination: 'Europe', duration: '15–20 Days', price: 135000 },
  { name: 'Saudi Family Visit Visa', category: 'Visa', destination: 'KSA', duration: '10–15 Days', price: 82000 },
  { name: 'Malaysia E-Visa Service', category: 'Visa', destination: 'Malaysia', duration: '5–8 Days', price: 42000 },
  { name: 'Northern Areas Adventure', category: 'Tour', destination: 'Pakistan', duration: '6 Days', price: 145000 },
  { name: 'Baku City Break', category: 'Tour', destination: 'Azerbaijan', duration: '5 Days', price: 235000 },
  { name: 'Thailand Explorer Tour', category: 'Tour', destination: 'Thailand', duration: '7 Days', price: 325000 },
  { name: 'Malaysia Family Tour', category: 'Tour', destination: 'Malaysia', duration: '8 Days', price: 375000 },
  { name: 'Umrah Economy Package', category: 'Umrah', destination: 'KSA', duration: '21 Days', price: 345000 },
  { name: 'Umrah Family Package', category: 'Umrah', destination: 'KSA', duration: '14 Days', price: 425000 },
  { name: 'Ramadan Umrah Package', category: 'Umrah', destination: 'KSA', duration: '12 Days', price: 590000 },
  { name: 'Domestic Air Ticket', category: 'Ticket', destination: 'Pakistan', duration: '1–3 Days', price: 28000 },
  { name: 'International Flight Booking', category: 'Ticket', destination: 'Worldwide', duration: '1–5 Days', price: 95000 },
  { name: 'Travel Insurance Plan', category: 'Other', destination: 'Worldwide', duration: '1–2 Days', price: 18000 },
  { name: 'Airport Meet & Assist', category: 'Other', destination: 'Worldwide', duration: '1 Day', price: 12000 },
  { name: 'Hotel Reservation Service', category: 'Other', destination: 'Worldwide', duration: '1–3 Days', price: 25000 },
  { name: 'Cruise Holiday Package', category: 'Other', destination: 'Mediterranean', duration: '7 Days', price: 780000 },
]

const packages: ServicePackage[] = initialPackages.concat(extraPackageData.map((item, index) => ({
  ...item,
  id: index + 6,
  description: `${item.category} planning and booking service for ${item.destination}`,
  status: index < 14 ? 'Active' : index < 16 ? 'Inactive' : index < 18 ? 'Draft' : 'Archived',
  inclusions: ['Consultation', 'Document Preparation', 'Travel Support'],
}))).concat(readSavedServices().map(service => ({
  id: service.id,
  name: service.name,
  description: service.shortDescription,
  category: service.category,
  destination: service.destination,
  duration: service.processingTime,
  price: service.basePrice,
  status: service.status,
  inclusions: service.inclusions,
})))

const categoryIcon = (category: PackageCategory) => category === 'Tour' ? Mountain : category === 'Umrah' ? Package : category === 'Ticket' ? Plane : category === 'Other' ? Tag : FileText
const formatPrice = (price: number) => `PKR ${price.toLocaleString('en-US')}`

function ServicesTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar services-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search packages, service name, or category..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ServicePackagesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [allPackages, setAllPackages] = useState(packages)
  const [selectedId, setSelectedId] = useState<number>(1)
  const [activeTab, setActiveTab] = useState('All Packages')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [destinationFilter, setDestinationFilter] = useState('All Destinations')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [draft, setDraft] = useState<ServicePackage | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [message, setMessage] = useState('')

  const selectedPackage = allPackages.find(item => item.id === selectedId) ?? allPackages[0]
  const activeCount = allPackages.filter(item => item.status === 'Active').length
  const inactiveCount = allPackages.filter(item => item.status === 'Inactive').length
  const draftCount = allPackages.filter(item => item.status === 'Draft').length
  const categoryCount = new Set(allPackages.map(item => item.category)).size
  const countCategory = (category: PackageCategory | PackageCategory[]) => allPackages.filter(item => Array.isArray(category) ? category.includes(item.category) : item.category === category).length
  const filteredPackages = useMemo(() => {
    const query = search.trim().toLowerCase()
    return allPackages.filter(item => {
      const tabMatch = activeTab === 'All Packages'
        || (activeTab === 'Visa Packages' && item.category === 'Visa')
        || (activeTab === 'Tour Packages' && item.category === 'Tour')
        || (activeTab === 'Umrah Packages' && item.category === 'Umrah')
        || (activeTab === 'Other Services' && ['Ticket', 'Other'].includes(item.category))
      return tabMatch
        && (categoryFilter === 'All Categories' || item.category === categoryFilter)
        && (statusFilter === 'All Status' || item.status === statusFilter)
        && (destinationFilter === 'All Destinations' || item.destination === destinationFilter)
        && (!query || `${item.name} ${item.description} ${item.destination} ${item.category}`.toLowerCase().includes(query))
    })
  }, [activeTab, allPackages, categoryFilter, destinationFilter, search, statusFilter])
  const pageSize = 5
  const pageCount = Math.max(1, Math.ceil(filteredPackages.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visiblePackages = filteredPackages.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const changeTab = (tab: string) => {
    setActiveTab(tab)
    setPage(1)
  }

  const openNewPackage = () => setDraft({
    id: 0,
    name: '',
    description: '',
    category: 'Visa',
    destination: '',
    duration: '',
    price: 0,
    status: 'Draft',
    inclusions: [''],
  })

  const savePackage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft) return
    const saved = { ...draft, name: draft.name.trim(), destination: draft.destination.trim(), description: draft.description.trim(), inclusions: draft.inclusions.map(value => value.trim()).filter(Boolean) }
    if (saved.id) {
      if (saved.id > 24) {
        try {
          updateSavedService(saved.id, {
            name: saved.name,
            category: saved.category,
            destination: saved.destination,
            shortDescription: saved.description,
            processingTime: saved.duration,
            basePrice: saved.price,
            status: saved.status,
            inclusions: saved.inclusions,
          })
        } catch (error) {
          setMessage(error instanceof Error ? `Could not update service: ${error.message}` : 'Could not update saved service.')
          return
        }
      }
      setAllPackages(current => current.map(item => item.id === saved.id ? saved : item))
      setMessage(`${saved.name} updated.`)
    } else {
      const newPackage = { ...saved, id: Math.max(0, ...allPackages.map(item => item.id)) + 1 }
      setAllPackages(current => [newPackage, ...current])
      setSelectedId(newPackage.id)
      setActiveTab('All Packages')
      setPage(1)
      setMessage(`${newPackage.name} added to service packages.`)
    }
    setDraft(null)
  }

  const duplicatePackage = (item: ServicePackage) => {
    const copy = { ...item, id: Math.max(0, ...allPackages.map(entry => entry.id)) + 1, name: `${item.name} (Copy)`, status: 'Draft' as PackageStatus }
    setAllPackages(current => [copy, ...current])
    setSelectedId(copy.id)
    setActiveTab('All Packages')
    setPage(1)
    setMessage(`${item.name} duplicated as a draft.`)
  }

  const deletePackage = () => {
    if (deleteId === null) return
    const deleted = allPackages.find(item => item.id === deleteId)
    if (deleteId > 24) {
      try {
        removeSavedService(deleteId)
      } catch (error) {
        setMessage(error instanceof Error ? `Could not delete service: ${error.message}` : 'Could not delete saved service.')
        setDeleteId(null)
        return
      }
    }
    setAllPackages(current => current.filter(item => item.id !== deleteId))
    if (selectedId === deleteId) setSelectedId(allPackages.find(item => item.id !== deleteId)?.id ?? 0)
    setMessage(deleted ? `${deleted.name} deleted.` : 'Package deleted.')
    setDeleteId(null)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Services" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ServicesTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="services-page">
      <nav className="services-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Services</span><ChevronRight size={13} /><b>Service Packages</b></nav>
      <header className="services-heading"><div className="services-title"><Layers3 size={36} /><div><h1>Service Packages</h1><p>Create and manage travel service packages (Visa, Ticket, Tour, Umrah, etc.)</p></div></div></header>

      <section className="services-metrics" aria-label="Package overview">
        <article className="service-metric metric-total"><span><Layers3 size={21} /></span><div><b>{allPackages.length}</b><small>Total Packages</small></div></article>
        <article className="service-metric metric-active"><span><CheckCircle2 size={21} /></span><div><b>{activeCount}</b><small>Active Packages</small></div></article>
        <article className="service-metric metric-inactive"><span><CirclePause size={21} /></span><div><b>{inactiveCount}</b><small>Inactive</small></div></article>
        <article className="service-metric metric-draft"><span><Tag size={21} /></span><div><b>{draftCount}</b><small>Draft</small></div></article>
        <article className="service-metric metric-categories"><span><Package size={21} /></span><div><b>{categoryCount}</b><small>Categories</small></div></article>
      </section>

      <div className="services-tabs-row">
        <div className="services-tabs" role="tablist" aria-label="Package categories">
          {[
            { label: 'All Packages', count: allPackages.length, icon: Layers3 },
            { label: 'Visa Packages', count: countCategory('Visa'), icon: FileText },
            { label: 'Tour Packages', count: countCategory('Tour'), icon: Mountain },
            { label: 'Umrah Packages', count: countCategory('Umrah'), icon: Package },
            { label: 'Other Services', count: countCategory(['Ticket', 'Other']), icon: Tag },
          ].map(({ label, count, icon: Icon }) => <button key={label} role="tab" aria-selected={activeTab === label} className={activeTab === label ? 'is-active' : ''} onClick={() => changeTab(label)}><Icon size={15} />{label} <small>({count})</small></button>)}
        </div>
        <button className="services-add-button" onClick={openNewPackage}><Plus size={16} />Add Package</button>
      </div>

      <div className="services-content">
        <section className="services-table-card">
          <div className="services-filters">
            <label>Category<select value={categoryFilter} onChange={event => { setCategoryFilter(event.target.value); setPage(1) }}><option>All Categories</option><option>Visa</option><option>Tour</option><option>Umrah</option><option>Ticket</option><option>Other</option></select><ChevronDown size={13} /></label>
            <label>Status<select value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option>All Status</option><option>Active</option><option>Inactive</option><option>Draft</option><option>Archived</option></select><ChevronDown size={13} /></label>
            <label>Destination<select value={destinationFilter} onChange={event => { setDestinationFilter(event.target.value); setPage(1) }}><option>All Destinations</option>{Array.from(new Set(allPackages.map(item => item.destination))).sort().map(destination => <option key={destination}>{destination}</option>)}</select><ChevronDown size={13} /></label>
            <label className="services-search"><Search size={15} /><input aria-label="Search packages" value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} placeholder="Search package by name..." /></label>
          </div>
          <div className="services-table-scroll"><table className="services-table"><thead><tr><th>#</th><th>Package Name</th><th>Category</th><th>Destination</th><th>Duration</th><th>Price (PKR)</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {visiblePackages.map((item, index) => {
              const Icon = categoryIcon(item.category)
              return <tr key={item.id}><td>{(currentPage - 1) * pageSize + index + 1}</td><td><button className="service-name-button" onClick={() => setSelectedId(item.id)}><span className={`service-thumb thumb-${item.category.toLowerCase()}`}><Icon size={19} /></span><span><b>{item.name}</b><small>{item.description}</small></span></button></td><td><span className={`service-category category-${item.category.toLowerCase()}`}><Icon size={12} />{item.category}</span></td><td><span className="service-destination"><MapPin size={12} />{item.destination}</span></td><td><span className="service-duration"><CalendarDays size={13} />{item.duration}</span></td><td><b>{formatPrice(item.price)}</b></td><td><span className={`service-status status-${item.status.toLowerCase()}`}>{item.status}</span></td><td><div className="service-row-actions"><button aria-label={`Edit ${item.name}`} onClick={() => setDraft({ ...item, inclusions: [...item.inclusions] })}><PenLine size={14} /></button><button aria-label={`Duplicate ${item.name}`} onClick={() => duplicatePackage(item)}><Copy size={14} /></button><button aria-label={`Delete ${item.name}`} onClick={() => setDeleteId(item.id)}><Trash2 size={14} /></button></div></td></tr>
            })}
            {visiblePackages.length === 0 && <tr><td colSpan={8} className="services-empty"><Package size={21} /><b>No packages found</b><span>Change your filters or add a new package.</span></td></tr>}
          </tbody></table></div>
          <footer className="services-pagination"><span>Showing {filteredPackages.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredPackages.length)} of {filteredPackages.length} packages</span><div><button aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></button>{Array.from({ length: Math.min(pageCount, 5) }, (_, index) => index + 1).map(pageNumber => <button key={pageNumber} className={currentPage === pageNumber ? 'is-current' : ''} aria-label={`Page ${pageNumber}`} aria-current={currentPage === pageNumber ? 'page' : undefined} onClick={() => setPage(pageNumber)}>{pageNumber}</button>)}{pageCount > 5 && <><span>…</span><button aria-label={`Page ${pageCount}`} onClick={() => setPage(pageCount)}>{pageCount}</button></>}<button aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></button></div></footer>
        </section>

        <aside className="services-detail-card">
          <header><Package size={16} /><h2>Package Details</h2></header>
          {selectedPackage ? <>
            <div className="service-detail-title"><span className={`service-detail-thumb thumb-${selectedPackage.category.toLowerCase()}`}><Layers3 size={22} /></span><div><b>{selectedPackage.name}</b><span className={`service-status status-${selectedPackage.status.toLowerCase()}`}>{selectedPackage.status}</span></div></div>
            <p className="service-detail-description">{selectedPackage.description}</p>
            <dl><div><dt><FileText size={13} />Category:</dt><dd>{selectedPackage.category}</dd></div><div><dt><MapPin size={13} />Destination:</dt><dd>{selectedPackage.destination}</dd></div><div><dt><CalendarDays size={13} />Duration:</dt><dd>{selectedPackage.duration}</dd></div><div><dt><Tag size={13} />Price:</dt><dd>{formatPrice(selectedPackage.price)}</dd></div></dl>
            <section className="service-inclusions"><h3><FileText size={13} />Inclusions:</h3>{selectedPackage.inclusions.length ? selectedPackage.inclusions.map(inclusion => <span key={inclusion}><CheckCircle2 size={13} />{inclusion}</span>) : <small>No inclusions listed.</small>}</section>
            <button className="services-edit-button" onClick={() => setDraft({ ...selectedPackage, inclusions: [...selectedPackage.inclusions] })}><PenLine size={14} />Edit Package</button>
          </> : <div className="service-no-selection"><UserRound size={20} /><span>Select a package to view details.</span></div>}
        </aside>
      </div>

      {message && <div className="services-toast" role="status"><CheckCircle2 size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {draft && <div className="services-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDraft(null) }}><section className="services-modal" role="dialog" aria-modal="true" aria-labelledby="service-form-title"><header><div><Package size={17} /><h2 id="service-form-title">{draft.id ? 'Edit Package' : 'Add Package'}</h2></div><button type="button" aria-label="Close package form" onClick={() => setDraft(null)}><X size={17} /></button></header><form onSubmit={savePackage}><div className="service-form-grid"><label><span>Package Name <b>*</b></span><input required value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} placeholder="e.g. USA Visit Visa Package" /></label><label><span>Category <b>*</b></span><select value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value as PackageCategory })}><option>Visa</option><option>Tour</option><option>Umrah</option><option>Ticket</option><option>Other</option></select></label><label><span>Destination <b>*</b></span><input required value={draft.destination} onChange={event => setDraft({ ...draft, destination: event.target.value })} placeholder="Country or region" /></label><label><span>Duration <b>*</b></span><input required value={draft.duration} onChange={event => setDraft({ ...draft, duration: event.target.value })} placeholder="e.g. 10 Days" /></label><label><span>Price (PKR) <b>*</b></span><input required type="number" min="0" step="0.01" value={draft.price || ''} onChange={event => setDraft({ ...draft, price: Number(event.target.value) || 0 })} /></label><label><span>Status</span><select value={draft.status} onChange={event => setDraft({ ...draft, status: event.target.value as PackageStatus })}><option>Active</option><option>Inactive</option><option>Draft</option><option>Archived</option></select></label><label className="service-description-field"><span>Description</span><textarea value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} placeholder="Describe what's included in this package..." /></label><label className="service-description-field"><span>Inclusions <small>(comma separated)</small></span><textarea value={draft.inclusions.join(', ')} onChange={event => setDraft({ ...draft, inclusions: event.target.value.split(',').map(value => value.trimStart()) })} placeholder="Visa processing, document preparation..." /></label></div><footer><button type="button" className="services-cancel-button" onClick={() => setDraft(null)}>Cancel</button><button type="submit" className="services-save-button"><Check size={14} />{draft.id ? 'Save Changes' : 'Add Package'}</button></footer></form></section></div>}
      {deleteId !== null && <div className="services-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDeleteId(null) }}><section className="services-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-service-title"><header><h2 id="delete-service-title">Delete service package?</h2><button aria-label="Close confirmation" onClick={() => setDeleteId(null)}><X size={16} /></button></header><p>This package will be removed from the local service package list.</p><footer><button className="services-cancel-button" onClick={() => setDeleteId(null)}>Cancel</button><button className="services-delete-confirm" onClick={deletePackage}><Trash2 size={14} />Delete Package</button></footer></section></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default ServicePackagesPage

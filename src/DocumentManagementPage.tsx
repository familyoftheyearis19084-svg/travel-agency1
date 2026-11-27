import { useMemo, useRef, useState, type ChangeEvent } from 'react'
import {
  Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, CircleX, ClipboardCheck, Download, Eye, FileCheck2, FileText,
  Filter, Folder, Grid2X2, Home, Layers3, List, MapPin, Menu, MoreHorizontal,
  Plus, RefreshCw, Search, ShieldCheck, UploadCloud, X, Zap,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentManagementPage.css'

type ManagedStatus = 'Verified' | 'Pending' | 'Rejected' | 'Missing'
type ManagedDocument = {
  id: string
  name: string
  size: string
  client: string
  caseNumber: string
  tripType: string
  documentType: string
  status: ManagedStatus
  uploaded: string
  travelDate: string
}

const initialDocuments: ManagedDocument[] = [
  { id: 'DOC-6842-01', name: 'Passport.pdf', size: '2.4 MB', client: 'Michael Lee', caseNumber: 'TR-6842', tripType: 'Umrah', documentType: 'Passport Copy', status: 'Verified', uploaded: 'Aug 12, 2027', travelDate: 'Oct 15, 2027' },
  { id: 'DOC-6841-02', name: 'Visa.pdf', size: '1.1 MB', client: 'Sarah Collins', caseNumber: 'TR-6841', tripType: 'Visit Visa', documentType: 'Visa Copy', status: 'Verified', uploaded: 'Aug 11, 2027', travelDate: 'Oct 21, 2027' },
  { id: 'DOC-6840-03', name: 'CNIC.pdf', size: '1.5 MB', client: 'Daniel Ahmed', caseNumber: 'TR-6840', tripType: 'Tour Package', documentType: 'National ID', status: 'Pending', uploaded: 'Aug 10, 2027', travelDate: 'Nov 02, 2027' },
  { id: 'DOC-6839-04', name: 'Travel_Insurance.pdf', size: '2.8 MB', client: 'Priya Sharma', caseNumber: 'TR-6839', tripType: 'Schengen', documentType: 'Travel Insurance', status: 'Verified', uploaded: 'Aug 09, 2027', travelDate: 'Nov 08, 2027' },
  { id: 'DOC-6838-05', name: 'Hotel_Booking.pdf', size: '1.9 MB', client: 'Henry Parker', caseNumber: 'TR-6838', tripType: 'Tour Package', documentType: 'Hotel Booking', status: 'Rejected', uploaded: 'Aug 08, 2027', travelDate: 'Nov 12, 2027' },
  { id: 'DOC-6837-06', name: 'Ticket.pdf', size: '1.7 MB', client: 'Olivia Brown', caseNumber: 'TR-6837', tripType: 'Flight', documentType: 'Flight Ticket', status: 'Pending', uploaded: 'Aug 07, 2027', travelDate: 'Nov 15, 2027' },
  { id: 'DOC-6836-07', name: 'Bank_Statement.pdf', size: '2.3 MB', client: 'Ethan Clark', caseNumber: 'TR-6836', tripType: 'Visit Visa', documentType: 'Financial Proof', status: 'Missing', uploaded: 'Aug 06, 2027', travelDate: 'Nov 20, 2027' },
]

const managementTabs = [
  { label: 'All Documents', href: '/documents', icon: Layers3 },
  { label: 'Document Checklists', href: '/documents/checklists', icon: ClipboardCheck },
  { label: 'Document Requests', href: '/documents/requests', icon: UploadCloud, count: 6 },
  { label: 'Review & Verification', href: '/documents/review', icon: ShieldCheck },
  { label: 'Templates', href: '/documents/templates', icon: Layers3 },
]

const statusClass: Record<ManagedStatus, string> = {
  Verified: 'verified',
  Pending: 'pending',
  Rejected: 'rejected',
  Missing: 'missing',
}

function DocumentManagementTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar management-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, documents..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Folder size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function DocumentManagementPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [documents, setDocuments] = useState(initialDocuments)
  const [selectedId, setSelectedId] = useState(initialDocuments[0].id)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [tripFilter, setTripFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [travelFilter, setTravelFilter] = useState('')
  const [gridView, setGridView] = useState(false)
  const [message, setMessage] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const activeTab = managementTabs.find(tab => tab.href === window.location.pathname)?.label ?? 'All Documents'

  const filteredDocuments = useMemo(() => documents.filter(item => {
    const text = `${item.name} ${item.client} ${item.caseNumber} ${item.documentType}`.toLowerCase()
    return text.includes(query.toLowerCase())
      && (!tripFilter || item.tripType === tripFilter)
      && (!typeFilter || item.documentType === typeFilter)
      && (!statusFilter || item.status === statusFilter)
      && (!travelFilter || item.travelDate.includes(travelFilter))
  }), [documents, query, tripFilter, typeFilter, statusFilter, travelFilter])
  const selectedDocument = filteredDocuments.find(item => item.id === selectedId) ?? filteredDocuments[0]

  const clearFilters = () => {
    setQuery('')
    setTripFilter('')
    setTypeFilter('')
    setStatusFilter('')
    setTravelFilter('')
  }

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) {
      setMessage('Choose a PDF, JPG, or PNG document.')
      event.target.value = ''
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setMessage('The document must be 10 MB or smaller.')
      event.target.value = ''
      return
    }
    const item: ManagedDocument = {
      ...initialDocuments[0],
      id: `DOC-${Date.now()}`,
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      status: 'Pending',
      uploaded: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    }
    setDocuments(current => [item, ...current])
    setSelectedId(item.id)
    setMessage(`${file.name} uploaded and added to review.`)
    event.target.value = ''
  }

  const exportCsv = () => {
    const rows = [
      ['Document Name', 'Client', 'Case No.', 'Trip Type', 'Document Type', 'Status', 'Uploaded On'],
      ...filteredDocuments.map(item => [item.name, item.client, item.caseNumber, item.tripType, item.documentType, item.status, item.uploaded]),
    ]
    const csv = rows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-documents.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Document report downloaded.')
  }

  const toggleSelection = (id: string) => {
    setCheckedIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }

  const changeSelectedStatus = (status: ManagedStatus) => {
    if (!selectedDocument) return
    setDocuments(current => current.map(item => item.id === selectedDocument.id ? { ...item, status } : item))
    setMessage(`${selectedDocument.name} marked ${status.toLowerCase()}.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Documents" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<DocumentManagementTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="document-management-page">
      <nav className="management-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Documents</span><ChevronRight size={13} /><b>{activeTab}</b></nav>

      <header className="management-heading">
        <div className="management-heading-title"><FileText size={33} /><div><h1>Documents Management</h1><p>Manage travel and visa related documents, checklists and verification in one place.</p></div></div>
        <div className="management-heading-actions">
          <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" hidden onChange={handleUpload} />
          <button className="client-secondary-button" onClick={() => fileRef.current?.click()}><UploadCloud size={15} />Upload Document</button>
          <button className="client-primary-button" onClick={() => setMessage('Template creation is ready to configure.')}><Plus size={16} />New Template</button>
        </div>
      </header>

      <nav className="management-tabs" aria-label="Document sections">
        {managementTabs.map(({ label, href, icon: Icon, count }) => <a key={href} href={href} className={activeTab === label ? 'is-active' : ''} aria-current={activeTab === label ? 'page' : undefined}><Icon size={16} /><span>{label}</span>{count && <b>{count}</b>}</a>)}
      </nav>

      <section className="management-metrics" aria-label="Document metrics">
        <article className="management-metric metric-total"><span><FileText size={22} /></span><div><b>{(1248 + documents.length - initialDocuments.length).toLocaleString()}</b><small>Total Documents</small></div></article>
        <article className="management-metric metric-verified"><span><CheckCircle2 size={24} /></span><div><b>912</b><small>Verified</small></div></article>
        <article className="management-metric metric-pending"><span><span className="metric-hourglass">⌛</span></span><div><b>186</b><small>Pending Review</small></div></article>
        <article className="management-metric metric-rejected"><span><CircleX size={24} /></span><div><b>150</b><small>Rejected</small></div></article>
        <article className="management-metric metric-missing"><span><FileCheck2 size={23} /></span><div><b>56</b><small>Missing</small></div></article>
      </section>

      <div className="management-layout">
        <section className="management-list-panel" aria-label="All documents">
          <div className="management-filters">
            <label className="management-search"><Search size={15} /><input aria-label="Search documents" placeholder="Search by document name, client, case or PNR..." value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label><span className="sr-only">Trip type</span><select aria-label="Filter by trip type" value={tripFilter} onChange={event => setTripFilter(event.target.value)}><option value="">Trip Type: All</option>{['Umrah', 'Visit Visa', 'Tour Package', 'Schengen', 'Flight'].map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Document type</span><select aria-label="Filter by document type" value={typeFilter} onChange={event => setTypeFilter(event.target.value)}><option value="">Document Type: All</option>{Array.from(new Set(documents.map(item => item.documentType))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Status</span><select aria-label="Filter by status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="">Status: All</option>{(['Verified', 'Pending', 'Rejected', 'Missing'] as ManagedStatus[]).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label className="management-date-filter"><CalendarDays size={14} /><select aria-label="Filter by travel date month" value={travelFilter} onChange={event => setTravelFilter(event.target.value)}><option value="">Travel Date</option>{['Oct', 'Nov'].map(value => <option key={value} value={value}>{value} 2027</option>)}</select><ChevronDown size={13} /></label>
            <button className="management-icon-button" aria-label="Apply filters" onClick={() => setMessage('Filters applied.')}><Filter size={15} /></button>
            <button className="management-icon-button" aria-label="Reset filters" onClick={clearFilters}><RefreshCw size={15} /></button>
          </div>

          <div className="management-list-heading"><div><FileText size={19} /><h2>{activeTab} ({activeTab === 'All Documents' ? '1,248' : filteredDocuments.length})</h2></div><div className="management-list-actions">
            <button className="client-secondary-button" onClick={() => checkedIds.length > 0 ? setMessage(`${checkedIds.length} selected documents are ready for bulk action.`) : exportCsv()}>{checkedIds.length > 0 ? 'Bulk Actions' : <><Download size={13} />Export CSV</>} <ChevronDown size={13} /></button>
            <button className={`management-view-button${!gridView ? ' is-active' : ''}`} aria-label="List view" onClick={() => setGridView(false)}><List size={16} /></button><button className={`management-view-button${gridView ? ' is-active' : ''}`} aria-label="Grid view" onClick={() => setGridView(true)}><Grid2X2 size={16} /></button>
          </div></div>

          {gridView ? <div className="management-document-grid">
            {filteredDocuments.map(item => <article key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => setSelectedId(item.id)}><div className="management-grid-file"><FileText size={22} /><button aria-label={`Select ${item.name}`} onClick={event => { event.stopPropagation(); toggleSelection(item.id) }}><input type="checkbox" checked={checkedIds.includes(item.id)} readOnly /></button></div><b>{item.name}</b><span>{item.client} · {item.caseNumber}</span><span className={`management-status status-${statusClass[item.status]}`}>{item.status}</span></article>)}
            {!filteredDocuments.length && <div className="management-empty">No documents match the selected filters.</div>}
          </div> : <div className="management-table-wrap"><table className="management-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all documents" checked={filteredDocuments.length > 0 && filteredDocuments.every(item => checkedIds.includes(item.id))} onChange={() => setCheckedIds(current => filteredDocuments.every(item => current.includes(item.id)) ? current.filter(id => !filteredDocuments.some(item => item.id === id)) : [...new Set([...current, ...filteredDocuments.map(item => item.id)])])} /></th><th>Document Name</th><th>Client Name</th><th>Case / Trip No.</th><th>Trip Type</th><th>Document Type</th><th>Status</th><th>Uploaded On</th><th>Actions</th></tr></thead>
            <tbody>{filteredDocuments.map(item => <tr key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => setSelectedId(item.id)}>
              <td><input type="checkbox" aria-label={`Select ${item.name}`} checked={checkedIds.includes(item.id)} onClick={event => event.stopPropagation()} onChange={() => toggleSelection(item.id)} /></td>
              <td><button className="management-document-name" onClick={event => { event.stopPropagation(); setSelectedId(item.id); setMessage(`${item.name} preview is ready.`) }}><FileText size={17} /><span>{item.name}<small>{item.size}</small></span></button></td>
              <td className="management-client-name">{item.client}</td><td>{item.caseNumber}</td><td><span className={`management-trip trip-${item.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{item.tripType}</span></td><td>{item.documentType}</td><td><span className={`management-status status-${statusClass[item.status]}`}>{item.status === 'Verified' ? <CheckCircle2 size={13} /> : item.status === 'Rejected' || item.status === 'Missing' ? <CircleX size={13} /> : <span className="status-dot" />}{item.status}</span></td><td>{item.uploaded}</td>
              <td><div className="management-row-actions"><button aria-label={`Preview ${item.name}`} onClick={event => { event.stopPropagation(); setSelectedId(item.id); setMessage(`${item.name} preview is ready.`) }}><Eye size={15} /></button><button aria-label={`Download ${item.name}`} onClick={event => { event.stopPropagation(); setMessage(`${item.name} download started.`) }}><Download size={15} /></button><details className="management-row-menu"><summary aria-label={`More actions for ${item.name}`} onClick={event => event.stopPropagation()}><MoreHorizontal size={16} /></summary><div><button onClick={() => { setSelectedId(item.id); setMessage(`${item.name} added to review.`) }}>Add to review</button><button onClick={() => setMessage(`${item.name} details opened.`)}>View details</button></div></details></div></td>
            </tr>)}{!filteredDocuments.length && <tr><td className="management-empty" colSpan={9}>No documents match the selected filters.</td></tr>}</tbody>
          </table></div>}

          <footer className="management-pagination"><span>Showing <b>{filteredDocuments.length ? 1 : 0}–{filteredDocuments.length}</b> of <b>1,248</b> documents</span><label>Rows per page: <select defaultValue="10" aria-label="Rows per page"><option>10</option><option>25</option><option>50</option></select><ChevronDown size={12} /></label><div><button aria-label="Previous page" disabled><ChevronLeft size={15} /></button><button className="is-current">1</button><button>2</button><button>3</button><button>4</button><span>…</span><button>125</button><button aria-label="Next page"><ChevronRight size={15} /></button></div></footer>
        </section>

        <aside className="management-aside">
          <section className="management-side-card management-overview"><header><ClipboardCheck size={17} /><h2>Trip / Case Overview</h2><button aria-label="Open case details" onClick={() => window.location.href = '/visa-cases'}><Eye size={14} /></button></header>
            {selectedDocument ? <dl><div><dt>Case / Trip No.</dt><dd>{selectedDocument.caseNumber}</dd></div><div><dt>Client</dt><dd>{selectedDocument.client}</dd></div><div><dt>Trip Type</dt><dd><span className={`management-trip trip-${selectedDocument.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{selectedDocument.tripType}</span></dd></div><div><dt>Travel Date</dt><dd>{selectedDocument.travelDate}</dd></div><div><dt>Status</dt><dd><span className={`management-status status-${statusClass[selectedDocument.status]}`}>{selectedDocument.status}</span></dd></div></dl> : <p className="management-side-empty">Select a document to view case details.</p>}
          </section>

          <section className="management-side-card management-checklist"><header><ClipboardCheck size={17} /><h2>Document Checklist Progress</h2></header><div className="checklist-progress-content"><div className="checklist-ring"><div><b>80%</b><span>8 of 10<br />Completed</span></div></div><ul><li className="check-completed"><CheckCircle2 size={15} /><span>Completed (8)</span></li><li className="check-pending"><span className="check-hourglass">⌛</span><span>Pending (1)</span></li><li className="check-missing"><CircleX size={15} /><span>Missing (1)</span></li></ul></div><button className="checklist-view-button" onClick={() => window.location.href = '/documents/checklists'}>View Checklist <ChevronRight size={15} /></button></section>

          <section className="management-side-card management-quick-actions"><header><Zap size={17} /><h2>Quick Actions</h2></header><div>
            <button onClick={() => setMessage('Document request prepared for the selected client.')}><UploadCloud size={15} />Request Document</button>
            <button onClick={() => window.location.href = '/documents/checklists'}><ClipboardCheck size={15} />Add to Checklist</button>
            <button onClick={() => changeSelectedStatus('Verified')}><ShieldCheck size={15} />Verify Document</button>
            <button onClick={() => fileRef.current?.click()}><UploadCloud size={15} />Upload Document</button>
            <button onClick={() => window.location.href = '/clients/documents'}><Folder size={15} />View Case Documents</button>
          </div></section>
        </aside>
      </div>

      {message && <div className="management-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command.toLowerCase().includes('document')) setCommandOpen(false)
      if (command === 'View documents') window.location.href = '/documents'
    }} />
  </AppShell>
}

export default DocumentManagementPage

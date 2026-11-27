import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, CircleX, Clock3, Eye, FileCheck2, FileText, Filter, History,
  Home, Layers3, MapPin, Menu, MoreHorizontal, Pencil, Plus, Search, Send,
  X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentRequestsPage.css'

type RequestStatus = 'Partially Submitted' | 'Requested' | 'Submitted' | 'Overdue' | 'Closed'
type RequestedDocument = { name: string; status: 'Submitted' | 'Pending' | 'Missing' }
type DocumentRequest = {
  id: string
  client: string
  tripNumber: string
  tripType: string
  documents: string
  dueDate: string
  status: RequestStatus
  requestDate: string
  assignedTo: string
  priority: 'High' | 'Medium' | 'Low'
  destination: string
  note: string
  requestedDocuments: RequestedDocument[]
}

const initialRequests: DocumentRequest[] = [
  { id: 'DR-2048', client: 'Michael Lee', tripNumber: 'TR-6842', tripType: 'Umrah', documents: 'Passport, CNIC, Photo (2)', dueDate: 'Oct 15, 2027', status: 'Partially Submitted', requestDate: 'Oct 10, 2027', assignedTo: 'Aisha Khan', priority: 'High', destination: 'Makkah, Madina (KSA)', note: 'Please provide the missing documents (Umrah Visa Form & Bank Statement) by the due date.', requestedDocuments: [{ name: 'Passport Copy', status: 'Submitted' }, { name: 'CNIC / National ID', status: 'Submitted' }, { name: 'Passport Size Photo (2)', status: 'Pending' }, { name: 'Umrah Visa Form', status: 'Pending' }, { name: 'Bank Statement (3 Months)', status: 'Missing' }] },
  { id: 'DR-2047', client: 'Sarah Collins', tripNumber: 'TR-6841', tripType: 'Visit Visa', documents: 'Visa Form, Travel Insurance, Bank Statement', dueDate: 'Oct 16, 2027', status: 'Requested', requestDate: 'Oct 09, 2027', assignedTo: 'John Smith', priority: 'Medium', destination: 'London, UK', note: 'Please upload the documents before your appointment.', requestedDocuments: [{ name: 'Visa Application Form', status: 'Pending' }, { name: 'Travel Insurance', status: 'Pending' }, { name: 'Bank Statement', status: 'Pending' }] },
  { id: 'DR-2046', client: 'Daniel Ahmed', tripNumber: 'TR-6840', tripType: 'Tour Package', documents: 'Passport, Hotel Voucher, CNIC, Photo (2)', dueDate: 'Oct 18, 2027', status: 'Submitted', requestDate: 'Oct 08, 2027', assignedTo: 'Aisha Khan', priority: 'Low', destination: 'Istanbul, Türkiye', note: 'All requested files have been received.', requestedDocuments: [{ name: 'Passport Copy', status: 'Submitted' }, { name: 'Hotel Voucher', status: 'Submitted' }, { name: 'CNIC / National ID', status: 'Submitted' }] },
  { id: 'DR-2045', client: 'Priya Sharma', tripNumber: 'TR-6839', tripType: 'Schengen', documents: 'Passport, Bank Statement, Travel History', dueDate: 'Oct 12, 2027', status: 'Overdue', requestDate: 'Oct 04, 2027', assignedTo: 'John Smith', priority: 'High', destination: 'Paris, France', note: 'The requested documents are overdue. Please send a reminder.', requestedDocuments: [{ name: 'Passport Copy', status: 'Pending' }, { name: 'Bank Statement', status: 'Missing' }, { name: 'Travel History', status: 'Missing' }] },
  { id: 'DR-2044', client: 'Henry Parker', tripNumber: 'TR-6838', tripType: 'Hajj', documents: 'Passport, CNIC, Hajj Form, Photo (2)', dueDate: 'Oct 15, 2027', status: 'Partially Submitted', requestDate: 'Oct 06, 2027', assignedTo: 'Aisha Khan', priority: 'Medium', destination: 'Makkah, KSA', note: 'One item is still required to complete the request.', requestedDocuments: [{ name: 'Passport Copy', status: 'Submitted' }, { name: 'CNIC / National ID', status: 'Submitted' }, { name: 'Hajj Application Form', status: 'Pending' }] },
  { id: 'DR-2043', client: 'Olivia Brown', tripNumber: 'TR-6837', tripType: 'Flight', documents: 'Passport, Flight Itinerary, Travel Insurance', dueDate: 'Oct 13, 2027', status: 'Requested', requestDate: 'Oct 07, 2027', assignedTo: 'John Smith', priority: 'Low', destination: 'New York, USA', note: 'Kindly attach the final travel documents.', requestedDocuments: [{ name: 'Passport Copy', status: 'Pending' }, { name: 'Flight Itinerary', status: 'Pending' }, { name: 'Travel Insurance', status: 'Pending' }] },
  { id: 'DR-2042', client: 'Ethan Clark', tripNumber: 'TR-6836', tripType: 'Visit Visa', documents: 'Passport, Travel History, Bank Statement', dueDate: 'Oct 11, 2027', status: 'Closed', requestDate: 'Oct 03, 2027', assignedTo: 'Aisha Khan', priority: 'Low', destination: 'Dubai, UAE', note: 'Request closed by the assigned counsellor.', requestedDocuments: [{ name: 'Passport Copy', status: 'Submitted' }, { name: 'Travel History', status: 'Submitted' }, { name: 'Bank Statement', status: 'Submitted' }] },
]

const requestTabs = [
  { label: 'All Documents', href: '/documents', icon: Layers3 },
  { label: 'Document Checklists', href: '/documents/checklists', icon: FileCheck2 },
  { label: 'Document Requests', href: '/documents/requests', icon: Send, count: 6 },
  { label: 'Review & Verification', href: '/documents/review', icon: CheckCircle2 },
  { label: 'Templates', href: '/documents/templates', icon: Layers3 },
]
const requestViews = ['All Requests', 'Open', 'Overdue', 'Completed'] as const
type RequestView = typeof requestViews[number]

function RequestTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar requests-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, documents..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Layers3 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function DocumentRequestsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [requests, setRequests] = useState(initialRequests)
  const [selectedId, setSelectedId] = useState(initialRequests[0].id)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [tripFilter, setTripFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dueFilter, setDueFilter] = useState('')
  const [assigneeFilter, setAssigneeFilter] = useState('')
  const [activeView, setActiveView] = useState<RequestView>('All Requests')
  const [asideTab, setAsideTab] = useState<'details' | 'history'>('details')
  const [modal, setModal] = useState<'new' | 'update' | 'add-document' | null>(null)
  const [newClient, setNewClient] = useState('')
  const [newDocument, setNewDocument] = useState('')
  const [message, setMessage] = useState('')

  const selectedRequest = requests.find(item => item.id === selectedId) ?? requests[0]
  const filteredRequests = useMemo(() => requests.filter(item => {
    const text = `${item.id} ${item.client} ${item.tripNumber} ${item.documents}`.toLowerCase()
    const matchesView = activeView === 'All Requests'
      || (activeView === 'Open' && !['Closed', 'Submitted'].includes(item.status))
      || (activeView === 'Overdue' && item.status === 'Overdue')
      || (activeView === 'Completed' && ['Submitted', 'Closed'].includes(item.status))
    return text.includes(query.toLowerCase())
      && (!tripFilter || item.tripType === tripFilter)
      && (!statusFilter || item.status === statusFilter)
      && (!dueFilter || item.dueDate.startsWith(dueFilter))
      && (!assigneeFilter || item.assignedTo === assigneeFilter)
      && matchesView
  }), [requests, query, tripFilter, statusFilter, dueFilter, assigneeFilter, activeView])

  const clearFilters = () => {
    setQuery('')
    setTripFilter('')
    setStatusFilter('')
    setDueFilter('')
    setAssigneeFilter('')
    setActiveView('All Requests')
  }

  const updateStatus = (id: string, status: RequestStatus) => {
    setRequests(current => current.map(item => item.id === id ? { ...item, status } : item))
    setMessage(`${id} marked ${status.toLowerCase()}.`)
  }

  const saveModal = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (modal === 'new') {
      if (!newClient.trim()) return
      const request: DocumentRequest = {
        ...initialRequests[1],
        id: `DR-${Date.now().toString().slice(-4)}`,
        client: newClient.trim(),
        status: 'Requested',
        requestDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        documents: newDocument.trim() || 'Passport Copy',
        requestedDocuments: [{ name: newDocument.trim() || 'Passport Copy', status: 'Pending' }],
        note: 'New document request.',
      }
      setRequests(current => [request, ...current])
      setSelectedId(request.id)
      setMessage(`Document request sent to ${request.client}.`)
      setNewClient('')
      setNewDocument('')
    } else if (modal === 'add-document') {
      if (!newDocument.trim()) return
      setRequests(current => current.map(item => item.id === selectedRequest.id ? {
        ...item,
        documents: `${item.documents}, ${newDocument.trim()}`,
        requestedDocuments: [...item.requestedDocuments, { name: newDocument.trim(), status: 'Pending' }],
      } : item))
      setMessage(`${newDocument.trim()} added to ${selectedRequest.id}.`)
      setNewDocument('')
    } else {
      setMessage(`${selectedRequest.id} updated.`)
    }
    setModal(null)
  }

  const sendReminder = (request = selectedRequest) => setMessage(`Reminder sent to ${request.client} for ${request.id}.`)
  const statusClass = (status: RequestStatus) => status.toLowerCase().replace(/\s+/g, '-')

  return <AppShell
    sidebar={<WorkspaceSidebar active="Documents" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<RequestTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="document-requests-page">
      <nav className="requests-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><a href="/documents">Documents</a><ChevronRight size={13} /><b>Document Requests</b></nav>

      <header className="requests-heading">
        <div className="requests-heading-title"><FileText size={33} /><div><h1>Document Requests</h1><p>Create, send, and track document requests to clients for travel bookings, visas, Umrah, Hajj and tour packages.</p></div></div>
        <div className="requests-heading-actions"><button className="client-secondary-button" onClick={() => sendReminder()}><Bell size={15} />Send Reminder</button><button className="client-primary-button" onClick={() => setModal('new')}><Plus size={16} />New Request</button></div>
      </header>

      <nav className="requests-tabs" aria-label="Document sections">{requestTabs.map(({ label, href, icon: Icon, count }) => <a key={href} href={href} className={label === 'Document Requests' ? 'is-active' : ''} aria-current={label === 'Document Requests' ? 'page' : undefined}><Icon size={16} /><span>{label}</span>{count && <b>{count}</b>}</a>)}</nav>

      <section className="requests-metrics" aria-label="Request metrics"><article className="request-metric metric-request-total"><span><Send size={21} /></span><div><b>218</b><small>Total Requests</small></div></article><article className="request-metric metric-request-open"><span><Clock3 size={23} /></span><div><b>132</b><small>Open Requests</small></div></article><article className="request-metric metric-request-overdue"><span><CalendarDays size={22} /></span><div><b>26</b><small>Overdue</small></div></article><article className="request-metric metric-request-complete"><span><CheckCircle2 size={23} /></span><div><b>60</b><small>Completed</small></div></article></section>

      <div className="requests-layout">
        <section className="requests-list-panel" aria-label="Document requests">
          <div className="requests-filters">
            <label className="requests-search"><Search size={15} /><input aria-label="Search requests" placeholder="Search by Client, Booking / Trip No., or Request ID..." value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label><span className="sr-only">Trip type filter</span><select aria-label="Filter by trip type" value={tripFilter} onChange={event => setTripFilter(event.target.value)}><option value="">Trip Type: All</option>{Array.from(new Set(requests.map(item => item.tripType))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Request status filter</span><select aria-label="Filter by request status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="">Status: All</option>{Array.from(new Set(requests.map(item => item.status))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label className="requests-date-filter"><CalendarDays size={14} /><select aria-label="Filter by due date" value={dueFilter} onChange={event => setDueFilter(event.target.value)}><option value="">Due Date: All</option><option value="Oct">Oct 2027</option><option value="Nov">Nov 2027</option></select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Assigned to filter</span><select aria-label="Filter by assignee" value={assigneeFilter} onChange={event => setAssigneeFilter(event.target.value)}><option value="">Assigned To: All</option>{Array.from(new Set(requests.map(item => item.assignedTo))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <button className="requests-icon-button" aria-label="Apply filters" onClick={() => setMessage('Request filters applied.')}><Filter size={15} /></button>
            <button className="requests-icon-button" aria-label="Reset filters" onClick={clearFilters}><span aria-hidden="true">↻</span></button>
          </div>

          <nav className="request-status-tabs" aria-label="Request status">{requestViews.map((view, index) => {
            const count = [218, 132, 26, 60][index]
            return <button key={view} className={activeView === view ? 'is-active' : ''} onClick={() => setActiveView(view)}>{view} ({count})</button>
          })}</nav>

          <div className="requests-table-wrap"><table className="requests-table"><thead><tr><th><input type="checkbox" aria-label="Select all visible requests" checked={filteredRequests.length > 0 && filteredRequests.every(item => checkedIds.includes(item.id))} onChange={() => setCheckedIds(current => filteredRequests.every(item => current.includes(item.id)) ? current.filter(id => !filteredRequests.some(item => item.id === id)) : [...new Set([...current, ...filteredRequests.map(item => item.id)])])} /></th><th>Request ID</th><th>Client Name</th><th>Trip / Booking No.</th><th>Trip Type</th><th>Requested Documents</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{filteredRequests.map(item => <tr key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => setSelectedId(item.id)}>
              <td><input type="checkbox" aria-label={`Select ${item.id}`} checked={checkedIds.includes(item.id)} onClick={event => event.stopPropagation()} onChange={() => setCheckedIds(current => current.includes(item.id) ? current.filter(id => id !== item.id) : [...current, item.id])} /></td>
              <td><button className="request-id-link" onClick={event => { event.stopPropagation(); setSelectedId(item.id) }}>{item.id}</button></td><td className="request-client-name">{item.client}</td><td>{item.tripNumber}</td><td><span className={`request-trip trip-${item.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{item.tripType}</span></td><td className="request-documents-cell">{item.documents}</td><td><span className="request-due-date"><CalendarDays size={12} />{item.dueDate}</span></td><td><span className={`request-status status-${statusClass(item.status)}`}>{item.status}</span></td>
              <td><div className="request-row-actions"><button aria-label={`View ${item.id}`} onClick={event => { event.stopPropagation(); setSelectedId(item.id) }}><Eye size={14} /></button><button aria-label={`Update ${item.id}`} onClick={event => { event.stopPropagation(); setSelectedId(item.id); setModal('update') }}><Pencil size={14} /></button><button aria-label={`Send reminder for ${item.id}`} onClick={event => { event.stopPropagation(); sendReminder(item) }}><Send size={14} /></button><details className="request-row-menu"><summary aria-label={`More actions for ${item.id}`} onClick={event => event.stopPropagation()}><MoreHorizontal size={15} /></summary><div><button onClick={() => { setSelectedId(item.id); setModal('update') }}>Update request</button><button onClick={() => updateStatus(item.id, 'Closed')}>Close request</button></div></details></div></td>
            </tr>)}{filteredRequests.length === 0 && <tr><td className="requests-empty" colSpan={9}>No requests match the selected filters.</td></tr>}</tbody>
          </table></div>
          <footer className="requests-pagination"><span>Showing <b>{filteredRequests.length ? `1–${filteredRequests.length}` : '0'}</b> of <b>{filteredRequests.length === requests.length ? '218' : filteredRequests.length}</b> requests</span><label>Rows per page: <select defaultValue="10" aria-label="Rows per page"><option>10</option><option>25</option><option>50</option></select><ChevronDown size={12} /></label><div><button aria-label="Previous page" disabled><ChevronLeft size={15} /></button><button className="is-current">1</button><button>2</button><button>3</button><button>4</button><span>…</span><button>22</button><button aria-label="Next page"><ChevronRight size={15} /></button></div></footer>
        </section>

        <aside className="requests-aside">
          <section className="request-details-card">
            <div className="request-detail-tabs"><button className={asideTab === 'details' ? 'is-active' : ''} onClick={() => setAsideTab('details')}><FileText size={14} />Request Details</button><button className={asideTab === 'history' ? 'is-active' : ''} onClick={() => setAsideTab('history')}><History size={14} />Request History</button></div>
            {asideTab === 'details' ? <>
              <div className="request-detail-id"><span><Send size={16} />{selectedRequest.id}</span><b className={`request-status status-${statusClass(selectedRequest.status)}`}>{selectedRequest.status}</b></div>
              <dl className="request-details-grid"><div><dt>Client</dt><dd>{selectedRequest.client}</dd></div><div><dt>Request Date</dt><dd>{selectedRequest.requestDate}</dd></div><div><dt>Booking / Trip No.</dt><dd>{selectedRequest.tripNumber}</dd></div><div><dt>Due Date</dt><dd>{selectedRequest.dueDate}</dd></div><div><dt>Trip Type</dt><dd><span className={`request-trip trip-${selectedRequest.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{selectedRequest.tripType}</span></dd></div><div><dt>Assigned To</dt><dd>{selectedRequest.assignedTo}</dd></div><div><dt>Destination</dt><dd>{selectedRequest.destination}</dd></div><div><dt>Priority</dt><dd><span className={`request-priority priority-${selectedRequest.priority.toLowerCase()}`}>{selectedRequest.priority}</span></dd></div></dl>
              <div className="requested-documents"><header><FileText size={16} /><h2>Requested Documents ({selectedRequest.requestedDocuments.length})</h2><button onClick={() => setModal('add-document')}><Plus size={13} />Add Document</button></header><ul>{selectedRequest.requestedDocuments.map(item => <li key={item.name}><span className={`requested-doc-icon doc-${item.status.toLowerCase()}`}>{item.status === 'Submitted' ? <CheckCircle2 size={13} /> : item.status === 'Pending' ? <Clock3 size={13} /> : <CircleX size={13} />}</span><span>{item.name}</span><b className={`requested-doc-status doc-${item.status.toLowerCase()}`}>{item.status}</b><button aria-label={`View ${item.name}`} onClick={() => setMessage(`${item.name} selected.`)}><Eye size={14} /></button></li>)}</ul></div>
              <section className="request-note"><header><FileText size={15} /><h2>Request Note</h2></header><p>{selectedRequest.note}</p></section>
              <div className="request-detail-actions"><button className="client-primary-button" onClick={() => sendReminder()}><Bell size={14} />Send Reminder</button><button className="client-secondary-button" onClick={() => setModal('update')}><Pencil size={14} />Update Request</button><button className="client-secondary-button" onClick={() => updateStatus(selectedRequest.id, 'Closed')}><Check size={14} />Close Request</button></div>
            </> : <div className="request-history"><article><CheckCircle2 size={15} /><div><b>Request created</b><span>{selectedRequest.requestDate} · {selectedRequest.assignedTo}</span></div></article><article><Send size={15} /><div><b>Request sent to client</b><span>{selectedRequest.requestDate} · Email notification</span></div></article>{selectedRequest.requestedDocuments.filter(item => item.status === 'Submitted').map(item => <article key={item.name}><CheckCircle2 size={15} /><div><b>{item.name} received</b><span>Client uploaded · Document received</span></div></article>)}<button className="client-secondary-button" onClick={() => sendReminder()}><Bell size={14} />Send Reminder</button></div>}
          </section>
        </aside>
      </div>

      {message && <div className="requests-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {modal && <div className="requests-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModal(null) }}><section className="requests-modal" role="dialog" aria-modal="true" aria-labelledby="request-modal-title">
        <header><div><FileCheck2 size={18} /><h2 id="request-modal-title">{modal === 'new' ? 'Create Document Request' : modal === 'add-document' ? 'Add Requested Document' : 'Update Document Request'}</h2></div><button aria-label="Close dialog" onClick={() => setModal(null)}><X size={17} /></button></header>
        <form onSubmit={saveModal}>
          {modal === 'new' && <label>Client name<input required value={newClient} onChange={event => setNewClient(event.target.value)} placeholder="Enter client name" /></label>}
          {modal === 'update' && <label>Request status<select defaultValue={selectedRequest.status} onChange={event => setRequests(current => current.map(item => item.id === selectedRequest.id ? { ...item, status: event.target.value as RequestStatus } : item))}>{(['Partially Submitted', 'Requested', 'Submitted', 'Overdue', 'Closed'] as RequestStatus[]).map(status => <option key={status}>{status}</option>)}</select></label>}
          {(modal === 'new' || modal === 'add-document') && <label>{modal === 'new' ? 'Requested document' : 'Document name'}<input required value={newDocument} onChange={event => setNewDocument(event.target.value)} placeholder="e.g. Passport Copy" /></label>}
          {modal === 'new' && <label>Trip type<select defaultValue="Umrah">{['Umrah', 'Visit Visa', 'Tour Package', 'Schengen', 'Hajj', 'Flight'].map(value => <option key={value}>{value}</option>)}</select></label>}
          {modal === 'new' && <label>Due date<input type="date" defaultValue="2027-10-15" /></label>}
          {modal === 'new' && <label>Request note<textarea rows={3} placeholder="Add instructions for the client..." /></label>}
          <footer><button type="button" className="client-secondary-button" onClick={() => setModal(null)}>Cancel</button><button type="submit" className="client-primary-button">{modal === 'new' ? 'Send Request' : modal === 'add-document' ? 'Add Document' : 'Save Changes'}</button></footer>
        </form>
      </section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'View documents') window.location.href = '/documents'
      if (command.toLowerCase().includes('document')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default DocumentRequestsPage

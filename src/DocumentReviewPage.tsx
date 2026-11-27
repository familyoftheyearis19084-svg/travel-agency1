import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  CircleX, Clock3, Download, Eye, FileCheck2, FileText, Filter, History, Home,
  Layers3, MapPin, Menu, Plus, RotateCw, Search, Send, ShieldCheck, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentReviewPage.css'

type ReviewStatus = 'Pending' | 'Approved' | 'Rejected'
type ReviewDocument = {
  id: string
  name: string
  client: string
  trip: string
  tripType: string
  status: ReviewStatus
  uploadedOn: string
  uploadedBy: string
  fileType: string
  comments: string
}

const initialReviewDocuments: ReviewDocument[] = [
  { id: 'RV-6842-01', name: 'Passport Copy', client: 'Michael Lee', trip: 'TR-6842', tripType: 'Umrah', status: 'Pending', uploadedOn: 'Oct 10, 2027 · 02:14 PM', uploadedBy: 'Client Portal', fileType: 'PDF', comments: '' },
  { id: 'RV-6841-02', name: 'CNIC / National ID', client: 'Sarah Collins', trip: 'TR-6841', tripType: 'Visit Visa', status: 'Pending', uploadedOn: 'Oct 10, 2027 · 01:42 PM', uploadedBy: 'Client Portal', fileType: 'PDF', comments: '' },
  { id: 'RV-6840-03', name: 'Bank Statement', client: 'Daniel Ahmed', trip: 'TR-6840', tripType: 'Tour Package', status: 'Pending', uploadedOn: 'Oct 09, 2027 · 04:32 PM', uploadedBy: 'Aisha Khan', fileType: 'XLS', comments: '' },
  { id: 'RV-6839-04', name: 'Visa Application Form', client: 'Priya Sharma', trip: 'TR-6839', tripType: 'Schengen', status: 'Pending', uploadedOn: 'Oct 09, 2027 · 11:10 AM', uploadedBy: 'Client Portal', fileType: 'PDF', comments: '' },
  { id: 'RV-6838-05', name: 'Travel Insurance', client: 'Henry Parker', trip: 'TR-6838', tripType: 'Hajj', status: 'Pending', uploadedOn: 'Oct 08, 2027 · 09:25 AM', uploadedBy: 'Client Portal', fileType: 'PDF', comments: '' },
  { id: 'RV-6837-06', name: 'Hotel Booking', client: 'Olivia Brown', trip: 'TR-6837', tripType: 'Flight', status: 'Pending', uploadedOn: 'Oct 08, 2027 · 09:04 AM', uploadedBy: 'Sarah Collins', fileType: 'PDF', comments: '' },
]

const reviewTabs = [
  { label: 'All Documents', href: '/documents', icon: Layers3 },
  { label: 'Document Checklists', href: '/documents/checklists', icon: FileCheck2 },
  { label: 'Document Requests', href: '/documents/requests', icon: Send, count: 6 },
  { label: 'Review & Verification', href: '/documents/review', icon: ShieldCheck },
  { label: 'Templates', href: '/documents/templates', icon: Layers3 },
]

function ReviewTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar review-topbar">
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

function DocumentReviewPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [documents, setDocuments] = useState(initialReviewDocuments)
  const [selectedId, setSelectedId] = useState(initialReviewDocuments[0].id)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [queueTab, setQueueTab] = useState<ReviewStatus>('Pending')
  const [query, setQuery] = useState('')
  const [asideTab, setAsideTab] = useState<'verification' | 'history'>('verification')
  const [decision, setDecision] = useState<'Approved' | 'Rejected' | ''>('')
  const [comments, setComments] = useState('')
  const [pageNumber, setPageNumber] = useState(1)
  const [pageCount, setPageCount] = useState(2)
  const [zoom, setZoom] = useState(100)
  const [message, setMessage] = useState('')
  const [newVerificationOpen, setNewVerificationOpen] = useState(false)
  const [newDocumentName, setNewDocumentName] = useState('')
  const selectedDocument = documents.find(item => item.id === selectedId) ?? documents[0]

  const queueDocuments = useMemo(() => documents.filter(item => item.status === queueTab && `${item.client} ${item.trip} ${item.name}`.toLowerCase().includes(query.toLowerCase())), [documents, queueTab, query])
  const toggleChecked = (id: string) => setCheckedIds(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])

  const verifySelected = (status: ReviewStatus) => {
    if (!selectedDocument) return
    setDocuments(current => current.map(item => item.id === selectedId ? { ...item, status, comments } : item))
    setMessage(`${selectedDocument.name} marked ${status.toLowerCase()}.`)
    setDecision('')
  }

  const saveAndNext = () => {
    if (!selectedDocument || !decision) {
      setMessage('Choose Approve or Reject before confirming verification.')
      return
    }
    const currentIndex = queueDocuments.findIndex(item => item.id === selectedId)
    verifySelected(decision)
    const nextDocument = queueDocuments.find((_, index) => index > currentIndex)
    if (nextDocument) {
      setSelectedId(nextDocument.id)
      setDecision('')
      setComments('')
    }
  }

  const bulkReview = () => {
    if (!checkedIds.length) {
      setMessage('Select documents from the review queue first.')
      return
    }
    setDocuments(current => current.map(item => checkedIds.includes(item.id) ? { ...item, status: 'Approved' } : item))
    setMessage(`${checkedIds.length} document${checkedIds.length === 1 ? '' : 's'} approved.`)
    setCheckedIds([])
  }

  const addVerification = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = newDocumentName.trim()
    if (!name) return
    const newItem: ReviewDocument = {
      id: `RV-${Date.now().toString().slice(-6)}`,
      name,
      client: 'Michael Lee',
      trip: 'TR-6842',
      tripType: 'Umrah',
      status: 'Pending',
      uploadedOn: 'Just now',
      uploadedBy: 'Administrator',
      fileType: 'PDF',
      comments: '',
    }
    setDocuments(current => [newItem, ...current])
    setSelectedId(newItem.id)
    setQueueTab('Pending')
    setNewDocumentName('')
    setNewVerificationOpen(false)
    setMessage(`${name} added to the review queue.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Documents" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ReviewTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="document-review-page">
      <nav className="review-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><a href="/documents">Documents</a><ChevronRight size={13} /><b>Review &amp; Verification</b></nav>

      <header className="review-heading">
        <div className="review-heading-title"><FileText size={33} /><div><h1>Review &amp; Verification</h1><p>Review, verify and manage uploaded travel and visa documents.</p></div></div>
        <div className="review-heading-actions"><button className="client-secondary-button" onClick={bulkReview}><Layers3 size={15} />Bulk Review{checkedIds.length > 0 ? ` (${checkedIds.length})` : ''}</button><button className="client-primary-button" onClick={() => setNewVerificationOpen(true)}><Plus size={16} />New Verification</button></div>
      </header>

      <nav className="review-tabs" aria-label="Document sections">{reviewTabs.map(({ label, href, icon: Icon, count }) => <a key={href} href={href} className={label === 'Review & Verification' ? 'is-active' : ''} aria-current={label === 'Review & Verification' ? 'page' : undefined}><Icon size={16} /><span>{label}</span>{count && <b>{count}</b>}</a>)}</nav>

      <div className="review-workspace">
        <section className="review-queue-panel">
          <header className="review-queue-heading"><h2><FileText size={17} />Documents for Review ({queueTab === 'Pending' ? 132 : queueTab === 'Approved' ? 918 : 26})</h2><button aria-label="Filter documents" onClick={() => setMessage('Use the search field to refine this review queue.')}><Filter size={15} /></button></header>
          <nav className="review-queue-tabs" aria-label="Review status">{(['Pending', 'Approved', 'Rejected'] as ReviewStatus[]).map((tab, index) => <button key={tab} className={queueTab === tab ? 'is-active' : ''} onClick={() => setQueueTab(tab)}>{tab} ({[132, 918, 26][index]})</button>)}</nav>
          <label className="review-queue-search"><Search size={14} /><input aria-label="Search review queue" placeholder="Search by client, trip no. or document..." value={query} onChange={event => setQuery(event.target.value)} /></label>
          <div className="review-queue-list">{queueDocuments.map(item => <article key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => { setSelectedId(item.id); setDecision(''); setComments(item.comments) }}>
            <span className={`review-file-icon ${item.fileType === 'XLS' ? 'is-spreadsheet' : ''}`}><FileText size={18} /></span><div className="review-queue-copy"><b>{item.name}</b><span>{item.client} · {item.trip}</span><small>{item.tripType}</small></div><span className={`review-queue-status queue-${item.status.toLowerCase()}`}>{item.status}</span><input aria-label={`Select ${item.name}`} type="checkbox" checked={checkedIds.includes(item.id)} onClick={event => event.stopPropagation()} onChange={() => toggleChecked(item.id)} />
          </article>)}{queueDocuments.length === 0 && <div className="review-queue-empty">No documents in this queue.</div>}</div>
          <footer className="review-queue-pagination"><button aria-label="Previous queue page" disabled><ChevronLeft size={16} /></button><button className="is-current">1</button><button>2</button><button>3</button><button>4</button><span>…</span><button>27</button><button aria-label="Next queue page"><ChevronRight size={16} /></button></footer>
        </section>

        <section className="review-preview-panel">
          <header className="review-preview-heading"><div><FileText size={18} /><h2>{selectedDocument?.name ?? 'Document Preview'}</h2></div><span>{selectedDocument?.trip ?? '—'}</span></header>
          <div className="review-preview-toolbar"><div><span>{pageNumber}</span><i>/</i><span>{pageCount}</span></div><div><button aria-label="Zoom out" onClick={() => setZoom(value => Math.max(50, value - 10))}><ZoomOut size={14} /></button><span>{zoom}%</span><button aria-label="Zoom in" onClick={() => setZoom(value => Math.min(150, value + 10))}><ZoomIn size={14} /></button></div><div><button aria-label="Rotate document" onClick={() => setMessage('Preview rotation updated.')}><RotateCw size={15} /></button><button aria-label="Download document" onClick={() => setMessage(`${selectedDocument?.name ?? 'Document'} download started.`)}><Download size={15} /></button><button aria-label="Open document preview" onClick={() => setMessage('Full-screen preview is unavailable for sample documents.')}><Eye size={15} /></button></div></div>
          <div className="review-document-stage"><div className="review-document-sheet"><div className="review-document-mark"><FileText size={27} /><span>DOCUMENT PREVIEW</span></div><div className="review-document-redaction"><i /><i /><i /><i /></div><div className="review-document-fields"><span>Document type</span><b>{selectedDocument?.name ?? 'Passport Copy'}</b><span>Client</span><b>{selectedDocument?.client ?? '—'}</b><span>Travel reference</span><b>{selectedDocument?.trip ?? '—'}</b><span>Verification copy</span><b>REDACTED SAMPLE</b></div><div className="review-document-watermark">SAMPLE PREVIEW</div><small>Preview content is masked in this demo.</small></div></div>
          <div className="review-page-thumbnails"><button className={pageNumber === 1 ? 'is-selected' : ''} onClick={() => setPageNumber(1)}><div><FileText size={22} /><span>MASKED PAGE</span></div><b>Page 1</b></button>{Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => <button key={index + 2} className={pageNumber === index + 2 ? 'is-selected' : ''} onClick={() => setPageNumber(index + 2)}><div><FileText size={22} /><span>MASKED PAGE</span></div><b>Page {index + 2}</b></button>)}<button className="review-add-page" onClick={() => { setPageCount(count => count + 1); setPageNumber(pageCount + 1) }}><Plus size={17} /><span>Add Page</span></button></div>
        </section>

        <aside className="review-information-panel">
          <section className="review-info-card"><header><FileText size={17} /><h2>Document Information</h2></header><dl><div><dt>Client Name</dt><dd>{selectedDocument?.client ?? '—'}</dd></div><div><dt>Trip / Booking No.</dt><dd>{selectedDocument?.trip ?? '—'}</dd></div><div><dt>Trip Type</dt><dd><span className="review-trip-chip">{selectedDocument?.tripType ?? '—'}</span></dd></div><div><dt>Document Type</dt><dd>{selectedDocument?.name ?? '—'}</dd></div><div><dt>Uploaded On</dt><dd>{selectedDocument?.uploadedOn ?? '—'}</dd></div><div><dt>Uploaded By</dt><dd>{selectedDocument?.uploadedBy ?? '—'}</dd></div></dl></section>
          <section className="review-action-card">
            <nav className="review-action-tabs"><button className={asideTab === 'verification' ? 'is-active' : ''} onClick={() => setAsideTab('verification')}><ShieldCheck size={14} />Verification</button><button className={asideTab === 'history' ? 'is-active' : ''} onClick={() => setAsideTab('history')}><History size={14} />Review History</button></nav>
            {asideTab === 'verification' ? <div className="review-form"><b>Verification Status</b><div className="review-decision-options"><button className={decision === 'Approved' ? 'is-approved' : ''} onClick={() => setDecision('Approved')}><CheckCircle2 size={16} />Verify (Approve)</button><button className={decision === 'Rejected' ? 'is-rejected' : ''} onClick={() => setDecision('Rejected')}><CircleX size={16} />Reject</button></div><label>Reviewer Comments (Optional)<textarea maxLength={500} rows={4} placeholder="Add verification comments..." value={comments} onChange={event => setComments(event.target.value)} /></label><div className="review-comment-count">{comments.length} / 500</div><div className="review-form-actions"><button className="client-primary-button" onClick={() => decision ? verifySelected(decision) : setMessage('Choose Approve or Reject before confirming verification.')}><Check size={15} />Confirm Verification</button><button className="client-secondary-button" onClick={saveAndNext}>Save &amp; Next <ChevronRight size={15} /></button></div></div> : <div className="review-history-list"><article><Clock3 size={14} /><div><b>Document received</b><span>{selectedDocument?.uploadedOn}</span></div></article>{selectedDocument?.status !== 'Pending' && <article><CheckCircle2 size={14} /><div><b>{selectedDocument?.status} by James Carter</b><span>Review decision saved</span></div></article>}<article><Eye size={14} /><div><b>Opened for review</b><span>Current session</span></div></article></div>}
          </section>
        </aside>
      </div>

      {message && <div className="review-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {newVerificationOpen && <div className="review-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setNewVerificationOpen(false) }}><section className="review-modal" role="dialog" aria-modal="true" aria-labelledby="new-verification-title"><header><div><ShieldCheck size={18} /><h2 id="new-verification-title">New Verification</h2></div><button aria-label="Close dialog" onClick={() => setNewVerificationOpen(false)}><X size={17} /></button></header><form onSubmit={addVerification}><label>Document name<input required value={newDocumentName} onChange={event => setNewDocumentName(event.target.value)} placeholder="e.g. Passport Copy" /></label><label>Trip / Booking No.<select defaultValue="TR-6842"><option>TR-6842</option><option>TR-6841</option><option>TR-6840</option></select></label><p>This creates a sample verification item in the pending review queue.</p><footer><button type="button" className="client-secondary-button" onClick={() => setNewVerificationOpen(false)}>Cancel</button><button type="submit" className="client-primary-button">Add to Review</button></footer></form></section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'View documents') window.location.href = '/documents'
      if (command.toLowerCase().includes('document')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default DocumentReviewPage

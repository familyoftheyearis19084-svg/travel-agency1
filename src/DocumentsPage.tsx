import { useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import {
  Bell, BriefcaseBusiness, Building2, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, CircleX, Clock3, Download, FileCheck2, FileText,
  Filter, FolderOpen, Home, Layers3, MapPin, Menu, MoreHorizontal, Search,
  ScanLine, UploadCloud, UserRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentsPage.css'

type DocumentStatus = 'Verified' | 'Pending' | 'Rejected'
type DocumentType = 'Passport' | 'Identification' | 'Education' | 'Financial' | 'Employment' | 'Photograph' | 'Medical' | 'Clearance' | 'Travel' | 'Sponsorship'
type ClientDocument = {
  id: string
  name: string
  client: string
  clientId: string
  type: DocumentType
  visaCase: string
  visaType: string
  uploaded: string
  expiry: string
  status: DocumentStatus
  applicationStatus: string
  requiredDocs: string
}

const sampleDocuments: ClientDocument[] = [
  { id: 'DOC-1001', name: 'Passport_Copy.pdf', client: 'Emily Rogers', clientId: 'CL-2839', type: 'Passport', visaCase: 'APP-1042', visaType: 'Study Visa', uploaded: 'Dec 15, 2026', expiry: 'Dec 14, 2031', status: 'Verified', applicationStatus: 'In Review', requiredDocs: '12 / 14' },
  { id: 'DOC-1002', name: 'CNIC.pdf', client: 'Daniel Ahmed', clientId: 'CL-2837', type: 'Identification', visaCase: 'APP-1042', visaType: 'Work Visa', uploaded: 'Dec 15, 2026', expiry: 'Dec 14, 2031', status: 'Verified', applicationStatus: 'Under Review', requiredDocs: '12 / 14' },
  { id: 'DOC-1003', name: 'Educational_Certificate.pdf', client: 'Priya Sharma', clientId: 'CL-2836', type: 'Education', visaCase: 'APP-1042', visaType: 'Study Visa', uploaded: 'Dec 14, 2026', expiry: '—', status: 'Verified', applicationStatus: 'Submitted', requiredDocs: '10 / 12' },
  { id: 'DOC-1004', name: 'Bank_Statement.pdf', client: 'Michael Lee', clientId: 'CL-2835', type: 'Financial', visaCase: 'APP-1042', visaType: 'Permanent Residence', uploaded: 'Dec 14, 2026', expiry: '—', status: 'Pending', applicationStatus: 'In Review', requiredDocs: '11 / 14' },
  { id: 'DOC-1005', name: 'Offer_Letter.pdf', client: 'Noah Bennett', clientId: 'CL-2834', type: 'Employment', visaCase: 'APP-1042', visaType: 'Work Visa', uploaded: 'Dec 12, 2026', expiry: '—', status: 'Verified', applicationStatus: 'In Progress', requiredDocs: '9 / 12' },
  { id: 'DOC-1006', name: 'Photograph.jpg', client: 'Sarah Collins', clientId: 'CL-2833', type: 'Photograph', visaCase: 'APP-1042', visaType: 'Study Visa', uploaded: 'Dec 12, 2026', expiry: 'Dec 12, 2028', status: 'Verified', applicationStatus: 'In Review', requiredDocs: '12 / 14' },
  { id: 'DOC-1007', name: 'Medical_Report.pdf', client: 'Olivia Brown', clientId: 'CL-2832', type: 'Medical', visaCase: 'APP-1043', visaType: 'Family Sponsorship', uploaded: 'Dec 11, 2026', expiry: 'Dec 11, 2027', status: 'Pending', applicationStatus: 'Documents Pending', requiredDocs: '8 / 12' },
  { id: 'DOC-1008', name: 'Police_Clearance.pdf', client: 'Kevin Martin', clientId: 'CL-2831', type: 'Clearance', visaCase: 'APP-1043', visaType: 'Visitor Visa', uploaded: 'Dec 10, 2026', expiry: '—', status: 'Verified', applicationStatus: 'In Review', requiredDocs: '12 / 14' },
  { id: 'DOC-1009', name: 'Travel_History.pdf', client: 'William Scott', clientId: 'CL-2830', type: 'Travel', visaCase: 'APP-1044', visaType: 'Corporate Relocation', uploaded: 'Dec 10, 2026', expiry: 'Dec 10, 2031', status: 'Rejected', applicationStatus: 'Action Required', requiredDocs: '7 / 12' },
  { id: 'DOC-1010', name: 'Sponsorship_Letter.pdf', client: 'Ava Mitchell', clientId: 'CL-2829', type: 'Sponsorship', visaCase: 'APP-1044', visaType: 'Study Visa', uploaded: 'Dec 09, 2026', expiry: '—', status: 'Verified', applicationStatus: 'Submitted', requiredDocs: '12 / 14' },
]

const allDocuments: ClientDocument[] = Array.from({ length: 1248 }, (_, index) => {
  const sample = sampleDocuments[index % sampleDocuments.length]
  if (index < sampleDocuments.length) return sample
  const extensionIndex = sample.name.lastIndexOf('.')
  const fileName = `${sample.name.slice(0, extensionIndex)}_${String(index + 1).padStart(4, '0')}${sample.name.slice(extensionIndex)}`
  return {
    ...sample,
    id: `DOC-${String(1001 + index).padStart(4, '0')}`,
    name: fileName,
    visaCase: `APP-${1042 + Math.floor(index / 10)}`,
  }
})

const documentTypes = ['Passport', 'Identification', 'Education', 'Financial', 'Employment', 'Photograph', 'Medical', 'Clearance', 'Travel', 'Sponsorship']
const clientNames = ['Emily Rogers', 'Daniel Ahmed', 'Priya Sharma', 'Michael Lee', 'Noah Bennett', 'Sarah Collins', 'Olivia Brown', 'Kevin Martin', 'William Scott', 'Ava Mitchell']
const caseNumbers = ['APP-1042', 'APP-1043', 'APP-1044']

function DocumentsTopbar({ onMenuClick, query, onQueryChange }: { onMenuClick: () => void; query: string; onQueryChange: (value: string) => void }) {
  return <header className="client-topbar documents-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, leads, cases, applications, documents..." aria-label="Global search" value={query} onChange={event => onQueryChange(event.target.value)} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function formatStatus(status: DocumentStatus) {
  return <span className={`document-status document-status--${status.toLowerCase()}`}><i />{status}</span>
}

function DocumentsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [tableQuery, setTableQuery] = useState('')
  const [clientFilter, setClientFilter] = useState('')
  const [caseFilter, setCaseFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [documents, setDocuments] = useState(allDocuments)
  const [selectedId, setSelectedId] = useState('DOC-1002')
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [message, setMessage] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const filteredDocuments = useMemo(() => documents.filter(document => {
    const searchText = `${document.name} ${document.client} ${document.clientId} ${document.visaCase}`.toLowerCase()
    return searchText.includes(tableQuery.toLowerCase())
      && (!clientFilter || document.client === clientFilter)
      && (!caseFilter || document.visaCase === caseFilter)
      && (!typeFilter || document.type === typeFilter)
      && (!statusFilter || document.status === statusFilter)
  }), [documents, tableQuery, clientFilter, caseFilter, typeFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / pageSize))
  const visibleDocuments = filteredDocuments.slice((page - 1) * pageSize, page * pageSize)
  const selectedDocument = filteredDocuments.find(document => document.id === selectedId) ?? visibleDocuments[0]
  const addedDocuments = Math.max(0, documents.length - allDocuments.length)

  const clearFilters = () => {
    setQuery('')
    setTableQuery('')
    setClientFilter('')
    setCaseFilter('')
    setTypeFilter('')
    setStatusFilter('')
    setPage(1)
  }

  const uploadFiles = (files: FileList | null) => {
    const file = files?.[0]
    if (!file) return
    const validType = /\.(pdf|jpe?g|png)$/i.test(file.name)
    if (!validType) {
      setMessage('Choose a PDF, JPG, or PNG file.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setMessage('File must be 10 MB or smaller.')
      return
    }
    const newDocument: ClientDocument = {
      ...sampleDocuments[0],
      id: `DOC-${Date.now()}`,
      name: file.name,
      uploaded: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'Pending',
    }
    setDocuments(current => [newDocument, ...current])
    setTableQuery('')
    setClientFilter('')
    setCaseFilter('')
    setTypeFilter('')
    setStatusFilter('')
    setSelectedId(newDocument.id)
    setPage(1)
    setMessage(`${file.name} added to documents.`)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    uploadFiles(event.target.files)
    event.currentTarget.value = ''
  }
  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragging(false)
    uploadFiles(event.dataTransfer.files)
  }

  const exportCsv = () => {
    const header = ['Document Name', 'Client Name', 'Document Type', 'Visa Case', 'Uploaded On', 'Expiry Date', 'Status']
    const lines = filteredDocuments.map(document => [document.name, document.client, document.type, document.visaCase, document.uploaded, document.expiry, document.status])
    const csv = [header, ...lines].map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'client-documents.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Document list exported.')
  }

  const toggleChecked = (documentId: string) => {
    setCheckedIds(current => current.includes(documentId) ? current.filter(id => id !== documentId) : [...current, documentId])
    setSelectedId(documentId)
  }

  const pageButtons = totalPages <= 6
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [1, 2, 3, 4, 5, totalPages]

  return <AppShell
    sidebar={<WorkspaceSidebar active="Clients" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<DocumentsTopbar onMenuClick={() => setMenuOpen(true)} query={query} onQueryChange={setQuery} />}
  >
    <div className="client-documents-page">
      <nav className="documents-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><a href="/clients">Clients</a><ChevronRight size={12} /><b>Documents</b></nav>

      <header className="documents-page-heading">
        <div className="documents-heading-title"><FileText size={28} /><div><h1>Client Documents</h1><p>Manage, upload, verify, and organize client documents for visa cases and applications.</p></div></div>
        <div className="documents-heading-actions">
          <input ref={fileInputRef} className="documents-hidden-input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
          <button className="client-primary-button" onClick={() => fileInputRef.current?.click()}><UploadCloud size={15} /> Upload Document</button>
          <button className="client-secondary-button" onClick={() => setMessage('Scanner is not connected. Upload a scanned file from your device instead.')}><ScanLine size={15} /> Scan</button>
          <details className="documents-more-menu"><summary>More Actions <ChevronDown size={14} /></summary><div><button onClick={exportCsv}><Download size={14} /> Export documents</button><button onClick={() => setMessage(`${checkedIds.length} document${checkedIds.length === 1 ? '' : 's'} selected.`)}><Check size={14} /> Review selected</button></div></details>
        </div>
      </header>

      <section className="documents-kpis" aria-label="Document metrics">
        <article className="documents-kpi"><span className="documents-kpi-icon red"><FileText size={19} /></span><div><b>{documents.length.toLocaleString()}</b><span>Total Documents</span></div></article>
        <article className="documents-kpi"><span className="documents-kpi-icon green"><CheckCircle2 size={21} /></span><div><b>1,056</b><span>Verified</span></div></article>
        <article className="documents-kpi"><span className="documents-kpi-icon amber"><Clock3 size={21} /></span><div><b>{(112 + addedDocuments).toLocaleString()}</b><span>Pending Review</span></div></article>
        <article className="documents-kpi"><span className="documents-kpi-icon rose"><CircleX size={21} /></span><div><b>38</b><span>Rejected</span></div></article>
        <article className="documents-kpi"><span className="documents-kpi-icon purple"><Layers3 size={20} /></span><div><b>42</b><span>Expiring Soon</span></div></article>
      </section>

      <div className="documents-workspace">
        <section className="documents-list-panel" aria-label="Client documents">
          <div className="documents-filters">
            <label className="documents-search"><Search size={15} /><input aria-label="Search documents" placeholder="Search documents by name, client, or case number..." value={tableQuery} onChange={event => { setTableQuery(event.target.value); setPage(1) }} /></label>
            <label><span className="sr-only">Client filter</span><select aria-label="Filter by client" value={clientFilter} onChange={event => { setClientFilter(event.target.value); setPage(1) }}><option value="">Client: All Clients</option>{clientNames.map(name => <option key={name}>{name}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Visa case filter</span><select aria-label="Filter by visa case" value={caseFilter} onChange={event => { setCaseFilter(event.target.value); setPage(1) }}><option value="">Visa Case: All Cases</option>{caseNumbers.map(number => <option key={number}>{number}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Document type filter</span><select aria-label="Filter by document type" value={typeFilter} onChange={event => { setTypeFilter(event.target.value); setPage(1) }}><option value="">Document Type: All Types</option>{documentTypes.map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Status filter</span><select aria-label="Filter by status" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option value="">Status: All</option><option>Verified</option><option>Pending</option><option>Rejected</option></select><ChevronDown size={13} /></label>
            <button className="documents-filter-button" aria-label="Apply filters" onClick={() => setPage(1)}><Filter size={15} /></button>
            <button className="documents-reset-button" onClick={clearFilters}>Reset</button>
          </div>

          <div className="documents-table-wrap">
            <table className="documents-table">
              <thead><tr>
                <th><input type="checkbox" aria-label="Select all visible documents" checked={visibleDocuments.length > 0 && visibleDocuments.every(item => checkedIds.includes(item.id))} onChange={() => setCheckedIds(current => visibleDocuments.every(item => current.includes(item.id)) ? current.filter(id => !visibleDocuments.some(item => item.id === id)) : [...new Set([...current, ...visibleDocuments.map(item => item.id)])])} /></th>
                <th>Document Name</th><th>Client Name</th><th>Document Type</th><th>Visa Case</th><th>Uploaded On</th><th>Expiry Date</th><th>Status</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {visibleDocuments.map(item => <tr key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => setSelectedId(item.id)}>
                  <td><input type="checkbox" aria-label={`Select ${item.name}`} checked={checkedIds.includes(item.id)} onClick={event => event.stopPropagation()} onChange={() => toggleChecked(item.id)} /></td>
                  <td><button className="document-name" onClick={event => { event.stopPropagation(); setSelectedId(item.id); setPreviewOpen(true) }}><FileText size={17} />{item.name}</button></td>
                  <td className="document-client">{item.client}</td>
                  <td><span className={`document-type document-type--${item.type.toLowerCase()}`}>{item.type}</span></td>
                  <td>{item.visaCase}</td><td>{item.uploaded}</td><td>{item.expiry}</td><td>{formatStatus(item.status)}</td>
                  <td><details className="document-row-menu"><summary aria-label={`Actions for ${item.name}`}><MoreHorizontal size={17} /></summary><div><button onClick={() => { setSelectedId(item.id); setPreviewOpen(true) }}>View details</button><button onClick={() => { setSelectedId(item.id); setMessage(`${item.name} download started.`) }}>Download</button><button onClick={() => { setSelectedId(item.id); setMessage(`${item.name} marked for review.`) }}>Mark for review</button></div></details></td>
                </tr>)}
                {!visibleDocuments.length && <tr><td className="documents-empty" colSpan={9}><FolderOpen size={23} /><b>No documents found</b><span>Try changing or clearing the filters.</span></td></tr>}
              </tbody>
            </table>
          </div>

          <footer className="documents-pagination">
            <span>Showing <b>{filteredDocuments.length ? (page - 1) * pageSize + 1 : 0} to {Math.min(page * pageSize, filteredDocuments.length)}</b> of <b>{filteredDocuments.length.toLocaleString()}</b> documents</span>
            <div className="documents-page-controls">
              <button aria-label="First page" disabled={page === 1} onClick={() => setPage(1)}>«</button>
              <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>
              {pageButtons.slice(0, totalPages <= 6 ? totalPages : 5).map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}
              {totalPages > 6 && <><span>…</span><button className={page === totalPages ? 'is-current' : ''} onClick={() => setPage(totalPages)}>{totalPages}</button></>}
              <button aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button>
            </div>
            <label className="documents-rows-per-page">Rows per page: <select value={pageSize} aria-label="Rows per page" onChange={event => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select><ChevronDown size={12} /></label>
          </footer>
        </section>

        <aside className="documents-aside">
          <section className="document-info-card">
            <header><UserRound size={16} /><h2>Client &amp; Case Info</h2></header>
            {selectedDocument ? <>
              <div className="document-client-summary"><UserAvatar name={selectedDocument.client} size="lg" /><div><b>{selectedDocument.client}</b><span>{selectedDocument.clientId}</span></div><span className="client-status"><i />Active</span></div>
              <dl className="document-case-info">
                <div><dt><BriefcaseBusiness size={14} />Visa Case</dt><dd>{selectedDocument.visaCase}</dd></div>
                <div><dt><FileCheck2 size={14} />Visa Type</dt><dd>{selectedDocument.visaType}</dd></div>
                <div><dt><CalendarDays size={14} />Application Status</dt><dd><span className="document-app-status">{selectedDocument.applicationStatus}</span></dd></div>
                <div><dt><FileText size={14} />Required Docs</dt><dd>{selectedDocument.requiredDocs}</dd></div>
              </dl>
            </> : <div className="documents-info-empty">Select a document to view client and case details.</div>}
          </section>

          <section className="document-upload-card">
            <header><UploadCloud size={17} /><h2>Upload Documents</h2></header>
            <label className={`document-dropzone${dragging ? ' is-dragging' : ''}`} onDragOver={event => { event.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={handleDrop}>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
              <UploadCloud size={32} />
              <b>Drag &amp; drop files here or<br /><span>click to browse</span></b>
              <small>Supported: PDF, JPG, PNG (Max 10 MB per file)</small>
            </label>
          </section>
        </aside>
      </div>

      <section className="documents-workflow">
        <header><FileCheck2 size={18} /><h2>Workflow – Document Management</h2></header>
        <div className="documents-workflow-steps">
          <article><UploadCloud size={22} /><b>1. Upload Documents</b><span>Add client documents<br />(PDF, JPG, PNG)</span></article><ChevronRight />
          <article><Layers3 size={22} /><b>2. Categorize</b><span>Assign document type<br />(Passport, ID, Education, etc.)</span></article><ChevronRight />
          <article><CheckCircle2 size={22} /><b>3. Verify</b><span>Review and verify<br />document authenticity</span></article><ChevronRight />
          <article><FileText size={22} /><b>4. Use in Applications</b><span>Attach verified documents<br />to visa cases/applications</span></article><ChevronRight />
          <article><CalendarDays size={22} /><b>5. Track &amp; Renew</b><span>Monitor expiry and get<br />renewal reminders</span></article>
        </div>
      </section>

      {message && <div className="documents-toast" role="status"><CheckCircle2 size={16} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={15} /></button></div>}

      {previewOpen && selectedDocument && <div className="documents-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setPreviewOpen(false) }}>
        <section className="documents-preview-modal" role="dialog" aria-modal="true" aria-labelledby="document-preview-title">
          <header><div><FileText size={18} /><h2 id="document-preview-title">Document Preview</h2></div><button aria-label="Close preview" onClick={() => setPreviewOpen(false)}><X size={17} /></button></header>
          <div className="documents-preview-file"><FileText size={34} /><b>{selectedDocument.name}</b><span>{selectedDocument.type} · Uploaded {selectedDocument.uploaded}</span><p>Preview is unavailable for this sample document. Upload a file to add it to the local document list.</p></div>
          <footer><button className="client-secondary-button" onClick={() => setPreviewOpen(false)}>Close</button><button className="client-primary-button" onClick={() => { setPreviewOpen(false); setMessage(`${selectedDocument.name} download started.`) }}><Download size={14} /> Download</button></footer>
        </section>
      </div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Create new visa case') window.location.href = '/visa-cases/new'
      if (command.toLowerCase().includes('document')) fileInputRef.current?.click()
    }} />
  </AppShell>
}

export default DocumentsPage

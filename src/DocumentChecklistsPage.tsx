import { useMemo, useState } from 'react'
import {
  Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, CircleX, ClipboardCheck, Clock3, Eye, FileCheck2, FileText,
  Filter, Home, Layers3, List, MapPin, Menu, MoreHorizontal, Pencil, Plus,
  Search, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentChecklistsPage.css'

type ChecklistStatus = 'Completed' | 'In Progress' | 'Missing'
type ChecklistItem = { label: string; status: 'Verified' | 'Pending' | 'Missing' }
type ChecklistRecord = {
  id: string
  caseNumber: string
  client: string
  tripType: string
  template: string
  progress: number
  total: number
  status: ChecklistStatus
  dueDate: string
  month: string
  items: ChecklistItem[]
}

const checklistExamples: ChecklistItem[] = [
  { label: 'Passport Copy', status: 'Verified' },
  { label: 'CNIC / National ID', status: 'Verified' },
  { label: 'Passport Size Photo', status: 'Pending' },
  { label: 'Bank Statement (6 Months)', status: 'Missing' },
  { label: 'Travel Insurance', status: 'Verified' },
  { label: 'Flight Itinerary', status: 'Verified' },
  { label: 'Hotel Booking', status: 'Verified' },
  { label: 'Visa Application Form', status: 'Verified' },
  { label: 'Travel History', status: 'Verified' },
  { label: 'Proof of Accommodation', status: 'Verified' },
]

const initialChecklists: ChecklistRecord[] = [
  { id: 'CHK-6842', caseNumber: 'TR-6842', client: 'Michael Lee', tripType: 'Umrah', template: 'Umrah Checklist (Standard)', progress: 8, total: 10, status: 'Completed', dueDate: 'Oct 15, 2027', month: 'Oct', items: checklistExamples },
  { id: 'CHK-6841', caseNumber: 'TR-6841', client: 'Sarah Collins', tripType: 'Visit Visa', template: 'Visit Visa (Schengen)', progress: 6, total: 10, status: 'In Progress', dueDate: 'Oct 20, 2027', month: 'Oct', items: checklistExamples },
  { id: 'CHK-6840', caseNumber: 'TR-6840', client: 'Daniel Ahmed', tripType: 'Tour Package', template: 'Tour Package (Intl.)', progress: 4, total: 8, status: 'In Progress', dueDate: 'Oct 18, 2027', month: 'Oct', items: checklistExamples.slice(0, 8) },
  { id: 'CHK-6839', caseNumber: 'TR-6839', client: 'Priya Sharma', tripType: 'Schengen', template: 'Schengen Visa Checklist', progress: 7, total: 10, status: 'Completed', dueDate: 'Oct 12, 2027', month: 'Oct', items: checklistExamples },
  { id: 'CHK-6838', caseNumber: 'TR-6838', client: 'Henry Parker', tripType: 'Tour Package', template: 'Tour Package (Domestic)', progress: 3, total: 8, status: 'Missing', dueDate: 'Oct 22, 2027', month: 'Oct', items: checklistExamples.slice(0, 8) },
  { id: 'CHK-6837', caseNumber: 'TR-6837', client: 'Olivia Brown', tripType: 'Flight', template: 'Flight Booking Docs', progress: 5, total: 6, status: 'In Progress', dueDate: 'Oct 16, 2027', month: 'Oct', items: checklistExamples.slice(0, 6) },
  { id: 'CHK-6836', caseNumber: 'TR-6836', client: 'Ethan Clark', tripType: 'Visit Visa', template: 'Visit Visa (UK)', progress: 2, total: 10, status: 'Missing', dueDate: 'Oct 25, 2027', month: 'Oct', items: checklistExamples },
]

const checklistTabs = [
  { label: 'All Documents', href: '/documents', icon: Layers3 },
  { label: 'Document Checklists', href: '/documents/checklists', icon: ClipboardCheck },
  { label: 'Document Requests', href: '/documents/requests', icon: FileCheck2, count: 6 },
  { label: 'Review & Verification', href: '/documents/review', icon: CheckCircle2 },
  { label: 'Templates', href: '/documents/templates', icon: Layers3 },
]

function ChecklistTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar checklist-topbar">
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

function DocumentChecklistsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [checklists, setChecklists] = useState(initialChecklists)
  const [selectedId, setSelectedId] = useState(initialChecklists[0].id)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [tripFilter, setTripFilter] = useState('')
  const [templateFilter, setTemplateFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [monthFilter, setMonthFilter] = useState('')
  const [modal, setModal] = useState<'assign' | 'new' | 'manage' | null>(null)
  const [message, setMessage] = useState('')
  const [newName, setNewName] = useState('')
  const activeTab = checklistTabs[1]

  const filteredChecklists = useMemo(() => checklists.filter(item => {
    const text = `${item.caseNumber} ${item.client} ${item.tripType} ${item.template}`.toLowerCase()
    return text.includes(query.toLowerCase())
      && (!tripFilter || item.tripType === tripFilter)
      && (!templateFilter || item.template === templateFilter)
      && (!statusFilter || item.status === statusFilter)
      && (!monthFilter || item.month === monthFilter)
  }), [checklists, query, tripFilter, templateFilter, statusFilter, monthFilter])
  const selectedChecklist = checklists.find(item => item.id === selectedId) ?? filteredChecklists[0] ?? checklists[0]

  const clearFilters = () => {
    setQuery('')
    setTripFilter('')
    setTemplateFilter('')
    setStatusFilter('')
    setMonthFilter('')
  }

  const toggleSelection = (id: string) => {
    setCheckedIds(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])
  }

  const saveModal = () => {
    if (modal === 'new') {
      if (!newName.trim()) {
        setMessage('Enter a checklist name before saving.')
        return
      }
      setMessage(`Checklist "${newName.trim()}" created.`)
      setNewName('')
    } else if (modal === 'assign') {
      setMessage(`Checklist assigned to ${checkedIds.length || 1} case${checkedIds.length === 1 ? '' : 's'}.`)
    } else {
      setMessage('Checklist updates saved.')
    }
    setModal(null)
  }

  const setDocumentStatus = (index: number, status: ChecklistItem['status']) => {
    setChecklists(current => current.map(item => {
      if (item.id !== selectedChecklist.id) return item
      const items = item.items.map((document, documentIndex) => documentIndex === index ? { ...document, status } : document)
      const progress = items.filter(document => document.status === 'Verified').length
      return { ...item, items, progress, status: progress === item.total ? 'Completed' : progress < item.total / 2 ? 'Missing' : 'In Progress' }
    }))
  }

  const selectedProgress = Math.round(selectedChecklist.progress / selectedChecklist.total * 100)

  return <AppShell
    sidebar={<WorkspaceSidebar active="Documents" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ChecklistTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="document-checklists-page">
      <nav className="checklists-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><a href="/documents">Documents</a><ChevronRight size={13} /><b>Document Checklists</b></nav>

      <header className="checklists-heading">
        <div className="checklists-heading-title"><FileText size={33} /><div><h1>Document Checklists</h1><p>Create, assign and track required documents for travel, visa and tour cases.</p></div></div>
        <div className="checklists-heading-actions"><button className="client-secondary-button" onClick={() => setModal('assign')}><FileCheck2 size={15} />Assign Checklist</button><button className="client-primary-button" onClick={() => setModal('new')}><Plus size={16} />New Checklist</button></div>
      </header>

      <nav className="checklists-tabs" aria-label="Document sections">{checklistTabs.map(({ label, href, icon: Icon, count }) => <a key={href} href={href} className={label === activeTab.label ? 'is-active' : ''} aria-current={label === activeTab.label ? 'page' : undefined}><Icon size={16} /><span>{label}</span>{count && <b>{count}</b>}</a>)}</nav>

      <section className="checklists-metrics" aria-label="Checklist metrics">
        <article className="checklists-metric checklist-total"><span><FileText size={21} /></span><div><b>218</b><small>Total Checklists</small></div></article>
        <article className="checklists-metric checklist-completed"><span><CheckCircle2 size={23} /></span><div><b>174</b><small>Completed</small></div></article>
        <article className="checklists-metric checklist-progress"><span><Clock3 size={23} /></span><div><b>26</b><small>In Progress</small></div></article>
        <article className="checklists-metric checklist-missing"><span><CircleX size={23} /></span><div><b>12</b><small>Missing</small></div></article>
        <article className="checklists-metric checklist-unassigned"><span><Layers3 size={23} /></span><div><b>6</b><small>Not Assigned</small></div></article>
      </section>

      <div className="checklists-layout">
        <section className="checklists-list-panel" aria-label="Case checklists">
          <div className="checklists-filters">
            <label className="checklists-search"><Search size={15} /><input aria-label="Search checklists" placeholder="Search by client, case number or trip reference..." value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label><span className="sr-only">Trip type filter</span><select aria-label="Filter by trip type" value={tripFilter} onChange={event => setTripFilter(event.target.value)}><option value="">Trip Type: All</option>{Array.from(new Set(checklists.map(item => item.tripType))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Checklist filter</span><select aria-label="Filter by checklist template" value={templateFilter} onChange={event => setTemplateFilter(event.target.value)}><option value="">Checklist: All</option>{Array.from(new Set(checklists.map(item => item.template))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label><span className="sr-only">Status filter</span><select aria-label="Filter by checklist status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="">Status: All</option>{(['Completed', 'In Progress', 'Missing'] as ChecklistStatus[]).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
            <label className="checklists-date-filter"><CalendarDays size={14} /><select aria-label="Filter by due date" value={monthFilter} onChange={event => setMonthFilter(event.target.value)}><option value="">Travel Date</option><option value="Oct">Oct 2027</option><option value="Nov">Nov 2027</option></select><ChevronDown size={13} /></label>
            <button className="checklists-icon-button" aria-label="Apply filters" onClick={() => setMessage('Checklist filters applied.')}><Filter size={15} /></button>
            <button className="checklists-icon-button" aria-label="Reset filters" onClick={clearFilters}><span aria-hidden="true">↻</span></button>
          </div>

          <div className="checklists-table-heading"><div><FileText size={19} /><h2>Case Checklists ({filteredChecklists.length === checklists.length ? '218' : filteredChecklists.length})</h2></div><div className="checklists-table-actions">{checkedIds.length > 0 && <button className="client-secondary-button" onClick={() => setModal('assign')}>Assign Selected ({checkedIds.length})</button>}<button className="checklists-view-button is-active" aria-label="List view"><List size={16} /></button><button className="checklists-view-button" aria-label="Grid view" onClick={() => setMessage('List view is optimized for checklist progress comparison.')}><Layers3 size={16} /></button></div></div>

          <div className="checklists-table-wrap"><table className="checklists-table"><thead><tr><th><input type="checkbox" aria-label="Select all visible checklists" checked={filteredChecklists.length > 0 && filteredChecklists.every(item => checkedIds.includes(item.id))} onChange={() => setCheckedIds(current => filteredChecklists.every(item => current.includes(item.id)) ? current.filter(id => !filteredChecklists.some(item => item.id === id)) : [...new Set([...current, ...filteredChecklists.map(item => item.id)])])} /></th><th>Case / Trip No.</th><th>Client Name</th><th>Trip Type</th><th>Checklist Template</th><th>Progress</th><th>Status</th><th>Due Date</th><th>Actions</th></tr></thead>
            <tbody>{filteredChecklists.map(item => <tr key={item.id} className={selectedChecklist.id === item.id ? 'is-selected' : ''} onClick={() => setSelectedId(item.id)}>
              <td><input type="checkbox" aria-label={`Select checklist ${item.caseNumber}`} checked={checkedIds.includes(item.id)} onClick={event => event.stopPropagation()} onChange={() => toggleSelection(item.id)} /></td>
              <td><button className="checklists-case-link" onClick={event => { event.stopPropagation(); setSelectedId(item.id) }}>{item.caseNumber}</button></td>
              <td className="checklists-client-name">{item.client}</td><td><span className={`checklists-trip trip-${item.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{item.tripType}</span></td><td>{item.template}</td>
              <td><div className="checklists-row-progress"><span>{item.progress} / {item.total}</span><div><i style={{ width: `${Math.min(100, item.progress / item.total * 100)}%` }} /></div></div></td>
              <td><span className={`checklists-status status-${item.status.toLowerCase().replace(/\s+/g, '-')}`}>{item.status === 'Completed' ? <CheckCircle2 size={13} /> : item.status === 'Missing' ? <CircleX size={13} /> : <Clock3 size={13} />}{item.status}</span></td><td>{item.dueDate}</td>
              <td><div className="checklists-row-actions"><button aria-label={`View ${item.caseNumber} checklist`} onClick={event => { event.stopPropagation(); setSelectedId(item.id); setModal('manage') }}><Eye size={15} /></button><details className="checklists-row-menu"><summary aria-label={`More actions for ${item.caseNumber}`} onClick={event => event.stopPropagation()}><MoreHorizontal size={16} /></summary><div><button onClick={() => { setSelectedId(item.id); setModal('manage') }}>Manage checklist</button><button onClick={() => { setSelectedId(item.id); setModal('assign') }}>Assign checklist</button></div></details></div></td>
            </tr>)}{filteredChecklists.length === 0 && <tr><td className="checklists-empty" colSpan={9}>No checklists match the selected filters.</td></tr>}</tbody>
          </table></div>

          <footer className="checklists-pagination"><span>Showing <b>{filteredChecklists.length ? `1–${filteredChecklists.length}` : '0'}</b> of <b>{filteredChecklists.length === checklists.length ? '218' : filteredChecklists.length}</b> checklists</span><label>Rows per page: <select defaultValue="10" aria-label="Rows per page"><option>10</option><option>25</option><option>50</option></select><ChevronDown size={12} /></label><div><button aria-label="Previous page" disabled><ChevronLeft size={15} /></button><button className="is-current">1</button><button>2</button><button>3</button><button>4</button><span>…</span><button>22</button><button aria-label="Next page"><ChevronRight size={15} /></button></div></footer>
        </section>

        <aside className="checklists-aside">
          <section className="checklists-side-card checklist-details"><header><FileText size={17} /><h2>Checklist Details</h2></header><dl><div><dt>Case / Trip No.</dt><dd>{selectedChecklist.caseNumber}</dd></div><div><dt>Client</dt><dd>{selectedChecklist.client}</dd></div><div><dt>Trip Type</dt><dd><span className={`checklists-trip trip-${selectedChecklist.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{selectedChecklist.tripType}</span></dd></div><div><dt>Template</dt><dd>{selectedChecklist.template}</dd></div><div><dt>Due Date</dt><dd>{selectedChecklist.dueDate}</dd></div></dl></section>

          <section className="checklists-side-card checklist-progress-card"><header><Layers3 size={17} /><h2>Checklist Progress</h2></header><div className="checklists-progress-content"><div className="checklists-progress-ring" style={{ background: `conic-gradient(#16a34a 0 ${selectedProgress}%, #e8ecef ${selectedProgress}% 100%)` }}><div><b>{selectedProgress}%</b><span>{selectedChecklist.progress} of {selectedChecklist.total}<br />Completed</span></div></div><ul><li className="progress-completed"><CheckCircle2 size={15} /><span>Completed ({selectedChecklist.items.filter(item => item.status === 'Verified').length})</span></li><li className="progress-pending"><Clock3 size={15} /><span>Pending ({selectedChecklist.items.filter(item => item.status === 'Pending').length})</span></li><li className="progress-missing"><CircleX size={15} /><span>Missing ({selectedChecklist.items.filter(item => item.status === 'Missing').length})</span></li></ul></div></section>

          <section className="checklists-side-card checklist-required"><header><FileText size={17} /><h2>Required Documents ({selectedChecklist.total})</h2><button onClick={() => setModal('manage')}>View All <ChevronRight size={13} /></button></header><ul>{selectedChecklist.items.slice(0, 4).map((item, index) => <li key={`${selectedChecklist.id}-${item.label}`}><span className={`required-icon required-${item.status.toLowerCase()}`}>{item.status === 'Verified' ? <Check size={12} /> : item.status === 'Pending' ? <Clock3 size={12} /> : <CircleX size={12} />}</span><span>{item.label}</span><b className={`required-label required-${item.status.toLowerCase()}`}>{item.status}</b>{index === 3 && <span className="required-more">… Others ({Math.max(0, selectedChecklist.items.length - 4)})</span>}</li>)}</ul><button className="checklists-manage-button" onClick={() => setModal('manage')}><Pencil size={14} />Manage Checklist</button></section>
        </aside>
      </div>

      {message && <div className="checklists-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}

      {modal && <div className="checklists-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModal(null) }}><section className="checklists-modal" role="dialog" aria-modal="true" aria-labelledby="checklists-modal-title">
        <header><div><ClipboardCheck size={18} /><h2 id="checklists-modal-title">{modal === 'new' ? 'Create New Checklist' : modal === 'assign' ? 'Assign Checklist' : 'Manage Checklist'}</h2></div><button aria-label="Close dialog" onClick={() => setModal(null)}><X size={17} /></button></header>
        {modal === 'manage' ? <div className="checklists-modal-documents">{selectedChecklist.items.map((item, index) => <div key={item.label}><span className={`required-icon required-${item.status.toLowerCase()}`}>{item.status === 'Verified' ? <Check size={12} /> : item.status === 'Pending' ? <Clock3 size={12} /> : <CircleX size={12} />}</span><span>{item.label}</span><select aria-label={`${item.label} status`} value={item.status} onChange={event => setDocumentStatus(index, event.target.value as ChecklistItem['status'])}><option>Verified</option><option>Pending</option><option>Missing</option></select></div>)}</div> : <form onSubmit={event => { event.preventDefault(); saveModal() }}><label>{modal === 'new' ? 'Checklist name' : 'Checklist template'}<input required={modal === 'new'} value={modal === 'new' ? newName : undefined} onChange={event => setNewName(event.target.value)} placeholder={modal === 'new' ? 'e.g. Umrah Checklist (Standard)' : 'Select a checklist template'} /></label><label>Case / Trip No.<select defaultValue={selectedChecklist.caseNumber}><option>{selectedChecklist.caseNumber}</option>{checklists.filter(item => item.id !== selectedChecklist.id).map(item => <option key={item.id}>{item.caseNumber}</option>)}</select></label><p>{modal === 'assign' ? 'Assign the selected checklist to the case and track required documents in one place.' : 'Add required document items after creating the checklist.'}</p><button className="client-primary-button" type="submit">{modal === 'new' ? 'Create Checklist' : 'Assign Checklist'}</button></form>}
        {modal === 'manage' && <footer><button className="client-secondary-button" onClick={() => setModal(null)}>Cancel</button><button className="client-primary-button" onClick={saveModal}>Save Changes</button></footer>}
      </section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'View documents') window.location.href = '/documents'
      if (command.toLowerCase().includes('document')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default DocumentChecklistsPage

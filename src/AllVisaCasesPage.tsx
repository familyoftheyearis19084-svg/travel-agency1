import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownToLine, Bell, BriefcaseBusiness, Building2, CalendarDays,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3,
  Eye, FileCheck2, Home, MapPin, Menu, MoreHorizontal, Plus, Search,
  SlidersHorizontal, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './AllVisaCasesPage.css'

type CaseStatus = 'Active' | 'In Progress' | 'Submitted' | 'Approved' | 'Rejected' | 'Pending Docs' | 'Under Review'
type VisaCase = {
  caseNo: string
  client: string
  clientId: string
  visaType: string
  country: string
  flag: string
  applicationNo: string
  createdOn: string
  expectedDecision: string
  status: CaseStatus
  progress: number
  counsellor: string
  priority: 'Low' | 'Medium' | 'High'
}

const sampleCases: VisaCase[] = [
  { caseNo: 'VS-1120', client: 'Emily Rogers', clientId: 'CL-2839', visaType: 'Student Visa', country: 'Canada', flag: '🇨🇦', applicationNo: 'S123456789', createdOn: 'Sep 01, 2027', expectedDecision: 'Dec 15, 2026', status: 'Active', progress: 80, counsellor: 'Sarah Collins', priority: 'High' },
  { caseNo: 'VS-1105', client: 'Michael Lee', clientId: 'CL-2835', visaType: 'Family Visa', country: 'Canada', flag: '🇨🇦', applicationNo: 'S123456790', createdOn: 'Sep 02, 2027', expectedDecision: 'Dec 20, 2026', status: 'In Progress', progress: 65, counsellor: 'Michael Lee', priority: 'Medium' },
  { caseNo: 'VS-1098', client: 'Ava Mitchell', clientId: 'CL-2829', visaType: 'Work Visa', country: 'United States', flag: '🇺🇸', applicationNo: 'S123456791', createdOn: 'Aug 28, 2027', expectedDecision: 'Nov 16, 2026', status: 'Submitted', progress: 100, counsellor: 'Sarah Collins', priority: 'Low' },
  { caseNo: 'VS-1089', client: 'Noah Bennett', clientId: 'CL-2834', visaType: 'Visitor Visa', country: 'United Kingdom', flag: '🇬🇧', applicationNo: 'S123456792', createdOn: 'Aug 25, 2027', expectedDecision: 'Nov 19, 2026', status: 'Approved', progress: 100, counsellor: 'Daniel Ahmed', priority: 'Low' },
  { caseNo: 'VS-1076', client: 'Sarah Collins', clientId: 'CL-2833', visaType: 'Student Visa', country: 'New Zealand', flag: '🇳🇿', applicationNo: 'S123456793', createdOn: 'Aug 20, 2027', expectedDecision: 'Nov 12, 2026', status: 'In Progress', progress: 55, counsellor: 'Daniel Ahmed', priority: 'Medium' },
  { caseNo: 'VS-1068', client: 'Olivia Brown', clientId: 'CL-2832', visaType: 'Business Visa', country: 'United Kingdom', flag: '🇬🇧', applicationNo: 'S123456794', createdOn: 'Aug 18, 2027', expectedDecision: 'Nov 10, 2026', status: 'Rejected', progress: 100, counsellor: 'Michael Lee', priority: 'High' },
  { caseNo: 'VS-1054', client: 'Daniel Ahmed', clientId: 'CL-2837', visaType: 'Work Visa', country: 'Australia', flag: '🇦🇺', applicationNo: 'S123456795', createdOn: 'Aug 15, 2027', expectedDecision: 'Nov 07, 2026', status: 'Active', progress: 78, counsellor: 'Sarah Collins', priority: 'High' },
  { caseNo: 'VS-1047', client: 'Priya Sharma', clientId: 'CL-2836', visaType: 'Visitor Visa', country: 'Canada', flag: '🇨🇦', applicationNo: 'S123456796', createdOn: 'Aug 12, 2027', expectedDecision: 'Nov 05, 2026', status: 'Pending Docs', progress: 40, counsellor: 'Michael Lee', priority: 'Medium' },
  { caseNo: 'VS-1039', client: 'James Walker', clientId: 'CL-2830', visaType: 'Student Visa', country: 'Germany', flag: '🇩🇪', applicationNo: 'S123456797', createdOn: 'Aug 10, 2027', expectedDecision: 'Nov 01, 2026', status: 'Under Review', progress: 70, counsellor: 'Daniel Ahmed', priority: 'Low' },
  { caseNo: 'VS-1028', client: 'Sophia Davis', clientId: 'CL-2829', visaType: 'Family Visa', country: 'Australia', flag: '🇦🇺', applicationNo: 'S123456798', createdOn: 'Aug 05, 2027', expectedDecision: 'Oct 28, 2026', status: 'In Progress', progress: 60, counsellor: 'Sarah Collins', priority: 'Medium' },
]

const allCases = Array.from({ length: 634 }, (_, index) => {
  const sample = sampleCases[index % sampleCases.length]
  return index < sampleCases.length
    ? sample
    : { ...sample, caseNo: `VS-${2000 + index}`, applicationNo: `A${String(123456789 + index).slice(-9)}` }
})

const visaTypes = ['Student Visa', 'Family Visa', 'Work Visa', 'Visitor Visa', 'Business Visa']
const countries = ['Canada', 'United States', 'United Kingdom', 'New Zealand', 'Australia', 'Germany']
const caseStatuses: CaseStatus[] = ['Active', 'In Progress', 'Submitted', 'Approved', 'Rejected', 'Pending Docs', 'Under Review']

function CasesTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar cases-list-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, passport, case no., or application..." onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function CaseStatusPill({ status }: { status: CaseStatus }) {
  const tone = status === 'Active' || status === 'Approved' ? 'green'
    : status === 'Submitted' || status === 'Under Review' ? 'blue'
      : status === 'Rejected' ? 'red' : 'amber'
  return <span className={`case-status-pill case-status-pill--${tone}`}><i />{status}</span>
}

function progressTone(status: CaseStatus) {
  if (status === 'Rejected') return 'red'
  if (status === 'Under Review' || status === 'Submitted') return 'blue'
  if (status === 'Active' || status === 'Approved') return 'green'
  return 'amber'
}

function AllVisaCasesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [visaType, setVisaType] = useState('')
  const [status, setStatus] = useState('')
  const [destination, setDestination] = useState('')
  const [counsellor, setCounsellor] = useState('')
  const [priority, setPriority] = useState('')
  const [moreFilters, setMoreFilters] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedCase, setSelectedCase] = useState<VisaCase | null>(null)
  const [message, setMessage] = useState('')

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

  const filteredCases = useMemo(() => allCases.filter(item => {
    const text = `${item.caseNo} ${item.client} ${item.clientId} ${item.applicationNo}`.toLowerCase()
    return text.includes(search.toLowerCase())
      && (!visaType || item.visaType === visaType)
      && (!status || item.status === status)
      && (!destination || item.country === destination)
      && (!counsellor || item.counsellor === counsellor)
      && (!priority || item.priority === priority)
  }), [search, visaType, status, destination, counsellor, priority])

  const totalPages = Math.max(1, Math.ceil(filteredCases.length / pageSize))
  const visibleCases = filteredCases.slice((page - 1) * pageSize, page * pageSize)
  const pageButtons = totalPages <= 6 ? Array.from({ length: totalPages }, (_, index) => index + 1) : [1, 2, 3, 4, totalPages]

  const clearFilters = () => {
    setSearch('')
    setVisaType('')
    setStatus('')
    setDestination('')
    setCounsellor('')
    setPriority('')
    setPage(1)
  }

  const exportCases = () => {
    const header = ['Case No.', 'Client Name', 'Visa Type', 'Destination', 'Application No.', 'Created On', 'Expected Decision', 'Status', 'Progress']
    const data = filteredCases.map(item => [item.caseNo, item.client, item.visaType, item.country, item.applicationNo, item.createdOn, item.expectedDecision, item.status, `${item.progress}%`])
    const csv = [header, ...data].map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visa-cases.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Visa case list exported.')
  }

  const openClientProfile = (item: VisaCase) => {
    window.location.href = `/clients/profile?clientId=${encodeURIComponent(item.clientId)}`
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Visa Cases" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<CasesTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="all-visa-cases-page">
      <nav className="cases-list-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Visa Cases</span><ChevronRight size={12} /><b>All Cases</b></nav>

      <header className="cases-list-heading">
        <div className="cases-list-title"><BriefcaseBusiness size={29} /><div><h1>All Cases</h1><p>View and manage all visa cases, track status, documents, and key dates in one place.</p></div></div>
        <div className="cases-list-actions">
          <button className="client-primary-button" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={16} />Create Case</button>
          <button className="client-secondary-button" onClick={exportCases}><ArrowDownToLine size={15} />Export</button>
        </div>
      </header>

      <section className="cases-list-metrics" aria-label="Visa case metrics">
        <article><span className="case-metric-icon red"><BriefcaseBusiness size={23} /></span><div><b>634</b><small>Total Cases</small></div></article>
        <article><span className="case-metric-icon green"><CheckCircle2 size={24} /></span><div><b>412</b><small>Active Cases</small></div></article>
        <article><span className="case-metric-icon amber"><Clock3 size={24} /></span><div><b>148</b><small>In Progress</small></div></article>
        <article><span className="case-metric-icon blue"><CheckCircle2 size={24} /></span><div><b>96</b><small>Approved</small></div></article>
        <article><span className="case-metric-icon red"><X size={23} /></span><div><b>36</b><small>Rejected</small></div></article>
        <article><span className="case-metric-icon red"><CalendarDays size={23} /></span><div><b>72</b><small>Pending Docs</small></div></article>
      </section>

      <section className="cases-list-panel" aria-label="Visa cases">
        <div className="cases-list-filters">
          <label className="cases-list-search"><Search size={15} /><input aria-label="Search cases" placeholder="Search by case no., client name, passport no., or application no..." value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} /></label>
          <label><span className="sr-only">Visa type</span><select aria-label="Filter by visa type" value={visaType} onChange={event => { setVisaType(event.target.value); setPage(1) }}><option value="">Visa Type: All Types</option>{visaTypes.map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={13} /></label>
          <label><span className="sr-only">Case status</span><select aria-label="Filter by case status" value={status} onChange={event => { setStatus(event.target.value); setPage(1) }}><option value="">Status: All Statuses</option>{caseStatuses.map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label>
          <label><span className="sr-only">Destination country</span><select aria-label="Filter by destination" value={destination} onChange={event => { setDestination(event.target.value); setPage(1) }}><option value="">Destination: All Countries</option>{countries.map(country => <option key={country}>{country}</option>)}</select><ChevronDown size={13} /></label>
          <button className={`cases-more-filters${moreFilters ? ' is-active' : ''}`} onClick={() => setMoreFilters(open => !open)}><SlidersHorizontal size={14} />More Filters<ChevronDown size={13} /></button>
          <button className="cases-reset-filters" onClick={clearFilters}>Reset</button>
        </div>

        {moreFilters && <div className="cases-advanced-filters">
          <label><span>Assigned Counsellor</span><select aria-label="Filter by counsellor" value={counsellor} onChange={event => { setCounsellor(event.target.value); setPage(1) }}><option value="">All Counsellors</option>{['Sarah Collins', 'Michael Lee', 'Daniel Ahmed'].map(name => <option key={name}>{name}</option>)}</select><ChevronDown size={13} /></label>
          <label><span>Priority</span><select aria-label="Filter by priority" value={priority} onChange={event => { setPriority(event.target.value); setPage(1) }}><option value="">All Priorities</option><option>High</option><option>Medium</option><option>Low</option></select><ChevronDown size={13} /></label>
        </div>}

        <div className="cases-list-table-scroll"><table className="cases-list-table">
          <thead><tr>
            <th><input type="checkbox" aria-label="Select all visible cases" checked={visibleCases.length > 0 && visibleCases.every(item => selectedIds.includes(item.caseNo))} onChange={event => setSelectedIds(event.target.checked ? visibleCases.map(item => item.caseNo) : selectedIds.filter(id => !visibleCases.some(item => item.caseNo === id)))} /></th>
            <th>Case No.</th><th>Client Name</th><th>Visa Type</th><th>Destination</th><th>Application No.</th><th>Created On</th><th>Expected Decision</th><th>Status</th><th>Progress</th><th>Actions</th>
          </tr></thead>
          <tbody>{visibleCases.map(item => <tr key={item.caseNo}>
            <td><input type="checkbox" aria-label={`Select ${item.caseNo}`} checked={selectedIds.includes(item.caseNo)} onChange={event => setSelectedIds(current => event.target.checked ? [...current, item.caseNo] : current.filter(id => id !== item.caseNo))} /></td>
            <td><button className="case-number-link" onClick={() => setSelectedCase(item)}>{item.caseNo}</button></td>
            <td><button className="case-client-link" onClick={() => openClientProfile(item)}>{item.client}</button></td>
            <td><span className={`case-type-pill case-type-pill--${item.visaType.toLowerCase().replace(/\s+/g, '-')}`}>{item.visaType}</span></td>
            <td><span className="case-destination"><i>{item.flag}</i>{item.country}</span></td>
            <td>{item.applicationNo}</td><td>{item.createdOn}</td><td>{item.expectedDecision}</td>
            <td><CaseStatusPill status={item.status} /></td>
            <td><div className="case-progress" aria-label={`${item.progress}% complete`}><b>{item.progress}%</b><span><i className={`case-progress-fill case-progress-fill--${progressTone(item.status)}`} style={{ width: `${item.progress}%` }} /></span></div></td>
            <td><div className="cases-row-actions"><button aria-label={`View ${item.caseNo}`} onClick={() => setSelectedCase(item)}><Eye size={16} /></button><details className="cases-row-menu"><summary aria-label={`More actions for ${item.caseNo}`}><MoreHorizontal size={16} /></summary><div><button onClick={() => setSelectedCase(item)}>View details</button><button onClick={() => setMessage(`Edit ${item.caseNo} from case details.`)}>Edit case</button><button onClick={() => setMessage(`Task added for ${item.caseNo}.`)}>Add follow-up task</button></div></details></div></td>
          </tr>)}
          {!visibleCases.length && <tr><td className="cases-list-empty" colSpan={11}><FileCheck2 size={22} /><b>No cases found</b><span>Try adjusting or resetting the filters.</span></td></tr>}
          </tbody>
        </table></div>

        <footer className="cases-list-pagination">
          <span>Showing <b>{filteredCases.length ? (page - 1) * pageSize + 1 : 0} to {Math.min(page * pageSize, filteredCases.length)}</b> of <b>{filteredCases.length.toLocaleString()}</b> cases</span>
          <label>Rows per page: <select aria-label="Rows per page" value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select><ChevronDown size={12} /></label>
          <div className="cases-list-page-controls">
            <button aria-label="First page" disabled={page === 1} onClick={() => setPage(1)}>«</button><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>
            {pageButtons.slice(0, totalPages <= 6 ? totalPages : 4).map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}
            {totalPages > 6 && <><span>…</span><button className={page === totalPages ? 'is-current' : ''} onClick={() => setPage(totalPages)}>{totalPages}</button></>}
            <button aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button>
          </div>
        </footer>
      </section>

      {message && <div className="client-feedback" role="status"><CheckCircle2 size={14} />{message}<button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}

      {selectedCase && <div className="case-details-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedCase(null) }}>
        <section className="case-details-modal" role="dialog" aria-modal="true" aria-labelledby="case-details-title">
          <header><div><BriefcaseBusiness size={18} /><h2 id="case-details-title">Case Details</h2></div><button aria-label="Close case details" onClick={() => setSelectedCase(null)}><X size={17} /></button></header>
          <div className="case-details-body"><div><small>Case Number</small><b>{selectedCase.caseNo}</b></div><div><small>Client</small><button onClick={() => openClientProfile(selectedCase)}>{selectedCase.client} <span>({selectedCase.clientId})</span></button></div><div><small>Visa Type</small><b>{selectedCase.visaType}</b></div><div><small>Destination</small><b>{selectedCase.flag} {selectedCase.country}</b></div><div><small>Application Number</small><b>{selectedCase.applicationNo}</b></div><div><small>Expected Decision</small><b>{selectedCase.expectedDecision}</b></div><div><small>Status</small><CaseStatusPill status={selectedCase.status} /></div><div><small>Progress</small><b>{selectedCase.progress}%</b></div></div>
          <footer><button className="client-secondary-button" onClick={() => setSelectedCase(null)}>Close</button><button className="client-primary-button" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={14} />Create Case</button></footer>
        </section>
      </div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Create new visa case') window.location.href = '/visa-cases/new'
      if (command.toLowerCase().includes('case')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default AllVisaCasesPage

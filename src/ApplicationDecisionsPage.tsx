import { useMemo, useState } from 'react'
import {
  Bell, BriefcaseBusiness, CalendarDays, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleCheck,
  CircleX, Clock3, Eye, FileCheck2, FileText, Gavel, Globe2, Home,
  Info, Mail, MapPin, Menu, MoreHorizontal, Plane, Search, UserRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ApplicationDecisionsPage.css'

type DecisionStatus = 'Pending' | 'Approved' | 'Rejected' | 'Info Requested'
type ApplicationDecision = {
  caseNo: string
  applicant: string
  passport: string
  phone: string
  email: string
  visaType: string
  purpose: string
  submittedOn: string
  status: DecisionStatus
  stage: string
  assignedTo: string
  history: { label: string; date: string; time: string; by: string }[]
}

const sampleDecisions: ApplicationDecision[] = [
  { caseNo: 'VC-1045', applicant: 'Ali Raza', passport: 'PK1234567', phone: '+92 300 1234567', email: 'ali.raza@email.com', visaType: 'Visit Visa – USA', purpose: 'Tourism', submittedOn: '2026-11-12', status: 'Pending', stage: 'Review', assignedTo: 'Ayesha Khan', history: [{ label: 'Under Review', date: 'Nov 12, 2026', time: '10:30 AM', by: 'Ayesha Khan' }, { label: 'Document Check', date: 'Nov 12, 2026', time: '12:15 PM', by: 'System' }] },
  { caseNo: 'UM-2093', applicant: 'Sara Khan', passport: 'PK9876543', phone: '+92 301 5544332', email: 'sara.khan@email.com', visaType: 'Umrah Visa', purpose: 'Religious', submittedOn: '2026-11-10', status: 'Pending', stage: 'Verification', assignedTo: 'Hamza Ali', history: [{ label: 'Verification', date: 'Nov 10, 2026', time: '01:45 PM', by: 'Hamza Ali' }] },
  { caseNo: 'DR-3321', applicant: 'Hamza Ali', passport: 'PK1122334', phone: '+92 302 6677889', email: 'hamza.ali@email.com', visaType: 'Study Visa – UK', purpose: 'Education', submittedOn: '2026-11-08', status: 'Pending', stage: 'Document Check', assignedTo: 'Ayesha Khan', history: [{ label: 'Document Check', date: 'Nov 08, 2026', time: '09:20 AM', by: 'Ayesha Khan' }] },
  { caseNo: 'TC-7789', applicant: 'Maryam Fatima', passport: 'PK5566778', phone: '+92 303 1122334', email: 'maryam.fatima@email.com', visaType: 'Tourist Visa – Turkey', purpose: 'Tourism', submittedOn: '2026-11-07', status: 'Pending', stage: 'Review', assignedTo: 'Usman Baig', history: [{ label: 'Under Review', date: 'Nov 07, 2026', time: '11:20 AM', by: 'Usman Baig' }] },
  { caseNo: 'GT-4451', applicant: 'Zain Abbas', passport: 'PK9988776', phone: '+92 304 4455667', email: 'zain.abbas@email.com', visaType: 'Visit Visa – Schengen', purpose: 'Business', submittedOn: '2026-11-06', status: 'Pending', stage: 'Final Decision', assignedTo: 'Ayesha Khan', history: [{ label: 'Final Decision', date: 'Nov 06, 2026', time: '03:10 PM', by: 'Ayesha Khan' }] },
  { caseNo: 'VI-6680', applicant: 'Nadia Aslam', passport: 'PK3344556', phone: '+92 305 2211009', email: 'nadia.aslam@email.com', visaType: 'Visit Visa – Canada', purpose: 'Family Visit', submittedOn: '2026-11-05', status: 'Pending', stage: 'Review', assignedTo: 'Hamza Ali', history: [{ label: 'Under Review', date: 'Nov 05, 2026', time: '01:00 PM', by: 'Hamza Ali' }] },
  { caseNo: 'TB-9902', applicant: 'Bilal Khan', passport: 'PK7711223', phone: '+92 306 9988776', email: 'bilal.khan@email.com', visaType: 'Business Visa – UAE', purpose: 'Business', submittedOn: '2026-11-04', status: 'Approved', stage: 'Final Decision', assignedTo: 'Usman Baig', history: [{ label: 'Approved', date: 'Nov 04, 2026', time: '02:30 PM', by: 'Usman Baig' }] },
  { caseNo: 'UM-2094', applicant: 'Ayesha Khan', passport: 'PK6644221', phone: '+92 307 4477881', email: 'ayesha.khan@email.com', visaType: 'Umrah Visa', purpose: 'Religious', submittedOn: '2026-11-03', status: 'Rejected', stage: 'Final Decision', assignedTo: 'Ayesha Khan', history: [{ label: 'Rejected', date: 'Nov 03, 2026', time: '04:10 PM', by: 'Ayesha Khan' }] },
  { caseNo: 'VC-1050', applicant: 'Usman Baig', passport: 'PK2211445', phone: '+92 308 1234432', email: 'usman.baig@email.com', visaType: 'Visit Visa – UK', purpose: 'Tourism', submittedOn: '2026-11-02', status: 'Info Requested', stage: 'Document Check', assignedTo: 'Hamza Ali', history: [{ label: 'Information Requested', date: 'Nov 02, 2026', time: '10:20 AM', by: 'Hamza Ali' }] },
  { caseNo: 'SP-9421', applicant: 'Maham Tariq', passport: 'PK4499001', phone: '+92 309 5566778', email: 'maham.tariq@email.com', visaType: 'Student Visa – USA', purpose: 'Education', submittedOn: '2026-11-01', status: 'Pending', stage: 'Verification', assignedTo: 'Usman Baig', history: [{ label: 'Verification', date: 'Nov 01, 2026', time: '12:15 PM', by: 'Usman Baig' }] },
]

function generatedStatus(index: number): DecisionStatus {
  if (index < 29) return 'Pending'
  if (index < 39) return 'Info Requested'
  if (index < 130) return 'Approved'
  return 'Rejected'
}

const decisionsSeed = Array.from({ length: 147 }, (_, index): ApplicationDecision => {
  if (index < sampleDecisions.length) return sampleDecisions[index]
  const sample = sampleDecisions[index % sampleDecisions.length]
  const status = generatedStatus(index)
  return {
    ...sample,
    caseNo: `VC-${1400 + index}`,
    applicant: `${sample.applicant} ${Math.floor(index / sampleDecisions.length) + 1}`,
    submittedOn: `2026-11-${String(28 - index % 20).padStart(2, '0')}`,
    status,
    stage: status === 'Pending' ? ['Review', 'Verification', 'Document Check', 'Final Decision'][index % 4] : status === 'Info Requested' ? 'Document Check' : 'Final Decision',
    history: [{ label: status === 'Pending' ? 'Under Review' : status, date: 'Nov 12, 2026', time: '10:30 AM', by: sample.assignedTo }],
  }
})

const decisionTabs = [
  { label: 'Decision Queue', icon: Gavel },
  { label: 'Approved', icon: CircleCheck },
  { label: 'Rejected', icon: CircleX },
  { label: 'Info Requested', icon: Info },
  { label: 'All Decisions', icon: FileCheck2 },
]
const decisionDocuments = ['Passport Copy (Front & Back)', 'CNIC / National ID', 'Photograph (Recent)', 'Bank Statement', 'Travel Itinerary']
const formatSubmittedDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
const decisionTone = (status: DecisionStatus) => status === 'Approved' ? 'green' : status === 'Rejected' ? 'red' : status === 'Info Requested' ? 'blue' : 'amber'

function DecisionTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar decisions-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search applications, case no., client name, passport..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleCheck size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ApplicationDecisionsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [decisions, setDecisions] = useState(decisionsSeed)
  const [activeTab, setActiveTab] = useState('Decision Queue')
  const [visaType, setVisaType] = useState('')
  const [purpose, setPurpose] = useState('')
  const [assignedTo, setAssignedTo] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-11-01')
  const [dateTo, setDateTo] = useState('2026-11-30')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selectedCase, setSelectedCase] = useState(decisionsSeed[0].caseNo)
  const [decisionDraft, setDecisionDraft] = useState<DecisionStatus | ''>('')
  const [remarks, setRemarks] = useState('')
  const [message, setMessage] = useState('')

  const counts = useMemo(() => ({
    Approved: decisions.filter(item => item.status === 'Approved').length,
    Rejected: decisions.filter(item => item.status === 'Rejected').length,
    Pending: decisions.filter(item => item.status === 'Pending').length,
    'Info Requested': decisions.filter(item => item.status === 'Info Requested').length,
  }), [decisions])
  const filteredDecisions = useMemo(() => decisions.filter(item => {
    const text = `${item.caseNo} ${item.applicant} ${item.passport} ${item.visaType} ${item.purpose}`.toLowerCase()
    const tabMatch = activeTab === 'All Decisions'
      || (activeTab === 'Decision Queue' && (item.status === 'Pending' || item.status === 'Info Requested'))
      || item.status === (activeTab === 'In Review' ? 'Pending' : activeTab)
    return text.includes(search.toLowerCase())
      && tabMatch
      && (!visaType || item.visaType === visaType)
      && (!purpose || item.purpose === purpose)
      && (!assignedTo || item.assignedTo === assignedTo)
      && (!dateFrom || item.submittedOn >= dateFrom)
      && (!dateTo || item.submittedOn <= dateTo)
  }), [activeTab, assignedTo, dateFrom, dateTo, decisions, purpose, search, visaType])
  const pageSize = 5
  const totalPages = Math.max(1, Math.ceil(filteredDecisions.length / pageSize))
  const visibleDecisions = filteredDecisions.slice((page - 1) * pageSize, page * pageSize)
  const selectedDecision = decisions.find(item => item.caseNo === selectedCase) ?? visibleDecisions[0] ?? decisions[0]
  const history = selectedDecision.history

  const resetFilters = () => {
    setVisaType('')
    setPurpose('')
    setAssignedTo('')
    setDateFrom('2026-11-01')
    setDateTo('2026-11-30')
    setSearch('')
    setActiveTab('Decision Queue')
    setPage(1)
  }

  const selectDecision = (decision: ApplicationDecision) => {
    setSelectedCase(decision.caseNo)
    setDecisionDraft('')
    setRemarks('')
  }

  const saveDecision = () => {
    if (!decisionDraft) {
      setMessage('Select Approve, Reject, or Request Info before saving.')
      return
    }
    const label = decisionDraft === 'Info Requested' ? 'Information Requested' : decisionDraft
    const event = { label, date: 'Nov 23, 2026', time: 'Now', by: 'James Carter' }
    setDecisions(current => current.map(item => item.caseNo === selectedDecision.caseNo
      ? { ...item, status: decisionDraft, stage: decisionDraft === 'Approved' || decisionDraft === 'Rejected' ? 'Final Decision' : decisionDraft === 'Info Requested' ? 'Document Check' : 'Review', history: [event, ...item.history] }
      : item))
    setDecisionDraft('')
    setRemarks('')
    setMessage(`Decision saved for ${selectedDecision.caseNo}: ${label}.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Applications" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<DecisionTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="decisions-page">
      <div className="decisions-hero-art" aria-hidden="true"><span><Globe2 size={92} /></span><Plane size={44} /><i /></div>
      <nav className="decisions-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Applications</span><ChevronRight size={13} /><b>Decision</b></nav>
      <header className="decisions-heading"><div className="decisions-title"><Gavel size={36} /><div><h1>Application Decisions</h1><p>Review, verify and take final decision on submitted travel and visa applications.</p></div></div></header>

      <section className="decisions-metrics" aria-label="Decision summary">
        <article><span className="decision-metric-icon green"><CheckCircle2 size={24} /></span><div><b>{counts.Approved}</b><small>Approved</small></div></article>
        <article><span className="decision-metric-icon red"><CircleX size={24} /></span><div><b>{counts.Rejected}</b><small>Rejected</small></div></article>
        <article><span className="decision-metric-icon amber"><Clock3 size={24} /></span><div><b>{counts.Pending}</b><small>Pending Decision</small></div></article>
        <article><span className="decision-metric-icon purple"><Info size={24} /></span><div><b>{counts['Info Requested']}</b><small>Info Requested</small></div></article>
      </section>

      <div className="decisions-layout">
        <section className="decisions-list-panel">
          <nav className="decisions-tabs" aria-label="Decision filters">{decisionTabs.map(({ label, icon: Icon }) => <button key={label} className={activeTab === label ? 'is-active' : ''} onClick={() => { setActiveTab(label); setPage(1) }}><Icon size={14} />{label}{label === 'Decision Queue' ? ` (${counts.Pending + counts['Info Requested']})` : label === 'Approved' ? ` (${counts.Approved})` : label === 'Rejected' ? ` (${counts.Rejected})` : label === 'Info Requested' ? ` (${counts['Info Requested']})` : ''}</button>)}</nav>
          <div className="decisions-filters">
            <label><span>Visa Type</span><select aria-label="Filter by visa type" value={visaType} onChange={event => { setVisaType(event.target.value); setPage(1) }}><option value="">All Visa Types</option>{Array.from(new Set(sampleDecisions.map(item => item.visaType))).map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={13} /></label>
            <label><span>Travel Purpose</span><select aria-label="Filter by travel purpose" value={purpose} onChange={event => { setPurpose(event.target.value); setPage(1) }}><option value="">All Purposes</option>{Array.from(new Set(sampleDecisions.map(item => item.purpose))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label>
            <label><span>Assigned To</span><select aria-label="Filter by assigned staff" value={assignedTo} onChange={event => { setAssignedTo(event.target.value); setPage(1) }}><option value="">All Staff</option>{Array.from(new Set(sampleDecisions.map(item => item.assignedTo))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label>
            <label className="decisions-date-filter"><CalendarDays size={13} /><span className="sr-only">Submission date from</span><input aria-label="Submission date from" type="date" value={dateFrom} onChange={event => { setDateFrom(event.target.value); setPage(1) }} /><span>–</span><span className="sr-only">Submission date to</span><input aria-label="Submission date to" type="date" value={dateTo} onChange={event => { setDateTo(event.target.value); setPage(1) }} /></label>
            <label className="decisions-search"><Search size={14} /><input aria-label="Search decisions" placeholder="Search by case no. or client name..." value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} /></label>
            <button className="decisions-reset" aria-label="Reset filters" onClick={resetFilters}><X size={14} /></button>
          </div>

          <div className="decisions-table-scroll"><table className="decisions-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all visible decisions" /></th><th>#</th><th>Case No.</th><th>Applicant / Client</th><th>Visa Type</th><th>Submitted On</th><th>Current Stage</th><th>Decision</th><th>Actions</th></tr></thead>
            <tbody>{visibleDecisions.map((decision, index) => <tr key={decision.caseNo} className={selectedCase === decision.caseNo ? 'is-selected' : ''} onClick={() => selectDecision(decision)}>
              <td><input type="checkbox" aria-label={`Select ${decision.caseNo}`} onClick={event => event.stopPropagation()} /></td><td>{(page - 1) * pageSize + index + 1}</td><td><button className="decision-case-link" onClick={event => { event.stopPropagation(); selectDecision(decision) }}>{decision.caseNo}</button></td>
              <td><span className="decision-client"><UserAvatar name={decision.applicant} size="sm" /><span><b>{decision.applicant}</b><small>{decision.passport}</small></span></span></td><td><span className={`decision-visa visa-${decision.visaType.toLowerCase().replace(/[^a-z]+/g, '-')}`}><Plane size={11} />{decision.visaType}</span></td><td><span className="decision-date"><CalendarDays size={12} />{formatSubmittedDate(decision.submittedOn)}</span></td>
              <td><span className={`decision-stage stage-${decision.stage.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{decision.stage}</span></td><td><span className={`decision-status tone-${decisionTone(decision.status)}`}>{decision.status === 'Pending' ? 'Pending' : decision.status}</span></td>
              <td><div className="decision-row-actions"><button aria-label={`View ${decision.caseNo}`} onClick={event => { event.stopPropagation(); selectDecision(decision); setMessage(`${decision.caseNo} selected for decision.`) }}><Eye size={15} /></button><details onClick={event => event.stopPropagation()}><summary aria-label={`More actions for ${decision.caseNo}`}><MoreHorizontal size={15} /></summary><div><button onClick={() => selectDecision(decision)}>View application</button><button onClick={() => { selectDecision(decision); setMessage(`Documents for ${decision.caseNo} are listed in the details panel.`) }}>Review documents</button></div></details></div></td>
            </tr>)}
            {visibleDecisions.length === 0 && <tr><td className="decisions-empty" colSpan={9}><FileCheck2 size={22} /><b>No decisions found</b><span>Try adjusting the status or filters.</span></td></tr>}
            </tbody>
          </table></div>
          <footer className="decisions-pagination"><span>Showing <b>{filteredDecisions.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredDecisions.length)}</b> of <b>{filteredDecisions.length}</b> applications</span><div><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>{[1, 2, 3, 4, 5].map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(Math.min(number, totalPages))}>{number}</button>)}{totalPages > 6 && <><span>…</span><button onClick={() => setPage(totalPages)}>{totalPages}</button></>}<button aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button></div></footer>
        </section>

        <aside className="decisions-side">
          <section className="decision-detail-panel panel"><header><h2><FileText size={16} />Application Decision</h2><em>Case No: {selectedDecision.caseNo}</em></header><div className="decision-person"><span className="decision-initials">{selectedDecision.applicant.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()}</span><div><b>{selectedDecision.applicant}</b><span><a href={`tel:${selectedDecision.phone}`}><UserRound size={12} />{selectedDecision.phone}</a><a href={`mailto:${selectedDecision.email}`}><Mail size={12} />{selectedDecision.email}</a></span></div></div><div className="decision-applicant-meta"><p><Plane size={13} /><span>Visa Type:</span><b>{selectedDecision.visaType}</b></p><p><BriefcaseBusiness size={13} /><span>Travel Purpose:</span><b>{selectedDecision.purpose}</b></p><p><CalendarDays size={13} /><span>Submitted On:</span><b>{formatSubmittedDate(selectedDecision.submittedOn)}</b></p></div><div className="decision-actions" aria-label="Choose a decision"><button className={decisionDraft === 'Approved' ? 'is-active approve' : 'approve'} onClick={() => setDecisionDraft('Approved')}><CircleCheck size={14} />Approve</button><button className={decisionDraft === 'Rejected' ? 'is-active reject' : 'reject'} onClick={() => setDecisionDraft('Rejected')}><CircleX size={14} />Reject</button><button className={decisionDraft === 'Info Requested' ? 'is-active request' : 'request'} onClick={() => setDecisionDraft('Info Requested')}><Info size={14} />Request Info</button></div><label className="decision-remarks"><span>Remarks (Optional)</span><textarea maxLength={250} value={remarks} onChange={event => setRemarks(event.target.value)} placeholder="Enter decision remarks or notes..." /><small>{remarks.length}/250</small></label><button className="client-primary-button decision-save" onClick={saveDecision}><Gavel size={14} />Save Decision</button></section>

          <div className="decision-lower-panels"><section className="decision-documents panel"><header><h2><FileCheck2 size={15} />Application Documents ({decisionDocuments.length}/{decisionDocuments.length})</h2></header>{decisionDocuments.map(document => <div key={document}><CheckCircle2 size={13} /><span>{document}</span><button aria-label={`Download ${document}`} onClick={() => setMessage(`${document} download started.`)}><FileText size={13} /></button></div>)}</section><section className="decision-history panel"><header><h2><Clock3 size={15} />Decision History</h2></header><ol>{history.map((event, index) => <li key={`${event.label}-${event.time}-${index}`} className={index === 0 ? 'is-current' : ''}><span>{index === 0 ? <CircleCheck size={12} /> : null}</span><div><b>{event.label}</b><small>{event.date}, {event.time}</small><small>By: {event.by}</small></div></li>)}{selectedDecision.status === 'Pending' && <li><span /><div><b>Pending Decision</b><small>Current</small></div></li>}</ol></section></div>
        </aside>
      </div>

      {message && <div className="decisions-toast" role="status"><CheckCircle2 size={14} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default ApplicationDecisionsPage

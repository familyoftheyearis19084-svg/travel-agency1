import { useMemo, useState } from 'react'
import {
  Bell, BriefcaseBusiness, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleCheck, CircleX,
  Clock3, Download, Eye, FileCheck2, FileText, Globe2, Home,
  Mail, MapPin, Menu, MoreHorizontal, Plane, Search, Send, UserRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './SubmittedApplicationsPage.css'

type SubmittedStatus = 'Under Review' | 'Approved' | 'Rejected' | 'Pending Docs'
type SubmittedApplication = {
  caseNo: string
  applicant: string
  passport: string
  phone: string
  email: string
  visaType: string
  purpose: string
  submittedOn: string
  status: SubmittedStatus
  progress: number
  documents: number
  assignedTo: string
}

const sampleSubmitted: SubmittedApplication[] = [
  { caseNo: 'VC-1045', applicant: 'Ali Raza', passport: 'PK1234567', phone: '+92 300 1234567', email: 'ali.raza@email.com', visaType: 'Visit Visa – USA', purpose: 'Tourism', submittedOn: '2026-11-12', status: 'Under Review', progress: 3, documents: 5, assignedTo: 'Aisha Khan' },
  { caseNo: 'UM-2093', applicant: 'Sara Khan', passport: 'PK9876543', phone: '+92 301 5544332', email: 'sara.khan@email.com', visaType: 'Umrah Visa', purpose: 'Religious', submittedOn: '2026-11-10', status: 'Approved', progress: 5, documents: 5, assignedTo: 'Hamza Ali' },
  { caseNo: 'DR-3321', applicant: 'Hamza Ali', passport: 'PK1122334', phone: '+92 302 6677889', email: 'hamza.ali@email.com', visaType: 'Study Visa – UK', purpose: 'Education', submittedOn: '2026-11-08', status: 'Pending Docs', progress: 2, documents: 2, assignedTo: 'Aisha Khan' },
  { caseNo: 'TC-7789', applicant: 'Maryam Fatima', passport: 'PK5566778', phone: '+92 303 1122334', email: 'maryam.fatima@email.com', visaType: 'Tourist Visa – Turkey', purpose: 'Tourism', submittedOn: '2026-11-07', status: 'Under Review', progress: 3, documents: 5, assignedTo: 'Usman Baig' },
  { caseNo: 'GT-4451', applicant: 'Zain Abbas', passport: 'PK9988776', phone: '+92 304 4455667', email: 'zain.abbas@email.com', visaType: 'Visit Visa – Schengen', purpose: 'Business', submittedOn: '2026-11-06', status: 'Approved', progress: 5, documents: 5, assignedTo: 'Aisha Khan' },
  { caseNo: 'VI-6680', applicant: 'Nadia Aslam', passport: 'PK3344556', phone: '+92 305 2211009', email: 'nadia.aslam@email.com', visaType: 'Visit Visa – Canada', purpose: 'Family Visit', submittedOn: '2026-11-05', status: 'Approved', progress: 5, documents: 5, assignedTo: 'Hamza Ali' },
  { caseNo: 'TB-9902', applicant: 'Bilal Khan', passport: 'PK7711223', phone: '+92 306 9988776', email: 'bilal.khan@email.com', visaType: 'Business Visa – UAE', purpose: 'Business', submittedOn: '2026-11-04', status: 'Rejected', progress: 4, documents: 5, assignedTo: 'Usman Baig' },
  { caseNo: 'UM-2094', applicant: 'Ayesha Khan', passport: 'PK6644221', phone: '+92 307 4477881', email: 'ayesha.khan@email.com', visaType: 'Umrah Visa', purpose: 'Religious', submittedOn: '2026-11-03', status: 'Approved', progress: 5, documents: 5, assignedTo: 'Aisha Khan' },
  { caseNo: 'VC-1050', applicant: 'Usman Baig', passport: 'PK2211445', phone: '+92 308 1234432', email: 'usman.baig@email.com', visaType: 'Visit Visa – UK', purpose: 'Tourism', submittedOn: '2026-11-02', status: 'Under Review', progress: 3, documents: 5, assignedTo: 'Hamza Ali' },
  { caseNo: 'SP-9421', applicant: 'Maham Tariq', passport: 'PK4499001', phone: '+92 309 5566778', email: 'maham.tariq@email.com', visaType: 'Student Visa – USA', purpose: 'Education', submittedOn: '2026-11-01', status: 'Pending Docs', progress: 2, documents: 3, assignedTo: 'Usman Baig' },
]

const allSubmittedApplications = Array.from({ length: 246 }, (_, index): SubmittedApplication => {
  const sample = sampleSubmitted[index % sampleSubmitted.length]
  return index < sampleSubmitted.length ? sample : {
    ...sample,
    caseNo: `VC-${1200 + index}`,
    applicant: `${sample.applicant} ${Math.floor(index / sampleSubmitted.length) + 1}`,
    submittedOn: `2026-11-${String(28 - index % 20).padStart(2, '0')}`,
  }
})

const submissionTabs = [
  { label: 'Submitted Applications', status: '', icon: Send },
  { label: 'In Review', status: 'Under Review', icon: Search },
  { label: 'Approved', status: 'Approved', icon: CircleCheck },
  { label: 'Rejected', status: 'Rejected', icon: CircleX },
  { label: 'Pending Documents', status: 'Pending Docs', icon: FileText },
]
const submittedDocuments = ['Passport Copy (Front & Back)', 'CNIC / National ID', 'Photograph (Recent)', 'Bank Statement', 'Travel Itinerary']
const submissionStages = ['Application Submitted', 'Documents Verified', 'Review in Progress', 'Decision', 'Completed']
const readableDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
const submittedTone = (status: SubmittedStatus) => status === 'Approved' ? 'green' : status === 'Under Review' ? 'blue' : status === 'Pending Docs' ? 'amber' : 'red'

function SubmittedTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar submitted-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search applications, case no., client name, passport, visa type..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleCheck size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function SubmittedApplicationsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Submitted Applications')
  const [visaType, setVisaType] = useState('')
  const [purpose, setPurpose] = useState('')
  const [search, setSearch] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-11-01')
  const [dateTo, setDateTo] = useState('2026-11-30')
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [selectedApplication, setSelectedApplication] = useState<SubmittedApplication>(sampleSubmitted[0])
  const [message, setMessage] = useState('')

  const activeStatus = submissionTabs.find(tab => tab.label === activeTab)?.status ?? ''
  const filteredApplications = useMemo(() => allSubmittedApplications.filter(application => {
    const text = `${application.caseNo} ${application.applicant} ${application.passport} ${application.visaType} ${application.purpose}`.toLowerCase()
    return text.includes(search.toLowerCase())
      && (!activeStatus || application.status === activeStatus)
      && (!visaType || application.visaType === visaType)
      && (!purpose || application.purpose === purpose)
      && (!dateFrom || application.submittedOn >= dateFrom)
      && (!dateTo || application.submittedOn <= dateTo)
  }), [activeStatus, dateFrom, dateTo, purpose, search, visaType])
  const pageSize = 5
  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / pageSize))
  const visibleApplications = filteredApplications.slice((page - 1) * pageSize, page * pageSize)
  const workflowIndex = selectedApplication.status === 'Approved' ? 4 : selectedApplication.status === 'Rejected' ? 3 : selectedApplication.status === 'Pending Docs' ? 1 : 2

  const resetFilters = () => {
    setVisaType('')
    setPurpose('')
    setSearch('')
    setDateFrom('2026-11-01')
    setDateTo('2026-11-30')
    setActiveTab('Submitted Applications')
    setPage(1)
  }

  const selectAllVisible = (checked: boolean) => setSelectedIds(current => checked
    ? Array.from(new Set([...current, ...visibleApplications.map(application => application.caseNo)]))
    : current.filter(id => !visibleApplications.some(application => application.caseNo === id)))

  const showMessage = (text: string) => setMessage(text)

  return <AppShell
    sidebar={<WorkspaceSidebar active="Applications" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<SubmittedTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="submitted-page">
      <div className="submitted-hero-art" aria-hidden="true"><span className="submitted-world"><Globe2 size={92} /></span><span className="submitted-plane"><Plane size={46} /></span><i /></div>
      <nav className="submitted-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Applications</span><ChevronRight size={13} /><b>Submitted Applications</b></nav>
      <header className="submitted-heading"><div className="submitted-title"><FileCheck2 size={35} /><div><h1>Submitted Applications</h1><p>View and manage applications that have been submitted with all required documents.</p></div></div></header>

      <section className="submitted-metrics" aria-label="Submitted application summary">
        <article><span className="submitted-metric-icon red"><FileCheck2 size={22} /></span><div><b>246</b><small>Total Submitted</small></div></article>
        <article><span className="submitted-metric-icon blue"><Search size={22} /></span><div><b>38</b><small>Under Review</small></div></article>
        <article><span className="submitted-metric-icon green"><CheckCircle2 size={22} /></span><div><b>187</b><small>Approved</small></div></article>
        <article><span className="submitted-metric-icon red"><CircleX size={22} /></span><div><b>14</b><small>Rejected</small></div></article>
        <article><span className="submitted-metric-icon amber"><Clock3 size={22} /></span><div><b>7</b><small>Pending Docs</small></div></article>
      </section>

      <div className="submitted-layout">
        <section className="submitted-list-panel">
          <nav className="submitted-tabs" aria-label="Submitted application statuses">{submissionTabs.map(({ label, icon: Icon }) => <button key={label} className={activeTab === label ? 'is-active' : ''} onClick={() => { setActiveTab(label); setPage(1) }}><Icon size={14} />{label}</button>)}</nav>
          <div className="submitted-filters">
            <label><span>Visa Type</span><select aria-label="Filter by visa type" value={visaType} onChange={event => { setVisaType(event.target.value); setPage(1) }}><option value="">All Visa Types</option>{Array.from(new Set(sampleSubmitted.map(item => item.visaType))).map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={13} /></label>
            <label><span>Travel Purpose</span><select aria-label="Filter by travel purpose" value={purpose} onChange={event => { setPurpose(event.target.value); setPage(1) }}><option value="">All Purposes</option>{Array.from(new Set(sampleSubmitted.map(item => item.purpose))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label>
            <label className="submitted-date-filter"><CalendarDays size={13} /><span className="sr-only">Submission date from</span><input aria-label="Submission date from" type="date" value={dateFrom} onChange={event => { setDateFrom(event.target.value); setPage(1) }} /><span>–</span><span className="sr-only">Submission date to</span><input aria-label="Submission date to" type="date" value={dateTo} onChange={event => { setDateTo(event.target.value); setPage(1) }} /></label>
            <label className="submitted-search"><Search size={14} /><input aria-label="Search submitted applications" placeholder="Search by case no., client name..." value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} /></label>
            <button className="submitted-reset" aria-label="Reset filters" onClick={resetFilters}><X size={14} /></button>
          </div>

          {selectedIds.length > 0 && <div className="submitted-bulk"><b>{selectedIds.length} selected</b><button onClick={() => showMessage('Selected applications marked for review.')}>Mark for Review</button><button onClick={() => setSelectedIds([])}>Clear</button></div>}

          <div className="submitted-table-scroll"><table className="submitted-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all visible applications" checked={visibleApplications.length > 0 && visibleApplications.every(item => selectedIds.includes(item.caseNo))} onChange={event => selectAllVisible(event.target.checked)} /></th><th>#</th><th>Case No.</th><th>Applicant / Client</th><th>Visa Type</th><th>Travel Purpose</th><th>Submitted On</th><th>Status</th><th>Progress</th><th>Actions</th></tr></thead>
            <tbody>{visibleApplications.map((application, index) => <tr key={application.caseNo} className={selectedApplication.caseNo === application.caseNo ? 'is-selected' : ''} onClick={() => setSelectedApplication(application)}>
              <td><input type="checkbox" aria-label={`Select ${application.caseNo}`} checked={selectedIds.includes(application.caseNo)} onClick={event => event.stopPropagation()} onChange={event => setSelectedIds(current => event.target.checked ? [...current, application.caseNo] : current.filter(id => id !== application.caseNo))} /></td>
              <td>{(page - 1) * pageSize + index + 1}</td>
              <td><button className="submitted-case-link" onClick={event => { event.stopPropagation(); setSelectedApplication(application) }}>{application.caseNo}</button></td>
              <td><span className="submitted-client"><UserAvatar name={application.applicant} size="sm" /><span><b>{application.applicant}</b><small>{application.passport}</small></span></span></td>
              <td><span className={`submitted-visa visa-${application.visaType.toLowerCase().replace(/[^a-z]+/g, '-')}`}><Plane size={11} />{application.visaType}</span></td>
              <td>{application.purpose}</td><td><span className="submitted-date"><CalendarDays size={12} />{readableDate(application.submittedOn)}</span></td>
              <td><span className={`submitted-status tone-${submittedTone(application.status)}`}>{application.status}</span></td>
              <td><div className="submitted-progress"><b>{application.documents}/{submittedDocuments.length}</b><span><i className={`fill-${submittedTone(application.status)}`} style={{ width: `${application.documents / submittedDocuments.length * 100}%` }} /></span></div></td>
              <td><div className="submitted-row-actions"><button aria-label={`View ${application.caseNo}`} onClick={event => { event.stopPropagation(); setSelectedApplication(application); showMessage(`${application.caseNo} details selected.`) }}><Eye size={15} /></button><details onClick={event => event.stopPropagation()}><summary aria-label={`More actions for ${application.caseNo}`}><MoreHorizontal size={15} /></summary><div><button onClick={() => setSelectedApplication(application)}>View application</button><button onClick={() => showMessage(`Update sent to ${application.applicant}.`)}>Send update</button></div></details></div></td>
            </tr>)}
            {visibleApplications.length === 0 && <tr><td className="submitted-empty" colSpan={10}><FileCheck2 size={22} /><b>No submitted applications found</b><span>Try changing the status or adjusting the filters.</span></td></tr>}
            </tbody>
          </table></div>
          <footer className="submitted-pagination"><span>Showing <b>{filteredApplications.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredApplications.length)}</b> of <b>{filteredApplications.length}</b> applications</span><div><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>{[1, 2, 3, 4, 5].map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(Math.min(number, totalPages))}>{number}</button>)}{totalPages > 6 && <><span>…</span><button onClick={() => setPage(totalPages)}>{totalPages}</button></>}<button aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button></div></footer>
        </section>

        <aside className="submitted-side">
          <section className="submitted-details panel"><header><h2><FileText size={16} />Application Details</h2><em>Case No: {selectedApplication.caseNo}</em></header><div className="submitted-person"><span className="submitted-initials">{selectedApplication.applicant.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()}</span><div><b>{selectedApplication.applicant}</b><span><a href={`tel:${selectedApplication.phone}`}><UserRound size={12} />{selectedApplication.phone}</a><a href={`mailto:${selectedApplication.email}`}><Mail size={12} />{selectedApplication.email}</a></span></div></div><div className="submitted-detail-lines"><p><Plane size={13} /><span>Visa Type:</span><b>{selectedApplication.visaType}</b></p><p><BriefcaseBusiness size={13} /><span>Travel Purpose:</span><b>{selectedApplication.purpose}</b><em className={`submitted-status tone-${submittedTone(selectedApplication.status)}`}>{selectedApplication.status}</em></p><p><CalendarDays size={13} /><span>Submitted On:</span><b>{readableDate(selectedApplication.submittedOn)}</b></p></div></section>
          <section className="submitted-progress-panel panel"><header><h2><FileCheck2 size={16} />Application Progress</h2><b>Step {workflowIndex + 1} of {submissionStages.length}</b></header><ol>{submissionStages.map((stage, index) => <li key={stage} className={`${index < workflowIndex ? 'is-complete' : ''}${index === workflowIndex ? 'is-current' : ''}`}><span>{index < workflowIndex ? <Check size={12} /> : index === workflowIndex ? <Clock3 size={12} /> : null}</span><b>{stage}</b></li>)}</ol></section>
          <section className="submitted-documents panel"><header><h2><FileCheck2 size={16} />Submitted Documents ({selectedApplication.documents})</h2><button onClick={() => showMessage(`Showing documents for ${selectedApplication.caseNo}.`)}>View All</button></header>{submittedDocuments.slice(0, selectedApplication.documents).map(document => <div key={document}><CheckCircle2 size={14} /><span>{document}</span><button aria-label={`Download ${document}`} onClick={() => showMessage(`${document} download started.`)}><Download size={14} /></button></div>)}</section>
        </aside>
      </div>

      {message && <div className="submitted-toast" role="status"><CheckCircle2 size={14} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default SubmittedApplicationsPage

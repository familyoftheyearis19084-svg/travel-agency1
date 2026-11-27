import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowDownToLine, Bell, BriefcaseBusiness, CalendarDays, Check,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleCheck,
  CircleX, Clock3, Eye, FileCheck2, FileText, Flag, Globe2, Home,
  MapPin, Menu, MoreHorizontal, Plus, Search, SlidersHorizontal, Upload,
  X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ApplicationsPage.css'

type ApplicationStatus = 'In Progress' | 'Pending Docs' | 'Under Review' | 'Approved' | 'Rejected' | 'Completed'
type Application = {
  caseNo: string
  client: string
  visaType: string
  purpose: string
  applicationDate: string
  expectedDate: string
  status: ApplicationStatus
  progress: number
  assignedTo: string
}

const seedApplications: Application[] = [
  { caseNo: 'VC-1045', client: 'Ali Raza', visaType: 'Visit Visa – USA', purpose: 'Tourism', applicationDate: '2026-11-12', expectedDate: '2026-11-28', status: 'Approved', progress: 100, assignedTo: 'Aisha Khan' },
  { caseNo: 'UM-2093', client: 'Sara Khan', visaType: 'Umrah Visa', purpose: 'Religious', applicationDate: '2026-11-10', expectedDate: '2026-11-20', status: 'In Progress', progress: 65, assignedTo: 'Hamza Ali' },
  { caseNo: 'DR-3321', client: 'Hamza Ali', visaType: 'Study Visa – UK', purpose: 'Education', applicationDate: '2026-11-08', expectedDate: '2026-12-15', status: 'Pending Docs', progress: 40, assignedTo: 'Aisha Khan' },
  { caseNo: 'TC-7789', client: 'Maryam Fatima', visaType: 'Tourist Visa – Turkey', purpose: 'Tourism', applicationDate: '2026-11-07', expectedDate: '2026-11-25', status: 'Under Review', progress: 70, assignedTo: 'Usman Baig' },
  { caseNo: 'GT-4451', client: 'Zain Abbas', visaType: 'Visit Visa – Schengen', purpose: 'Business', applicationDate: '2026-11-06', expectedDate: '2026-12-02', status: 'In Progress', progress: 55, assignedTo: 'Aisha Khan' },
  { caseNo: 'VI-6680', client: 'Nadia Aslam', visaType: 'Visit Visa – Canada', purpose: 'Family Visit', applicationDate: '2026-11-05', expectedDate: '2026-11-27', status: 'Approved', progress: 100, assignedTo: 'Hamza Ali' },
  { caseNo: 'TB-9902', client: 'Bilal Khan', visaType: 'Business Visa – UAE', purpose: 'Business', applicationDate: '2026-11-04', expectedDate: '2026-12-01', status: 'Rejected', progress: 0, assignedTo: 'Usman Baig' },
  { caseNo: 'UM-2094', client: 'Ayesha Khan', visaType: 'Umrah Visa', purpose: 'Religious', applicationDate: '2026-11-03', expectedDate: '2026-11-24', status: 'Completed', progress: 100, assignedTo: 'Aisha Khan' },
  { caseNo: 'VC-1050', client: 'Usman Baig', visaType: 'Visit Visa – UK', purpose: 'Tourism', applicationDate: '2026-11-02', expectedDate: '2026-11-30', status: 'Under Review', progress: 76, assignedTo: 'Hamza Ali' },
  { caseNo: 'SP-9421', client: 'Maham Tariq', visaType: 'Student Visa – USA', purpose: 'Education', applicationDate: '2026-11-01', expectedDate: '2026-12-10', status: 'Pending Docs', progress: 35, assignedTo: 'Usman Baig' },
  { caseNo: 'TR-6702', client: 'Hira Shah', visaType: 'Tourist Visa – Japan', purpose: 'Tourism', applicationDate: '2026-11-14', expectedDate: '2026-12-05', status: 'In Progress', progress: 52, assignedTo: 'Aisha Khan' },
  { caseNo: 'VC-1058', client: 'Omar Farooq', visaType: 'Visit Visa – UAE', purpose: 'Family Visit', applicationDate: '2026-11-13', expectedDate: '2026-11-22', status: 'Approved', progress: 100, assignedTo: 'Hamza Ali' },
  { caseNo: 'ST-2351', client: 'Ayesha Noor', visaType: 'Study Visa – Canada', purpose: 'Education', applicationDate: '2026-11-12', expectedDate: '2026-12-18', status: 'In Progress', progress: 60, assignedTo: 'Usman Baig' },
  { caseNo: 'VC-1072', client: 'Mariam Iqbal', visaType: 'Visit Visa – Australia', purpose: 'Tourism', applicationDate: '2026-11-11', expectedDate: '2026-12-08', status: 'Pending Docs', progress: 42, assignedTo: 'Aisha Khan' },
]

const applicationsSeed = Array.from({ length: 128 }, (_, index): Application => {
  const sample = seedApplications[index % seedApplications.length]
  return index < seedApplications.length ? sample : {
    ...sample,
    caseNo: `VC-${1100 + index}`,
    client: `${sample.client} ${Math.floor(index / seedApplications.length) + 1}`,
    applicationDate: `2026-11-${String(28 - index % 20).padStart(2, '0')}`,
  }
})

const statusTabs = [
  { label: 'All Applications', icon: FileCheck2 },
  { label: 'In Progress', icon: Clock3 },
  { label: 'Pending Docs', icon: FileText },
  { label: 'Under Review', icon: Search },
  { label: 'Approved', icon: CircleCheck },
  { label: 'Rejected', icon: CircleX },
  { label: 'Completed', icon: Flag },
]

const workflowSteps = [
  'Application Created',
  'Documents Submitted',
  'Under Review',
  'Interview / Appointment',
  'Decision & Visa Processing',
  'Completed',
]

const formatDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
const statusTone = (status: ApplicationStatus) => status === 'Approved' || status === 'Completed' ? 'green'
  : status === 'In Progress' ? 'blue'
    : status === 'Pending Docs' ? 'amber'
      : status === 'Under Review' ? 'purple' : 'red'

function ApplicationsTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar applications-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, applications, case no., passport, or visa type..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleCheck size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ApplicationsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [applications, setApplications] = useState(applicationsSeed)
  const [activeStatus, setActiveStatus] = useState('All Applications')
  const [search, setSearch] = useState('')
  const [visaType, setVisaType] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [purpose, setPurpose] = useState('')
  const [assignedTo, setAssignedTo] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-11-01')
  const [dateTo, setDateTo] = useState('2026-11-30')
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(applicationsSeed[3])
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [newClient, setNewClient] = useState('')
  const [newVisaType, setNewVisaType] = useState('Visit Visa – USA')
  const [newPurpose, setNewPurpose] = useState('Tourism')

  const filteredApplications = useMemo(() => applications.filter(application => {
    const query = `${application.caseNo} ${application.client} ${application.visaType} ${application.purpose} ${application.assignedTo}`.toLowerCase()
    const tabMatch = activeStatus === 'All Applications' || application.status === activeStatus
    return query.includes(search.toLowerCase())
      && tabMatch
      && (!visaType || application.visaType === visaType)
      && (!statusFilter || application.status === statusFilter)
      && (!purpose || application.purpose === purpose)
      && (!assignedTo || application.assignedTo === assignedTo)
      && (!dateFrom || application.applicationDate >= dateFrom)
      && (!dateTo || application.applicationDate <= dateTo)
  }), [applications, activeStatus, search, visaType, statusFilter, purpose, assignedTo, dateFrom, dateTo])
  const pageSize = 7
  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / pageSize))
  const visibleApplications = filteredApplications.slice((page - 1) * pageSize, page * pageSize)
  const currentApplication = selectedApplication ?? visibleApplications[0] ?? null
  const stageIndex = currentApplication?.status === 'Completed' || currentApplication?.status === 'Approved' ? 5
    : currentApplication?.status === 'Under Review' ? 2
      : currentApplication?.status === 'Pending Docs' ? 1
        : currentApplication?.status === 'Rejected' ? 4 : 1

  const resetFilters = () => {
    setSearch('')
    setVisaType('')
    setStatusFilter('')
    setPurpose('')
    setAssignedTo('')
    setDateFrom('')
    setDateTo('')
    setActiveStatus('All Applications')
    setPage(1)
  }

  const exportApplications = () => {
    const headers = ['Case No.', 'Client Name', 'Visa Type', 'Travel Purpose', 'Application Date', 'Expected Date', 'Status', 'Progress']
    const rows = filteredApplications.map(item => [item.caseNo, item.client, item.visaType, item.purpose, item.applicationDate, item.expectedDate, item.status, `${item.progress}%`])
    const csv = [headers, ...rows].map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const link = document.createElement('a')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.href = url
    link.download = 'applications.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Application list exported.')
  }

  const createApplication = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const application: Application = {
      caseNo: `APP-${Date.now().toString().slice(-5)}`,
      client: newClient.trim(),
      visaType: newVisaType,
      purpose: newPurpose,
      applicationDate: '2026-11-23',
      expectedDate: '2026-12-23',
      status: 'In Progress',
      progress: 10,
      assignedTo: 'Aisha Khan',
    }
    setApplications(current => [application, ...current])
    setSelectedApplication(application)
    setPage(1)
    setActiveStatus('All Applications')
    setDialogOpen(false)
    setNewClient('')
    setMessage(`Application created for ${application.client}.`)
  }

  const selectApplication = (application: Application) => setSelectedApplication(application)
  const selectAll = (checked: boolean) => setSelectedIds(current => checked
    ? Array.from(new Set([...current, ...visibleApplications.map(application => application.caseNo)]))
    : current.filter(id => !visibleApplications.some(application => application.caseNo === id)))

  return <AppShell
    sidebar={<WorkspaceSidebar active="Applications" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ApplicationsTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="applications-page">
      <nav className="applications-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Applications</span><ChevronRight size={13} /><b>All Applications</b></nav>
      <header className="applications-heading"><div className="applications-heading-title"><Globe2 size={32} /><div><h1>Applications</h1><p>Manage all travel, visa, and package applications from creation to completion with full tracking and status.</p></div></div><div className="applications-heading-actions"><button className="client-secondary-button" onClick={exportApplications}><ArrowDownToLine size={15} />Export</button><button className="client-primary-button" onClick={() => setDialogOpen(true)}><Plus size={16} />New Application</button></div></header>

      <nav className="applications-status-tabs" aria-label="Application statuses">{statusTabs.map(({ label, icon: Icon }) => <button key={label} className={activeStatus === label ? 'is-active' : ''} onClick={() => { setActiveStatus(label); setPage(1) }}><Icon size={15} />{label}</button>)}</nav>

      <section className="applications-metrics" aria-label="Application metrics">
        <article><span className="application-metric-icon red"><FileText size={22} /></span><div><b>128</b><small>Total Applications</small></div></article>
        <article><span className="application-metric-icon blue"><Clock3 size={22} /></span><div><b>26</b><small>In Progress</small></div></article>
        <article><span className="application-metric-icon amber"><FileText size={22} /></span><div><b>18</b><small>Pending Docs</small></div></article>
        <article><span className="application-metric-icon purple"><Search size={22} /></span><div><b>12</b><small>Under Review</small></div></article>
        <article><span className="application-metric-icon green"><CheckCircle2 size={22} /></span><div><b>58</b><small>Approved</small></div></article>
        <article><span className="application-metric-icon red"><CircleX size={22} /></span><div><b>6</b><small>Rejected</small></div></article>
        <article><span className="application-metric-icon blue"><Flag size={22} /></span><div><b>8</b><small>Completed</small></div></article>
      </section>

      <div className="applications-content">
        <section className="applications-table-panel">
          <div className="applications-filters">
            <label><span>Visa Type</span><select aria-label="Filter by visa type" value={visaType} onChange={event => { setVisaType(event.target.value); setPage(1) }}><option value="">All Visa Types</option>{Array.from(new Set(applicationsSeed.map(application => application.visaType))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={12} /></label>
            <label><span>Application Status</span><select aria-label="Filter by application status" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option value="">All Statuses</option>{statusTabs.slice(1).map(tab => <option key={tab.label}>{tab.label}</option>)}</select><ChevronDown size={12} /></label>
            <label><span>Travel Purpose</span><select aria-label="Filter by travel purpose" value={purpose} onChange={event => { setPurpose(event.target.value); setPage(1) }}><option value="">All Purposes</option>{Array.from(new Set(applicationsSeed.map(application => application.purpose))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={12} /></label>
            <label><span>Assigned To</span><select aria-label="Filter by assigned staff" value={assignedTo} onChange={event => { setAssignedTo(event.target.value); setPage(1) }}><option value="">All Staff</option>{Array.from(new Set(applicationsSeed.map(application => application.assignedTo))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={12} /></label>
            <label className="applications-date-filter"><CalendarDays size={13} /><span className="sr-only">Application date from</span><input aria-label="Application date from" type="date" value={dateFrom} onChange={event => { setDateFrom(event.target.value); setPage(1) }} /><span>–</span><span className="sr-only">Application date to</span><input aria-label="Application date to" type="date" value={dateTo} onChange={event => { setDateTo(event.target.value); setPage(1) }} /></label>
            <label className="applications-search"><Search size={14} /><input aria-label="Search applications" placeholder="Search by client name, case no..." value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} /></label>
            <button className="applications-reset" aria-label="Reset filters" onClick={resetFilters}><SlidersHorizontal size={15} /></button>
          </div>

          {selectedIds.length > 0 && <div className="applications-bulk-actions"><span>{selectedIds.length} selected</span><button onClick={() => setMessage('Selected applications marked for review.')}><Check size={13} />Mark for Review</button><button onClick={() => setSelectedIds([])}>Clear</button></div>}

          <div className="applications-table-scroll"><table className="applications-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all visible applications" checked={visibleApplications.length > 0 && visibleApplications.every(application => selectedIds.includes(application.caseNo))} onChange={event => selectAll(event.target.checked)} /></th><th>#</th><th>Case No.</th><th>Client Name</th><th>Visa Type</th><th>Travel Purpose</th><th>Application Date</th><th>Expected Date</th><th>Status</th><th>Progress</th><th>Actions</th></tr></thead>
            <tbody>{visibleApplications.map((application, index) => <tr key={application.caseNo} className={currentApplication?.caseNo === application.caseNo ? 'is-selected' : ''} onClick={() => selectApplication(application)}>
              <td><input type="checkbox" aria-label={`Select ${application.caseNo}`} checked={selectedIds.includes(application.caseNo)} onClick={event => event.stopPropagation()} onChange={event => setSelectedIds(current => event.target.checked ? [...current, application.caseNo] : current.filter(id => id !== application.caseNo))} /></td>
              <td>{(page - 1) * pageSize + index + 1}</td>
              <td><button className="application-case-link" onClick={event => { event.stopPropagation(); setSelectedApplication(application); setMessage(`${application.caseNo} selected.`) }}>{application.caseNo}</button></td>
              <td><span className="application-client-cell"><UserAvatar name={application.client} size="sm" /><b>{application.client}</b></span></td><td><span className={`application-visa-pill visa-${application.visaType.toLowerCase().replace(/[^a-z]+/g, '-')}`}><BriefcaseBusiness size={11} />{application.visaType}</span></td>
              <td>{application.purpose}</td><td><span className="application-date"><CalendarDays size={12} />{formatDate(application.applicationDate)}</span></td><td><span className="application-date"><CalendarDays size={12} />{formatDate(application.expectedDate)}</span></td>
              <td><span className={`application-status status-${statusTone(application.status)}`}>{application.status}</span></td><td><div className="application-progress"><span><i className={`progress-${statusTone(application.status)}`} style={{ width: `${application.progress}%` }} /></span><b>{application.progress}%</b></div></td>
              <td><div className="application-row-actions"><button aria-label={`View ${application.caseNo}`} onClick={event => { event.stopPropagation(); setSelectedApplication(application); setDetailsOpen(true) }}><Eye size={15} /></button><details onClick={event => event.stopPropagation()}><summary aria-label={`More actions for ${application.caseNo}`}><MoreHorizontal size={15} /></summary><div><button onClick={() => { setSelectedApplication(application); setDetailsOpen(true) }}>View details</button><button onClick={() => setMessage(`Update requested for ${application.caseNo}.`)}>Edit application</button><button onClick={() => setMessage(`Reminder sent to ${application.client}.`)}>Send client update</button></div></details></div></td>
            </tr>)}
            {visibleApplications.length === 0 && <tr><td className="applications-empty" colSpan={11}><FileCheck2 size={22} /><b>No applications found</b><span>Try adjusting or resetting the filters.</span></td></tr>}
            </tbody>
          </table></div>
          <footer className="applications-pagination"><span>Showing <b>{filteredApplications.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredApplications.length)}</b> of <b>{filteredApplications.length.toLocaleString()}</b> applications</span><div><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>{Array.from({ length: Math.min(totalPages, 5) }, (_, index) => index + 1).map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}{totalPages > 5 && <><span>…</span><button onClick={() => setPage(totalPages)}>{totalPages}</button></>}<button aria-label="Next page" disabled={page === totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button></div></footer>
        </section>

        <aside className="applications-side">
          <section className="application-workflow panel"><header><h2><CalendarDays size={16} />Application Workflow</h2></header><ol>{workflowSteps.map((step, index) => <li key={step} className={`${index < stageIndex ? 'is-complete' : ''}${index === stageIndex ? ' is-current' : ''}`}><span>{index < stageIndex ? <Check size={12} /> : index === stageIndex ? <CircleCheck size={13} /> : null}</span><b>{step}</b></li>)}</ol>{currentApplication && <p>Current: <strong>{currentApplication.status}</strong></p>}</section>
          <section className="application-quick-actions panel"><header><h2><FileCheck2 size={16} />Quick Actions</h2></header><div><button onClick={() => setDialogOpen(true)}><Plus size={16} /><span>Create Application</span><ChevronRight size={14} /></button><button onClick={() => setMessage('Choose an application to attach documents.')}><Upload size={15} /><span>Upload Documents</span><ChevronRight size={14} /></button><button onClick={() => setMessage('Appointment scheduling is ready for the selected application.')}><CalendarDays size={15} /><span>Schedule Appointment</span><ChevronRight size={14} /></button><button onClick={() => setMessage(currentApplication ? `Update sent to ${currentApplication.client}.` : 'Select an application first.')}><FileText size={15} /><span>Send Update to Client</span><ChevronRight size={14} /></button></div></section>
        </aside>
      </div>

      {message && <div className="applications-toast" role="status"><CheckCircle2 size={14} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {detailsOpen && selectedApplication && <div className="application-detail-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDetailsOpen(false) }}><section className="application-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="application-detail-title"><header><div><FileCheck2 size={18} /><h2 id="application-detail-title">Application Details</h2></div><button aria-label="Close application details" onClick={() => setDetailsOpen(false)}><X size={17} /></button></header><div className="application-detail-body"><div><small>Case No.</small><b>{selectedApplication.caseNo}</b></div><div><small>Client</small><b>{selectedApplication.client}</b></div><div><small>Visa Type</small><b>{selectedApplication.visaType}</b></div><div><small>Travel Purpose</small><b>{selectedApplication.purpose}</b></div><div><small>Application Date</small><b>{formatDate(selectedApplication.applicationDate)}</b></div><div><small>Expected Date</small><b>{formatDate(selectedApplication.expectedDate)}</b></div><div><small>Status</small><span className={`application-status status-${statusTone(selectedApplication.status)}`}>{selectedApplication.status}</span></div><div><small>Progress</small><b>{selectedApplication.progress}%</b></div></div><footer><button className="client-secondary-button" onClick={() => setDetailsOpen(false)}>Close</button><button className="client-primary-button" onClick={() => { setMessage(`Update sent to ${selectedApplication.client}.`); setDetailsOpen(false) }}><FileText size={14} />Send Update</button></footer></section></div>}
      {dialogOpen && <div className="application-detail-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDialogOpen(false) }}><section className="application-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="application-create-title"><header><div><Plus size={18} /><h2 id="application-create-title">New Application</h2></div><button aria-label="Close application form" onClick={() => setDialogOpen(false)}><X size={17} /></button></header><form onSubmit={createApplication}><label>Client name<input required value={newClient} onChange={event => setNewClient(event.target.value)} placeholder="Enter client name" /></label><label>Visa type<select value={newVisaType} onChange={event => setNewVisaType(event.target.value)}>{Array.from(new Set(applicationsSeed.map(application => application.visaType))).map(type => <option key={type}>{type}</option>)}</select></label><label>Travel purpose<select value={newPurpose} onChange={event => setNewPurpose(event.target.value)}>{Array.from(new Set(applicationsSeed.map(application => application.purpose))).map(value => <option key={value}>{value}</option>)}</select></label><footer><button type="button" className="client-secondary-button" onClick={() => setDialogOpen(false)}>Cancel</button><button type="submit" className="client-primary-button"><Plus size={14} />Create Application</button></footer></form></section></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default ApplicationsPage

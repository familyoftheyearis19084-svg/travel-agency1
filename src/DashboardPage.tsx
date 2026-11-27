import { useEffect, useState } from 'react'
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, Building2,
  CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardCheck, Coins, FileCheck2, FileText, Filter, Flag, Globe2, Home,
  LayoutDashboard, Layers3, MapPin, Menu, Search, UserRound, Users, WalletCards,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './DashboardPage.css'

type IconType = typeof Users

const kpis: { label: string; value: string; change: string; icon: IconType; tone: string; down?: boolean }[] = [
  { label: 'Total Leads', value: '1,248', change: '+12.6%', icon: Users, tone: 'red' },
  { label: 'Active Clients', value: '892', change: '+8.3%', icon: UserRound, tone: 'red' },
  { label: 'Open Cases', value: '1,036', change: '+6.9%', icon: FileText, tone: 'red' },
  { label: 'Approvals', value: '768', change: '+14.2%', icon: CheckCircle2, tone: 'red' },
  { label: 'Revenue', value: '$428,750', change: '+18.4%', icon: Coins, tone: 'red' },
  { label: 'Outstanding Payments', value: '$96,320', change: '+7.1%', icon: AlertTriangle, tone: 'red', down: true },
]

const pipeline = [
  { label: 'Leads', count: '1,248', conversion: '—' },
  { label: 'Qualified', count: '1,086', conversion: '87.0%' },
  { label: 'Case in Progress', count: '1,036', conversion: '95.4%' },
  { label: 'Application Submitted', count: '820', conversion: '79.2%' },
  { label: 'Decision Received', count: '768', conversion: '93.7%' },
]

const countries = [
  { label: 'Canada', percent: '32.2%', count: '(264)', color: '#cf0c18' },
  { label: 'Australia', percent: '20.5%', count: '(168)', color: '#ed7078' },
  { label: 'UK', percent: '14.6%', count: '(120)', color: '#f5adb2' },
  { label: 'USA', percent: '12.2%', count: '(100)', color: '#747982' },
  { label: 'New Zealand', percent: '7.3%', count: '(60)', color: '#9da1a7' },
  { label: 'Others', percent: '13.2%', count: '(108)', color: '#d1d3d6' },
]

function DashboardTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <div className="case-topbar dashboard-topbar">
    <button className="case-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="case-global-search"><Search size={16} /><input placeholder="Search clients, leads, cases, applications, documents..." onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="case-topbar-spacer" />
    <button className="top-select"><Building2 size={16} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="top-select branch-select"><MapPin size={16} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="case-icon-button" aria-label="Notifications"><Bell size={19} /><i>12</i></button>
    <button className="case-icon-button help-button" aria-label="Help"><CircleHelp size={20} /></button>
    <span className="topbar-divider" />
    <button className="case-user-menu"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={14} /></button>
  </div>
}

function DashboardCard({ title, icon: Icon, children, className = '', action }: { title: string; icon: IconType; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return <section className={`dash-card ${className}`}><header className="dash-card__header"><div><Icon size={17} /><h2>{title}</h2></div><span className="dash-card__actions">{action}</span></header>{children}</section>
}

function KpiCard({ label, value, change, icon: Icon, tone, down }: (typeof kpis)[number]) {
  return <article className="dash-kpi"><div className={`dash-kpi__icon ${tone}`}><Icon size={17} /></div><div className="dash-kpi__label">{label}</div><b className="dash-kpi__value">{value}</b><div className="dash-kpi__foot"><span className={down ? 'negative' : ''}>{down ? <ArrowDownRight size={12} /> : <ArrowUpRight size={12} />}{change}</span> vs. previous 30 days</div></article>
}

function FunnelPanel() {
  return <div className="pipeline-wrap"><div className="pipeline-funnel">{pipeline.map((stage, index) => <div className={`funnel-stage funnel-stage-${index + 1}`} key={stage.label}><b>{stage.label}</b><strong>{stage.count}</strong></div>)}</div><table className="pipeline-table"><thead><tr><th>Stage</th><th>Count</th><th>Conv.</th></tr></thead><tbody>{pipeline.map(stage => <tr key={stage.label}><td>{stage.label.replace('Case in Progress', 'Case in Progress')}</td><td>{stage.count}</td><td>{stage.conversion}</td></tr>)}</tbody></table></div>
}

function CountryDonut() {
  return <div className="country-chart"><div className="country-donut"><div><b>820</b><span>Applications</span></div></div><ul>{countries.map(country => <li key={country.label}><i style={{ backgroundColor: country.color }} /><span>{country.label}</span><b>{country.percent} <small>{country.count}</small></b></li>)}</ul></div>
}

function RevenueChart() {
  const points = '0,76 19,62 38,50 57,36 76,25 100,20'
  return <div className="revenue-chart"><div className="revenue-chart__scale"><span>$600K</span><span>$500K</span><span>$400K</span><span>$300K</span><span>$200K</span><span>$100K</span><span>$0</span></div><div className="revenue-chart__plot"><div className="revenue-chart__grid" /><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Revenue trend from July to December"><defs><linearGradient id="revenue-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e51b27" stopOpacity=".25" /><stop offset="1" stopColor="#e51b27" stopOpacity=".02" /></linearGradient></defs><polygon points={`0,100 ${points} 100,100`} fill="url(#revenue-area)" /><polyline points={points} fill="none" stroke="#cf0c18" strokeWidth="2" vectorEffect="non-scaling-stroke" />{points.split(' ').map((point, index) => { const [cx, cy] = point.split(','); return <circle key={index} cx={cx} cy={cy} r="1.45" fill="#fff" stroke="#cf0c18" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /> })}</svg><div className="revenue-chart__months">{['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(month => <span key={month}>{month}</span>)}</div></div></div>
}

function ApprovalDonut() {
  return <div className="approval-chart"><div className="approval-ring"><div><b>90.1%</b><span>Approval<br />Rate</span></div></div><ul><li><i className="approved-dot" />Approved <b>90.1% (768)</b></li><li><i className="refused-dot" />Refused <b>9.9% (84)</b></li></ul></div>
}

function PendingDocuments() {
  return <div className="pending-docs"><FileCheck2 className="pending-docs__icon" size={40} /><b>214</b><span>Needs Attention</span><small><ArrowUpRight size={14} /> +5.9% <i>vs. previous 30 days</i></small></div>
}

function BranchTable() {
  const rows = [['Toronto (HQ)', '412', '381', '92.5%'], ['Vancouver', '238', '212', '89.1%'], ['Surrey', '186', '165', '88.7%'], ['Calgary', '118', '110', '93.2%']]
  return <table className="dash-table"><thead><tr><th>Branch</th><th>Cases</th><th>Approvals</th><th>Approval Rate</th></tr></thead><tbody>{rows.map(row => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td><span className="rate-pill">{row[3]}</span></td></tr>)}</tbody></table>
}

function CounsellorTable() {
  const rows = [['Emily Rogers', '142', '131', '92.3%'], ['Daniel Ahmed', '128', '118', '92.2%'], ['Priya Sharma', '116', '106', '91.4%'], ['Michael Lee', '104', '94', '90.4%'], ['Sarah Collins', '98', '87', '88.8%']]
  return <table className="dash-table counsellor-table"><thead><tr><th>Counsellor</th><th>Cases</th><th>Approvals</th><th>Approval Rate</th></tr></thead><tbody>{rows.map((row, index) => <tr key={row[0]}><td><UserAvatar name={row[0]} size="sm" />{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td><span className="rate-pill">{row[3]}</span><b className={`medal medal-${index + 1}`}>{index < 3 ? '♛' : ''}</b></td></tr>)}</tbody></table>
}

const calendarItems = [
  ['10:00 AM', 'Client Consultation – Express Entry', 'Ravi Mehta · Toronto (HQ)', 'green'],
  ['11:30 AM', 'Document Review – Study Visa', 'Aisha Khan · Online (Zoom)', 'red'],
  ['02:00 PM', 'Visa Interview Prep – Work Visa', 'James Walker · Vancouver', 'green'],
  ['04:00 PM', 'Follow-up – PR Application', 'Neha Patel · Toronto (HQ)', 'green'],
]

const initialTasks = [
  ['Upload missing financial documents – Case #VS-4587', 'Today'],
  ['Submit application – Sharma Family (Study Visa)', 'Today'],
  ['Respond to IRCC additional information request – #VS-4462', 'Tomorrow'],
  ['Collect outstanding payment – $2,400 – Case #VS-4391', 'Tomorrow'],
  ['Schedule medical exam – Lee, H. – Work Visa', 'Dec 19'],
  ['Update client on decision – Case #VS-4410', 'Dec 19'],
]

const milestones = [
  ['Biometrics Appointment – Ahmed, R.', 'Case #VS-4521 · Canada (Work Visa)', 'Dec 19'],
  ['Medical Exam Deadline – Wilson, T.', 'Case #VS-4489 · Australia (Student Visa)', 'Dec 21'],
  ['Application Submission – Chen, L.', 'Case #VS-4552 · UK (Skilled Worker)', 'Dec 23'],
  ['Expected Decision – Patel, N.', 'Case #VS-4407 · Canada (PR)', 'Dec 28'],
]

const recentActivity = [
  ['Approval received', 'Case #VS-4407 (Patel, N.)', '2 min ago', 'success'],
  ['Application submitted', 'Case #VS-4552 (Chen, L.)', '15 min ago', 'file'],
  ['New client added', 'Wilson, T.', '28 min ago', 'client'],
  ['Payment received – $2,400', 'Case #VS-4391', '42 min ago', 'payment'],
  ['Document uploaded', 'Ahmed, R. (Financials)', '1 hr ago', 'file'],
]

function CalendarPanel() {
  const [offset, setOffset] = useState(0)
  const monthDate = new Date(2024, 11 + offset, 1)
  const month = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  return <DashboardCard title="Appointment Calendar" icon={CalendarDays}>
    <div className="mini-calendar"><div className="mini-calendar__header"><span /><b>Today, Dec 17, 2024</b><div><button aria-label="Previous month" onClick={() => setOffset(value => value - 1)}><ChevronLeft size={14} /></button><button aria-label="Next month" onClick={() => setOffset(value => value + 1)}><ChevronRight size={14} /></button></div></div><small className="calendar-month-label">{month}</small>
      <div className="calendar-days">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => <b key={`${day}-${i}`}>{day}</b>)}{Array.from({ length: 35 }, (_, i) => <span key={i} className={i === 16 ? 'is-today' : ''}>{i < 2 ? '' : i - 1}</span>)}</div>
    </div>
    <div className="appointment-list">{calendarItems.map(([time, title, detail, tone]) => <div className="appointment-row" key={time}><time>{time}</time><i className={tone} /><div><b>{title}</b><small>{detail}</small></div></div>)}</div>
  </DashboardCard>
}

function TasksPanel() {
  const [completed, setCompleted] = useState<string[]>([])
  return <DashboardCard title="Urgent Tasks (6)" icon={ClipboardCheck} action={<button className="dash-link">View All <span>→</span></button>}>
    <ul className="urgent-list">{initialTasks.map(([label, due]) => <li key={label} className={completed.includes(label) ? 'is-done' : ''}><label><input type="checkbox" checked={completed.includes(label)} onChange={() => setCompleted(current => current.includes(label) ? current.filter(item => item !== label) : [...current, label])} /><span><CheckCircle2 size={13} /></span></label><b>{label}</b><small className={due === 'Today' ? 'due-today' : ''}>{due}</small></li>)}</ul>
  </DashboardCard>
}

function MilestonesPanel() {
  return <DashboardCard title="Upcoming Visa Milestones" icon={Flag} action={<button className="dash-link">View All <span>→</span></button>}>
    <ul className="milestone-list">{milestones.map(([title, detail, date]) => <li key={title}><i /><div><b>{title}</b><small>{detail}</small></div><time>{date}</time></li>)}</ul>
  </DashboardCard>
}

function ActivityPanel() {
  const icons = [CheckCircle2, FileText, Users, WalletCards, FileText]
  return <DashboardCard title="Recent Activity" icon={Activity} action={<button className="dash-link">View All <span>→</span></button>}>
    <ul className="recent-list">{recentActivity.map(([title, detail, time, tone], index) => { const Icon = icons[index]; return <li key={title}><Icon className={`recent-icon ${tone}`} size={15} /><b>{title} – {detail}</b><time>{time}</time></li> })}</ul>
  </DashboardCard>
}

function DashboardPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [dateRange, setDateRange] = useState('Last 30 Days')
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
  const navigate = (item: string) => {
    if (item === 'Visa Cases') window.location.href = '/visa-cases/new'
    if (item === 'Dashboard') window.location.href = '/'
  }
  return <AppShell sidebar={<WorkspaceSidebar active="Dashboard" open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />} topbar={<DashboardTopbar onMenuClick={() => setMenuOpen(open => !open)} onSearchClick={() => setCommandOpen(true)} />}>
    <div className="dashboard-page workspace-page">
      <div className="dashboard-heading">
        <div>
          <div className="dashboard-breadcrumb"><Home size={13} /><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><b>Executive Dashboard</b></div>
          <div className="dashboard-title"><LayoutDashboard size={25} /><div><h1>Executive Dashboard</h1><p>Business overview, visa operations and performance across all branches.</p></div></div>
        </div>
        <div className="dashboard-filters">
          <label className="dashboard-filter"><CalendarDays size={16} /><span><small>Date Range</small><select value={dateRange} onChange={event => setDateRange(event.target.value)}><option>Last 30 Days</option><option>Last 7 Days</option><option>Last 90 Days</option><option>This Year</option></select></span><ChevronDown size={14} /></label>
          <label className="dashboard-filter"><Globe2 size={16} /><span><small>Country</small><select defaultValue="All Countries"><option>All Countries</option><option>Canada</option><option>Australia</option><option>United Kingdom</option></select></span><ChevronDown size={14} /></label>
          <label className="dashboard-filter"><Layers3 size={16} /><span><small>Visa Type</small><select defaultValue="All Visa Types"><option>All Visa Types</option><option>Study Visa</option><option>Work Permit</option><option>Visitor Visa</option></select></span><ChevronDown size={14} /></label>
          <label className="dashboard-filter"><MapPin size={16} /><span><small>Branch</small><select defaultValue="All Branches"><option>All Branches</option><option>Toronto (HQ)</option><option>Vancouver</option><option>Calgary</option></select></span><ChevronDown size={14} /></label>
        </div>
      </div>

      <div className="dashboard-kpis">{kpis.map(kpi => <KpiCard key={kpi.label} {...kpi} />)}</div>
      <div className="dashboard-grid dashboard-grid--primary">
        <DashboardCard title="Case Pipeline by Stage" icon={Filter} action={<CircleHelp size={13} />}>
          <FunnelPanel />
        </DashboardCard>
        <DashboardCard title="Applications by Country" icon={Globe2} action={<CircleHelp size={13} />}>
          <CountryDonut />
        </DashboardCard>
        <DashboardCard title="Revenue Trend" icon={Activity} action={<span className="trend-pill">▲ +18.4%</span>}>
          <div className="trend-subtitle">vs. previous 30 days</div><RevenueChart />
        </DashboardCard>
      </div>
      <div className="dashboard-grid dashboard-grid--secondary">
        <DashboardCard title="Approval / Refusal Ratio" icon={CheckCircle2} action={<CircleHelp size={13} />}><ApprovalDonut /></DashboardCard>
        <DashboardCard title="Pending Documents" icon={FileText}><PendingDocuments /></DashboardCard>
        <DashboardCard title="Branch Performance" icon={Building2} action={<CircleHelp size={13} />}><BranchTable /></DashboardCard>
        <DashboardCard title="Counsellor Performance (Top 5)" icon={Users} action={<CircleHelp size={13} />}><CounsellorTable /></DashboardCard>
      </div>
      <div className="dashboard-grid dashboard-grid--bottom">
        <CalendarPanel />
        <TasksPanel />
        <MilestonesPanel />
        <ActivityPanel />
      </div>
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => { if (command === 'Create new visa case') window.location.href = '/visa-cases/new' }} />
  </AppShell>
}

export default DashboardPage

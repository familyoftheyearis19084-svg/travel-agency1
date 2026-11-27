import { useState, type ReactNode } from 'react'
import {
  Activity, ArrowDown, ArrowUp, Bell, Building2, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp, CircleX,
  ClipboardList, FileCheck2, Home, Layers3, MapPin, Menu, Search,
  Target, TrendingUp, Users, Hourglass,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './PerformanceReportPage.css'

const staffRows = [
  { name: 'Ayesha Khan', applications: 58, approved: 52, rate: 90 },
  { name: 'Ali Raza', applications: 46, approved: 41, rate: 89 },
  { name: 'Sara Malik', applications: 42, approved: 36, rate: 86 },
  { name: 'Hamza Iqbal', applications: 38, approved: 34, rate: 89 },
  { name: 'Zain Abbas', applications: 32, approved: 28, rate: 88 },
]
const branchRows = [
  { name: 'Sahiwal (PK)', applications: 128, revenue: '1,350,000', growth: '+24%' },
  { name: 'Nicosia (CY)', applications: 72, revenue: '680,000', growth: '+18%' },
  { name: 'Waycross (USA)', applications: 46, revenue: '420,000', growth: '+15%' },
]
const services = [
  { name: 'Visit Visa', score: 92, icon: 'plane' },
  { name: 'Study Visa', score: 85, icon: 'study' },
  { name: 'Work Visa', score: 78, icon: 'work' },
  { name: 'Tourist Visa', score: 81, icon: 'tour' },
  { name: 'Umrah Visa', score: 88, icon: 'umrah' },
]

function PerformanceTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar performance-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search reports, staff, branch, visa type..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function PerformanceCard({ title, icon: Icon, children, className = '', action }: { title: string; icon: LucideIcon; children: ReactNode; className?: string; action?: ReactNode }) {
  return <section className={`performance-card ${className}`}><header><div><Icon size={16} /><h2>{title}</h2></div>{action}</header>{children}</section>
}

function RevenuePerformance() {
  const revenue = [520, 680, 820, 980, 1150, 1320]
  const target = [570, 700, 840, 990, 1110, 1260]
  const linePoints = target.map((value, index) => `${10 + index * 56},${100 - value / 14}`).join(' ')
  return <div className="performance-revenue-chart">
    <div className="performance-chart-legend"><span><i className="revenue-legend" />Revenue (PKR)</span><span><i className="target-legend" />Target (PKR)</span></div>
    <div className="performance-revenue-body"><div className="performance-revenue-y">{['2.0M', '1.6M', '1.2M', '800K', '400K', '0'].map(label => <span key={label}>{label}</span>)}</div><div className="performance-revenue-plot">
      <div className="performance-revenue-grid" />
      <div className="performance-revenue-bars">{revenue.map((value, index) => <div key={index}><i style={{ height: `${value / 14}%` }} /><span>{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][index]}</span></div>)}</div>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Monthly revenue and target comparison"><polyline points={linePoints} fill="none" stroke="#262a31" strokeWidth="2" vectorEffect="non-scaling-stroke" />{target.map((value, index) => <circle key={index} cx={10 + index * 56} cy={100 - value / 14} r="2.1" fill="#fff" stroke="#262a31" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}</svg></div></div>
  </div>
}

function ApplicationPerformance() {
  return <div className="performance-app-chart"><div className="performance-donut"><div><b>246</b><span>Total</span></div></div><ul><li><i className="app-approved" /><span>Approved</span><b>187 (76%)</b></li><li><i className="app-rejected" /><span>Rejected</span><b>14 (6%)</b></li><li><i className="app-review" /><span>Under Review</span><b>38 (15%)</b></li><li><i className="app-pending" /><span>Pending Docs</span><b>7 (3%)</b></li></ul></div>
}

function ServicePerformance() {
  return <div className="performance-services">{services.map(service => <div key={service.name}><span className={`performance-service-icon ${service.icon}`}><CheckCircle2 size={13} /></span><b>{service.name}</b><span className="performance-service-track"><i style={{ width: `${service.score}%` }} /></span><strong>{service.score}%</strong></div>)}</div>
}

function StaffPerformanceTable() {
  return <div className="performance-table-scroll"><table className="performance-table staff-performance-table"><thead><tr><th>#</th><th>Staff Member</th><th>Applications</th><th>Approved</th><th>Approval Rate</th></tr></thead><tbody>{staffRows.map((staff, index) => <tr key={staff.name}><td>{index + 1}</td><td><UserAvatar name={staff.name} size="sm" />{staff.name}</td><td>{staff.applications}</td><td>{staff.approved}</td><td><span className="performance-rate">{staff.rate}%</span></td></tr>)}</tbody></table></div>
}

function BranchPerformanceTable() {
  return <div className="performance-table-scroll"><table className="performance-table branch-performance-table"><thead><tr><th>Branch</th><th>Applications</th><th>Revenue (PKR)</th><th>Growth</th></tr></thead><tbody>{branchRows.map(branch => <tr key={branch.name}><td><MapPin size={12} />{branch.name}</td><td>{branch.applications}</td><td>{branch.revenue}</td><td><span className="performance-growth"><ArrowUp size={12} />{branch.growth}</span></td></tr>)}</tbody></table></div>
}

function TargetAchievement() {
  const targets = [
    { name: 'Applications', target: 220, achieved: 246 },
    { name: 'Approvals', target: 160, achieved: 187 },
    { name: 'Revenue (×10K)', target: 200, achieved: 245 },
  ]
  return <div className="performance-target-chart"><div className="performance-target-legend"><span><i />Target</span><span><i />Achieved</span></div><div className="target-chart-grid">{[250, 200, 150, 100, 50, 0].map(value => <span key={value}>{value}</span>)}</div><div className="target-chart-groups">{targets.map(item => <div key={item.name}><div className="target-bars"><span className="target-bar" style={{ height: `${item.target / 2.5}%` }}><b>{item.target}</b></span><span className="achieved-bar" style={{ height: `${item.achieved / 2.5}%` }}><b>{item.achieved}</b></span></div><small>{item.name}</small></div>)}</div></div>
}

function PerformanceReportPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Overall Performance')
  const [dateRange, setDateRange] = useState('Nov 01, 2026 – Nov 30, 2026')
  const tabs = ['Overall Performance', 'Staff Performance', 'Branch Performance', 'Service Performance', 'Target vs Achievement']

  return <AppShell
    sidebar={<WorkspaceSidebar active="Reports" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<PerformanceTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="performance-report-page workspace-page">
      <div className="performance-heading">
        <div><nav className="performance-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Reports</span><ChevronRight size={12} /><b>Performance Report</b></nav><div className="performance-title"><TrendingUp size={32} /><div><h1>Performance Report</h1><p>Track team, branch, and service performance with detailed analytics and KPIs.</p></div></div></div>
      </div>

      <div className="performance-tabs-row"><div className="performance-tabs" role="tablist" aria-label="Performance views">{tabs.map((tab, index) => {
        const Icon = [Activity, Users, Building2, Layers3, Target][index]
        return <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'is-active' : ''} onClick={() => setActiveTab(tab)}><Icon size={15} />{tab}</button>
      })}</div><label className="performance-date-filter"><CalendarDays size={14} /><select aria-label="Performance date range" value={dateRange} onChange={event => setDateRange(event.target.value)}><option>Nov 01, 2026 – Nov 30, 2026</option><option>Last 30 Days</option><option>Last 90 Days</option><option>This Year</option></select><ChevronDown size={13} /></label></div>

      <section className="performance-kpis" aria-label="Performance metrics">
        <article><span className="perf-kpi-icon revenue"><Layers3 size={21} /></span><div><b>PKR 2,450,000</b><small>Total Revenue</small></div><em className="up"><ArrowUp size={12} />+22%</em></article>
        <article><span className="perf-kpi-icon approved"><CheckCircle2 size={21} /></span><div><b>187</b><small>Approved Applications</small></div><em className="up"><ArrowUp size={12} />+18%</em></article>
        <article><span className="perf-kpi-icon rejected"><CircleX size={21} /></span><div><b>14</b><small>Rejected Applications</small></div><em className="down"><ArrowDown size={12} />−6%</em></article>
        <article><span className="perf-kpi-icon processing"><Hourglass size={21} /></span><div><b>15 Days</b><small>Avg. Processing Time</small></div><em className="up"><ArrowDown size={12} />−2 Days</em></article>
        <article><span className="perf-kpi-icon target"><Target size={21} /></span><div><b>112%</b><small>Target Achievement</small></div><em className="up"><ArrowUp size={12} />+12%</em></article>
      </section>

      {activeTab === 'Overall Performance' ? <>
        <div className="performance-grid performance-grid-primary">
          <PerformanceCard title="Revenue Performance" icon={TrendingUp}><RevenuePerformance /></PerformanceCard>
          <PerformanceCard title="Application Performance" icon={ClipboardList}><ApplicationPerformance /></PerformanceCard>
          <PerformanceCard title="Service Performance" icon={Target}><ServicePerformance /></PerformanceCard>
        </div>
        <div className="performance-grid performance-grid-secondary">
          <PerformanceCard title="Top Performing Staff" icon={Users} action={<button onClick={() => setActiveTab('Staff Performance')}>View All</button>}><StaffPerformanceTable /></PerformanceCard>
          <PerformanceCard title="Branch Performance" icon={MapPin} action={<button onClick={() => setActiveTab('Branch Performance')}>View All</button>}><BranchPerformanceTable /></PerformanceCard>
          <PerformanceCard title="Target vs Achievement" icon={TrendingUp}><TargetAchievement /></PerformanceCard>
        </div>
      </> : activeTab === 'Staff Performance' ? <div className="performance-detail-grid">
        <PerformanceCard title="Staff Performance" icon={Users}><StaffPerformanceTable /></PerformanceCard>
        <PerformanceCard title="Team Overview" icon={Activity}><div className="performance-overview-metrics"><article><b>216</b><span>Applications Handled</span></article><article><b>191</b><span>Applications Approved</span></article><article><b>88.4%</b><span>Team Approval Rate</span></article><article><b>5</b><span>Active Team Members</span></article></div></PerformanceCard>
      </div> : activeTab === 'Branch Performance' ? <div className="performance-detail-grid">
        <PerformanceCard title="Branch Performance" icon={Building2}><BranchPerformanceTable /></PerformanceCard>
        <PerformanceCard title="Branch Highlights" icon={MapPin}><div className="performance-overview-metrics"><article><b>3</b><span>Active Branches</span></article><article><b>246</b><span>Total Applications</span></article><article><b>PKR 2.45M</b><span>Combined Revenue</span></article><article><b>+19%</b><span>Average Growth</span></article></div></PerformanceCard>
      </div> : activeTab === 'Service Performance' ? <div className="performance-detail-grid">
        <PerformanceCard title="Service Performance" icon={Layers3}><ServicePerformance /></PerformanceCard>
        <PerformanceCard title="Service Mix" icon={FileCheck2}><div className="performance-overview-metrics"><article><b>92%</b><span>Visit Visa Score</span></article><article><b>85%</b><span>Study Visa Score</span></article><article><b>81%</b><span>Tourist Visa Score</span></article><article><b>88%</b><span>Umrah Visa Score</span></article></div></PerformanceCard>
      </div> : <div className="performance-detail-grid">
        <PerformanceCard title="Target vs Achievement" icon={Target}><TargetAchievement /></PerformanceCard>
        <PerformanceCard title="Target Summary" icon={Check}><div className="performance-overview-metrics"><article><b>112%</b><span>Overall Achievement</span></article><article><b>246 / 220</b><span>Applications Target</span></article><article><b>187 / 160</b><span>Approvals Target</span></article><article><b>PKR 2.45M</b><span>Revenue Achieved</span></article></div></PerformanceCard>
      </div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default PerformanceReportPage

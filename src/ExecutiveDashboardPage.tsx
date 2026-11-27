import { useState } from 'react'
import {
  Activity, ArrowDown, ArrowUp, Bell, Building2, CalendarDays,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, CircleX,
  FileCheck2, FileText, Globe2, Home, LayoutDashboard, Layers3, MapPin,
  Menu, Search, Users, Hourglass,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ExecutiveDashboardPage.css'

const applicationTrend = [24, 42, 37, 54, 41, 62, 60, 80]
const approvalTrend = [11, 18, 15, 27, 17, 30, 24, 39]
const trendX = (index: number) => 12 + index * 47
const trendY = (value: number) => 112 - value * 1.02
const trendLine = (values: number[]) => values.map((value, index) => `${trendX(index)},${trendY(value)}`).join(' ')

function ExecutiveTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar executive-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, applications, invoices, reports..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ExecutiveCard({ title, icon: Icon, children, className = '', action }: { title: string; icon: typeof Activity; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return <section className={`executive-card ${className}`}><header><div><Icon size={16} /><h2>{title}</h2></div>{action}</header>{children}</section>
}

function TrendChart() {
  return <div className="executive-trend-chart">
    <div className="executive-chart-legend"><span><i className="legend-applications" />Applications</span><span><i className="legend-approvals" />Approvals</span></div>
    <div className="executive-trend-plot">
      <div className="executive-trend-y-axis">{[100, 80, 60, 40, 20, 0].map(value => <span key={value}>{value}</span>)}</div>
      <svg viewBox="0 0 350 120" preserveAspectRatio="none" role="img" aria-label="Applications and approvals trend through November">
        <defs><linearGradient id="exec-trend-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e51b27" stopOpacity=".22" /><stop offset="1" stopColor="#e51b27" stopOpacity=".02" /></linearGradient></defs>
        {[10, 30, 50, 70, 90, 110].map(y => <line key={y} x1="0" x2="350" y1={y} y2={y} stroke="#eceef1" strokeWidth="1" />)}
        <polygon points={`0,112 ${trendLine(applicationTrend)} 350,112`} fill="url(#exec-trend-fill)" />
        <polyline points={trendLine(applicationTrend)} fill="none" stroke="#dc1723" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        <polyline points={trendLine(approvalTrend)} fill="none" stroke="#282c32" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {applicationTrend.map((value, index) => <circle key={`a-${index}`} cx={trendX(index)} cy={trendY(value)} r="2.2" fill="#fff" stroke="#dc1723" strokeWidth="1.7" vectorEffect="non-scaling-stroke" />)}
        {approvalTrend.map((value, index) => <circle key={`b-${index}`} cx={trendX(index)} cy={trendY(value)} r="2" fill="#282c32" />)}
      </svg>
    </div>
    <div className="executive-trend-dates">{['Nov 01', 'Nov 05', 'Nov 09', 'Nov 13', 'Nov 17', 'Nov 21', 'Nov 25', 'Nov 30'].map(day => <span key={day}>{day}</span>)}</div>
  </div>
}

function VisaTypeChart() {
  const types = [
    { label: 'Visit Visa', percent: '42%', color: '#df101d' },
    { label: 'Study Visa', percent: '18%', color: '#252a31' },
    { label: 'Work Visa', percent: '12%', color: '#f2a4aa' },
    { label: 'Tourist Visa', percent: '10%', color: '#92979e' },
    { label: 'Other', percent: '18%', color: '#cdd0d5' },
  ]
  return <div className="executive-visa-chart"><div className="executive-donut visa-donut"><div><b>246</b><span>Total</span></div></div><ul>{types.map(type => <li key={type.label}><i style={{ backgroundColor: type.color }} /><span>{type.label}</span><b>{type.percent}</b></li>)}</ul></div>
}

function DestinationPanel() {
  const destinations = [
    { name: 'USA', pct: 28, flag: '🇺🇸' },
    { name: 'UK', pct: 18, flag: '🇬🇧' },
    { name: 'Canada', pct: 13, flag: '🇨🇦' },
    { name: 'Australia', pct: 10, flag: '🇦🇺' },
    { name: 'UAE', pct: 8, flag: '🇦🇪' },
  ]
  return <div className="executive-destinations">{destinations.map(destination => <div key={destination.name}><span className="destination-flag" aria-hidden="true">{destination.flag}</span><b>{destination.name}</b><span className="destination-track"><i style={{ width: `${destination.pct * 2.9}%` }} /></span><strong>{destination.pct}%</strong></div>)}</div>
}

function RevenueBars() {
  const values = [260, 360, 445, 520, 610, 780]
  return <div className="executive-revenue-content"><div><b>PKR 2,450,000</b><span><ArrowUp size={13} />+22% vs last month</span></div><div className="executive-revenue-chart"><div className="revenue-y-labels"><span>800K</span><span>600K</span><span>400K</span><span>200K</span><span>0</span></div><div className="revenue-bars">{values.map((value, index) => <div key={index}><i style={{ height: `${value / 8}%` }} /><span>{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][index]}</span></div>)}</div></div></div>
}

function StatusChart() {
  return <div className="executive-status-content"><div className="executive-donut status-donut"><div><b>246</b><span>Applications</span></div></div><ul><li><i className="status-green" /><span>Approved</span><b>187 (76%)</b></li><li><i className="status-red" /><span>Rejected</span><b>14 (6%)</b></li><li><i className="status-yellow" /><span>Under Review</span><b>38 (15%)</b></li><li><i className="status-gray" /><span>Pending Docs</span><b>7 (3%)</b></li></ul></div>
}

const recentApplications = [
  { case: 'VC-1045', client: 'Ali Raza', type: 'Visit Visa – USA', date: 'Nov 12, 2026', status: 'Under Review', tone: 'review' },
  { case: 'UM-2093', client: 'Sara Khan', type: 'Umrah Visa', date: 'Nov 10, 2026', status: 'Approved', tone: 'approved' },
  { case: 'DR-3321', client: 'Hamza Ali', type: 'Study Visa – UK', date: 'Nov 08, 2026', status: 'Pending Docs', tone: 'pending' },
]

function ExecutiveDashboardPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [dateRange, setDateRange] = useState('Nov 01, 2026 – Nov 30, 2026')

  return <AppShell
    sidebar={<WorkspaceSidebar active="Reports" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ExecutiveTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="executive-dashboard-page workspace-page">
      <div className="executive-page-heading">
        <div>
          <nav className="executive-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Reports</span><ChevronRight size={12} /><b>Executive Dashboard</b></nav>
          <div className="executive-title"><LayoutDashboard size={31} /><div><h1>Executive Dashboard</h1><p>Overall performance and key insights of your travel business.</p></div></div>
        </div>
        <label className="executive-date-filter"><CalendarDays size={15} /><select aria-label="Report date range" value={dateRange} onChange={event => setDateRange(event.target.value)}><option>Nov 01, 2026 – Nov 30, 2026</option><option>Last 30 Days</option><option>Last 90 Days</option><option>This Year</option></select><ChevronDown size={13} /></label>
      </div>

      <section className="executive-kpis" aria-label="Executive metrics">
        <article className="exec-kpi"><span className="exec-kpi-icon red"><FileText size={20} /></span><b>246</b><span>Total Applications</span><small className="positive"><ArrowUp size={12} />+12%</small></article>
        <article className="exec-kpi"><span className="exec-kpi-icon green"><CheckCircle2 size={21} /></span><b>187</b><span>Approved</span><small className="positive"><ArrowUp size={12} />+18%</small></article>
        <article className="exec-kpi"><span className="exec-kpi-icon rose"><CircleX size={21} /></span><b>14</b><span>Rejected</span><small className="negative"><ArrowDown size={12} />−6%</small></article>
        <article className="exec-kpi"><span className="exec-kpi-icon amber"><Hourglass size={21} /></span><b>38</b><span>Under Review</span><small className="positive"><ArrowUp size={12} />+9%</small></article>
        <article className="exec-kpi"><span className="exec-kpi-icon blue"><Users size={21} /></span><b>152</b><span>Total Clients</span><small className="positive"><ArrowUp size={12} />+22%</small></article>
        <article className="exec-kpi exec-revenue-kpi"><span className="exec-kpi-icon red"><Layers3 size={21} /></span><b>PKR 2,450,000</b><span>Total Revenue</span></article>
      </section>

      <div className="executive-grid executive-grid-primary">
        <ExecutiveCard title="Application Trend" icon={Activity}><TrendChart /></ExecutiveCard>
        <ExecutiveCard title="Applications by Visa Type" icon={Globe2}><VisaTypeChart /></ExecutiveCard>
        <ExecutiveCard title="Top Destinations" icon={MapPin}><DestinationPanel /></ExecutiveCard>
      </div>
      <div className="executive-grid executive-grid-secondary">
        <ExecutiveCard title="Revenue Overview" icon={Building2}><RevenueBars /></ExecutiveCard>
        <ExecutiveCard title="Application Status" icon={Layers3}><StatusChart /></ExecutiveCard>
        <ExecutiveCard title="Branch Performance" icon={Users}>
          <table className="executive-table"><thead><tr><th>Branch</th><th>Applications</th><th>Approvals</th><th>Revenue</th></tr></thead><tbody><tr><td><MapPin size={12} />Sahiwal (PK)</td><td>128</td><td>98</td><td>PKR 1,350,000</td></tr><tr><td><MapPin size={12} />Nicosia (CY)</td><td>72</td><td>53</td><td>PKR 680,000</td></tr><tr><td><MapPin size={12} />Waycross (USA)</td><td>46</td><td>36</td><td>PKR 420,000</td></tr></tbody></table>
        </ExecutiveCard>
      </div>
      <div className="executive-grid executive-grid-bottom">
        <ExecutiveCard title="Recent Applications" icon={FileCheck2} action={<a href="/applications">View All</a>}>
          <table className="executive-table recent-app-table"><thead><tr><th>#</th><th>Case No.</th><th>Client Name</th><th>Visa Type</th><th>Submitted On</th><th>Status</th></tr></thead><tbody>{recentApplications.map((application, index) => <tr key={application.case}><td>{index + 1}</td><td>{application.case}</td><td>{application.client}</td><td>{application.type}</td><td>{application.date}</td><td><span className={`exec-status ${application.tone}`}>{application.status}</span></td></tr>)}</tbody></table>
        </ExecutiveCard>
        <ExecutiveCard title="Key Insights" icon={Activity}>
          <div className="executive-insights"><article><ArrowUp size={17} /><b>+22%</b><span>Revenue Growth</span><small>vs. previous month</small></article><article><Users size={17} /><b>+14%</b><span>New Clients</span><small>vs. previous month</small></article><article><CheckCircle2 size={17} /><b>76%</b><span>Approval Rate</span><small>(187 of 246)</small></article><article><Hourglass size={17} /><b>15 Days</b><span>Avg. Processing Time</span><small className="positive">↓ 2 Days</small></article></div>
        </ExecutiveCard>
      </div>
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default ExecutiveDashboardPage

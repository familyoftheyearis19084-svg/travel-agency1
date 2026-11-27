import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownToLine, Bell, Building2, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, FileText, Filter, Home, Mail, MapPin, Menu,
  MoreHorizontal, Phone, Plus, Search, SlidersHorizontal, UserRound, Users,
  UsersRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'

type Client = {
  id: string
  name: string
  type: 'Individual' | 'Corporate'
  phone: string
  email: string
  nationality: string
  status: 'Active' | 'Inactive'
  visaCase: string
  group?: string
}

const initialClients: Client[] = [
  { id: 'CL-2839', name: 'Emily Rogers', type: 'Individual', phone: '+44 7712 345678', email: 'emily@rogersedu.co.uk', nationality: 'United Kingdom', status: 'Active', visaCase: 'Study Visa', group: 'Rogers Family' },
  { id: 'CL-2837', name: 'Daniel Ahmed', type: 'Individual', phone: '+1 647 890 2211', email: 'daniel@techsolutions.com', nationality: 'Canada', status: 'Active', visaCase: 'Work Permit' },
  { id: 'CL-2836', name: 'Priya Sharma', type: 'Individual', phone: '+91 98123 45678', email: 'priya@brightfuture.in', nationality: 'India', status: 'Active', visaCase: 'Visitor Visa', group: 'Sharma Family' },
  { id: 'CL-2835', name: 'Michael Lee', type: 'Corporate', phone: '+1 416 555 0198', email: 'michael@leefamily.ca', nationality: 'Canada', status: 'Active', visaCase: 'Permanent Residence' },
  { id: 'CL-2834', name: 'Noah Bennett', type: 'Individual', phone: '+61 412 345 678', email: 'noah@bennettholdings.com', nationality: 'Australia', status: 'Active', visaCase: 'Work Permit' },
  { id: 'CL-2833', name: 'Sarah Collins', type: 'Individual', phone: '+44 7911 223344', email: 'sarah@collinsedu.co.uk', nationality: 'United Kingdom', status: 'Active', visaCase: 'Study Visa' },
  { id: 'CL-2832', name: 'Olivia Brown', type: 'Individual', phone: '+1 604 778 9012', email: 'olivia@brownfamily.ca', nationality: 'Canada', status: 'Active', visaCase: 'Family Sponsorship', group: 'Brown Family' },
  { id: 'CL-2831', name: 'Kevin Martin', type: 'Individual', phone: '+1 202 555 0177', email: 'kevin@martingroup.com', nationality: 'United States', status: 'Inactive', visaCase: 'Visitor Visa' },
  { id: 'CL-2830', name: 'William Scott', type: 'Corporate', phone: '+44 7700 900123', email: 'william@scottindustries.co.uk', nationality: 'United Kingdom', status: 'Active', visaCase: 'Corporate Relocation' },
  { id: 'CL-2829', name: 'Ava Mitchell', type: 'Individual', phone: '+61 489 123 456', email: 'ava@edunext.com.au', nationality: 'Australia', status: 'Active', visaCase: 'Study Visa' },
]

const tabs = ['All Clients', 'Individuals', 'Corporate', 'Active', 'Inactive', 'Groups']

function ClientTopbar({ onMenuClick, value, onChange }: { onMenuClick: () => void; value: string; onChange: (value: string) => void }) {
  return <header className="client-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search contacts, name, email, phone, company..." aria-label="Global client search" value={value} onChange={event => onChange(event.target.value)} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ClientPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('All Clients')
  const [clientType, setClientType] = useState('')
  const [status, setStatus] = useState('')
  const [nationality, setNationality] = useState('')
  const [visaCase, setVisaCase] = useState('')
  const rows = initialClients
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [message, setMessage] = useState('')
  const importRef = useRef<HTMLInputElement>(null)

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

  const filteredRows = useMemo(() => rows.filter(client => {
    const text = `${client.id} ${client.name} ${client.phone} ${client.email}`.toLowerCase()
    return text.includes(query.toLowerCase())
      && (!clientType || client.type === clientType)
      && (!status || client.status === status)
      && (!nationality || client.nationality === nationality)
      && (!visaCase || client.visaCase === visaCase)
      && (activeTab === 'All Clients'
        || activeTab === 'Groups' ? activeTab === 'All Clients' || Boolean(client.group)
        : activeTab === 'Individuals' ? client.type === 'Individual'
          : activeTab === 'Corporate' ? client.type === 'Corporate'
            : activeTab === 'Active' ? client.status === 'Active'
              : client.status === 'Inactive')
  }), [rows, query, clientType, status, nationality, visaCase, activeTab])
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize)

  const clearFilters = () => {
    setQuery('')
    setClientType('')
    setStatus('')
    setNationality('')
    setVisaCase('')
    setActiveTab('All Clients')
    setPage(1)
  }

  const exportClients = () => {
    const csvRows = [
      ['Client ID', 'Client Name', 'Client Type', 'Phone', 'Email', 'Nationality', 'Status', 'Visa Case'],
      ...filteredRows.map(client => [client.id, client.name, client.type, client.phone, client.email, client.nationality, client.status, client.visaCase]),
    ]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-clients.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Client list exported.')
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) setMessage(`${file.name} selected for import.`)
  }

  const clearMessage = () => setMessage('')
  const openProfile = (clientId: string) => {
    window.location.href = `/clients/profile?clientId=${encodeURIComponent(clientId)}`
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Clients" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ClientTopbar onMenuClick={() => setMenuOpen(open => !open)} value={query} onChange={setQuery} />}
  >
    <div className="client-page workspace-page">
      <div className="client-breadcrumb"><Home size={13} /><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Clients</span><ChevronRight size={12} /><b>All Clients</b></div>
      <header className="client-heading">
        <div className="client-heading-title"><UsersRound size={28} /><div><h1>Clients</h1><p>Manage your client profiles, visa cases, documents, and interactions.</p></div></div>
        <div className="client-heading-actions">
          <button className="client-primary-button" onClick={() => { window.location.href = '/clients/add' }}><Plus size={15} />Add Client</button>
          <button className="client-secondary-button" onClick={() => importRef.current?.click()}><ArrowDownToLine size={15} />Import</button>
          <details className="client-more-menu"><summary>More Actions <ChevronDown size={14} /></summary><div><button onClick={exportClients}><ArrowDownToLine size={14} /> Export clients</button><button onClick={() => window.print()}><FileText size={14} /> Print list</button><button onClick={clearFilters}><Filter size={14} /> Clear filters</button></div></details>
          <input ref={importRef} className="client-hidden-input" type="file" accept=".csv,.xlsx" onChange={handleImport} />
        </div>
      </header>

      <nav className="client-tabs" aria-label="Client categories">{tabs.map(tab => <button key={tab} className={activeTab === tab ? 'is-active' : ''} aria-current={activeTab === tab ? 'page' : undefined} onClick={() => { setActiveTab(tab); setPage(1) }}>{tab}</button>)}</nav>

      <section className="client-kpis" aria-label="Client metrics">
        <article className="client-kpi"><span className="client-kpi-icon"><UsersRound size={25} /></span><div><span>Total Clients</span><b>2,840</b></div><strong>↑ +11.6%</strong></article>
        <article className="client-kpi"><span className="client-kpi-icon"><UserRound size={25} /></span><div><span>Active Clients</span><b>2,632</b></div><strong>↑ +11.8%</strong></article>
        <article className="client-kpi"><span className="client-kpi-icon"><Building2 size={25} /></span><div><span>New This Month</span><b>136</b></div><strong>↑ +12.4%</strong></article>
        <article className="client-kpi"><span className="client-kpi-icon"><Users size={25} /></span><div><span>Corporate Clients</span><b>428</b></div><strong>↑ +10.6%</strong></article>
      </section>

      <section className="client-list-panel">
        <div className="client-filters">
          <label className="client-filter-search"><Search size={16} /><input aria-label="Search clients" placeholder="Search by client ID, name, phone or email..." value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} /></label>
          <label><span className="sr-only">Client Type</span><select aria-label="Client Type" value={clientType} onChange={event => { setClientType(event.target.value); setPage(1) }}><option value="">Client Type: All Types</option><option>Individual</option><option>Corporate</option></select><ChevronDown size={14} /></label>
          <label><span className="sr-only">Status</span><select aria-label="Status" value={status} onChange={event => { setStatus(event.target.value); setPage(1) }}><option value="">Status: All Statuses</option><option>Active</option><option>Inactive</option></select><ChevronDown size={14} /></label>
          <label><span className="sr-only">Nationality</span><select aria-label="Nationality" value={nationality} onChange={event => { setNationality(event.target.value); setPage(1) }}><option value="">Nationality: All</option>{Array.from(new Set(rows.map(client => client.nationality))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={14} /></label>
          <label><span className="sr-only">Visa Case</span><select aria-label="Visa Case" value={visaCase} onChange={event => { setVisaCase(event.target.value); setPage(1) }}><option value="">Visa Case: All</option>{Array.from(new Set(rows.map(client => client.visaCase))).map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={14} /></label>
          <button className="client-filter-button" aria-label="Advanced filters" onClick={() => setMessage('Use the dropdown filters to narrow the client list.')}><SlidersHorizontal size={16} /></button>
          <button className="client-reset-button" onClick={clearFilters}>Reset</button>
        </div>
        <div className="client-table-scroll"><table className="client-table">
          <thead><tr>
            <th><input type="checkbox" aria-label="Select all clients" checked={visibleRows.length > 0 && visibleRows.every(client => selectedIds.includes(client.id))} onChange={event => setSelectedIds(event.target.checked ? visibleRows.map(client => client.id) : [])} /></th>
            <th>Client ID <span>↕</span></th><th>Client Name</th><th>Client Type</th><th>Phone</th><th>Email</th><th>Nationality <span>↕</span></th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>{visibleRows.map(client => <tr key={client.id}>
            <td><input type="checkbox" aria-label={`Select ${client.name}`} checked={selectedIds.includes(client.id)} onChange={event => setSelectedIds(current => event.target.checked ? [...current, client.id] : current.filter(id => id !== client.id))} /></td>
            <td className="client-id">{client.id}</td>
            <td><button type="button" className="client-name client-name-button" onClick={() => openProfile(client.id)}>{client.name}</button></td>
            <td>{client.type === 'Corporate' ? <span className="client-type corporate">Corporate</span> : <span className="client-type">Individual</span>}</td>
            <td><span className="client-contact"><Phone size={14} />{client.phone}</span></td>
            <td><span className="client-contact"><Mail size={15} />{client.email}</span></td>
            <td>{client.nationality}</td>
            <td><span className={`client-status ${client.status.toLowerCase()}`}><i />{client.status}</span></td>
            <td><details className="client-row-menu"><summary aria-label={`Actions for ${client.name}`}><MoreHorizontal size={18} /></summary><div><button onClick={() => openProfile(client.id)}>View profile</button><button onClick={() => setMessage(`Edit ${client.name} from the client profile.`)}>Edit client</button><button onClick={() => setMessage(`New visa case started for ${client.name}.`)}>Create visa case</button></div></details></td>
          </tr>)}
          {!visibleRows.length && <tr><td className="client-empty" colSpan={9}>{filteredRows.length ? 'No clients on this page.' : 'No clients match these filters.'}</td></tr>}
          </tbody>
        </table></div>
        <footer className="client-pagination">
          <span>Showing <b>{visibleRows.length ? (page - 1) * pageSize + 1 : 0} to {(page - 1) * pageSize + visibleRows.length}</b> of <b>{query || clientType || status || nationality || visaCase || activeTab !== 'All Clients' ? filteredRows.length : '2,840'}</b> clients</span>
          <div className="client-page-controls">
            <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /><ChevronLeft size={14} /></button>
            {[1, 2, 3, 4, 5].map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}
            <span>…</span><button onClick={() => setPage(284)}>284</button>
            <button aria-label="Next page" onClick={() => setPage(current => Math.min(284, current + 1))}><ChevronRight size={14} /><ChevronRight size={14} /></button>
          </div>
          <label className="client-rows-per-page">Rows per page: <select value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select><ChevronDown size={13} /></label>
        </footer>
      </section>
      {message && <div className="client-feedback" role="status"><Check size={14} />{message}<button aria-label="Dismiss message" onClick={clearMessage}><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => { if (command === 'Search clients') document.querySelector<HTMLInputElement>('.client-filter-search input')?.focus() }} />
    </div>
  </AppShell>
}

export default ClientPage

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowDownToLine, BarChart3, Bell, BriefcaseBusiness, Building2, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, FileText, Filter, Handshake,
  GraduationCap, HeartHandshake, Home, Mail, Menu, MoreHorizontal, Plane, Plus, Search,
  Users, UsersRound, X, Zap, type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ClientGroupsPage.css'

type ClientGroup = {
  id: string
  name: string
  description: string
  clients: number
  status: 'Active' | 'Inactive'
  created: string
  icon: LucideIcon
}

const initialGroups: ClientGroup[] = [
  { id: 'GR-01', name: 'Student Visa', description: 'Clients applying for study visas', clients: 842, status: 'Active', created: 'Jan 10, 2026', icon: GraduationCap },
  { id: 'GR-02', name: 'Work Visa', description: 'Employment and work permit clients', clients: 428, status: 'Active', created: 'Jan 12, 2026', icon: BriefcaseBusiness },
  { id: 'GR-03', name: 'Business Visa', description: 'Business travel and investment visas', clients: 316, status: 'Active', created: 'Jan 14, 2026', icon: Handshake },
  { id: 'GR-04', name: 'Family Visa', description: 'Family sponsorship and dependent visas', clients: 287, status: 'Active', created: 'Jan 15, 2026', icon: UsersRound },
  { id: 'GR-05', name: 'Canada Immigration', description: 'All Canada-based immigration cases', clients: 192, status: 'Active', created: 'Jan 18, 2026', icon: Plane },
  { id: 'GR-06', name: 'UK Immigration', description: 'All UK-based immigration cases', clients: 176, status: 'Active', created: 'Jan 21, 2026', icon: Plane },
  { id: 'GR-07', name: 'Visitor Visa', description: 'Tourist and visiting visa applications', clients: 254, status: 'Active', created: 'Jan 22, 2026', icon: Plane },
  { id: 'GR-08', name: 'Investor Visa', description: 'Investment and business setup visas', clients: 98, status: 'Active', created: 'Jan 25, 2026', icon: HeartHandshake },
  { id: 'GR-09', name: 'PR Applicants', description: 'Permanent residency applicants', clients: 134, status: 'Active', created: 'Jan 28, 2026', icon: FileText },
  { id: 'GR-10', name: 'Corporate Clients', description: 'B2B and organizational clients', clients: 79, status: 'Active', created: 'Feb 01, 2026', icon: Building2 },
  { id: 'GR-11', name: 'High Priority', description: 'Priority and fast-track clients', clients: 26, status: 'Inactive', created: 'Feb 03, 2026', icon: Zap },
  { id: 'GR-12', name: 'Archived Clients', description: 'Closed or archived client records', clients: 14, status: 'Inactive', created: 'Feb 05, 2026', icon: BriefcaseBusiness },
]

const groupTabs = [
  { label: 'All Groups', filter: 'All' },
  { label: 'Active', filter: 'Active' },
  { label: 'Inactive', filter: 'Inactive' },
]

function GroupsTopbar({ onMenuClick, query, onQueryChange }: { onMenuClick: () => void; query: string; onQueryChange: (value: string) => void }) {
  return <header className="client-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search contacts, name, email, phone, company..." aria-label="Global search" value={query} onChange={event => onQueryChange(event.target.value)} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><span className="groups-pin">●</span><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ClientGroupsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [groups, setGroups] = useState(initialGroups)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [formName, setFormName] = useState('')
  const [formDescription, setFormDescription] = useState('')
  const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Active')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const groupNameRef = useRef<HTMLInputElement>(null)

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

  const filteredGroups = useMemo(() => groups.filter(group => {
    const matchesText = `${group.name} ${group.description}`.toLowerCase().includes(query.toLowerCase())
    const selectedStatus = statusFilter || activeTab
    return matchesText && (selectedStatus === 'All' || group.status === selectedStatus)
  }), [groups, query, statusFilter, activeTab])
  const totalPages = Math.max(1, Math.ceil(filteredGroups.length / pageSize))
  const visibleGroups = filteredGroups.slice((page - 1) * pageSize, page * pageSize)

  const resetForm = () => {
    setFormName('')
    setFormDescription('')
    setFormStatus('Active')
    setEditingId(null)
    setError('')
  }
  const editGroup = (group: ClientGroup) => {
    setEditingId(group.id)
    setFormName(group.name)
    setFormDescription(group.description)
    setFormStatus(group.status)
    setError('')
    groupNameRef.current?.focus()
  }
  const saveGroup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formName.trim()) {
      setError('Enter a group name before saving.')
      groupNameRef.current?.focus()
      return
    }
    if (editingId) {
      setGroups(current => current.map(group => group.id === editingId
        ? { ...group, name: formName.trim(), description: formDescription.trim() || 'Client group', status: formStatus }
        : group))
      setNotice(`${formName.trim()} updated.`)
    } else {
      const newGroup: ClientGroup = {
        id: `GR-${Date.now()}`,
        name: formName.trim(),
        description: formDescription.trim() || 'Client group',
        clients: 0,
        status: formStatus,
        created: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        icon: UsersRound,
      }
      setGroups(current => [newGroup, ...current])
      setPage(1)
      setActiveTab('All')
      setStatusFilter('')
      setNotice(`${newGroup.name} created.`)
    }
    resetForm()
  }
  const exportGroups = () => {
    const records = [
      ['Group Name', 'Description', 'Clients', 'Status', 'Created On'],
      ...filteredGroups.map(group => [group.name, group.description, String(group.clients), group.status, group.created]),
    ]
    const csv = records.map(record => record.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-client-groups.csv'
    link.click()
    URL.revokeObjectURL(url)
    setNotice('Client groups exported.')
  }
  const clearFilters = () => {
    setQuery('')
    setStatusFilter('')
    setActiveTab('All')
    setPage(1)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Clients" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<GroupsTopbar onMenuClick={() => setMenuOpen(open => !open)} query={query} onQueryChange={value => { setQuery(value); setPage(1) }} />}
  >
    <div className="client-groups-page workspace-page">
      <div className="client-breadcrumb"><Home size={13} /><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><a href="/clients">Clients</a><ChevronRight size={12} /><b>Client Groups</b></div>
      <header className="client-groups-heading">
        <div className="client-heading-title"><UsersRound size={28} /><div><h1>Client Groups</h1><p>Create and manage client groups to organize clients, run targeted communications, and track performance.</p></div></div>
        <div className="client-heading-actions">
          <button className="client-primary-button" onClick={() => { resetForm(); groupNameRef.current?.focus() }}><Plus size={15} />Create Group</button>
          <button className="client-secondary-button" onClick={() => setNotice('Choose a CSV file to import client groups.')}><ArrowDownToLine size={15} />Import</button>
          <details className="client-more-menu"><summary>More Actions <ChevronDown size={14} /></summary><div><button onClick={exportGroups}><ArrowDownToLine size={14} /> Export groups</button><button onClick={() => window.print()}><FileText size={14} /> Print list</button><button onClick={clearFilters}><Filter size={14} /> Clear filters</button></div></details>
        </div>
      </header>

      <section className="client-kpis groups-kpis" aria-label="Client group metrics">
        <article className="client-kpi"><span className="client-kpi-icon"><UsersRound size={25} /></span><div><span>Total Groups</span><b>{groups.length}</b></div></article>
        <article className="client-kpi"><span className="client-kpi-icon"><Users size={25} /></span><div><span>Total Clients</span><b>2,840</b></div></article>
        <article className="client-kpi"><span className="client-kpi-icon green"><UsersRound size={25} /></span><div><span>Active Clients</span><b>2,632</b></div><strong>↑ 93.2%</strong></article>
        <article className="client-kpi"><span className="client-kpi-icon muted"><UsersRound size={25} /></span><div><span>Inactive Clients</span><b>208</b></div><strong className="neutral">↑ 6.8%</strong></article>
      </section>

      <div className="client-groups-layout">
        <section className="client-groups-list">
          <nav className="client-tabs groups-tabs" aria-label="Group status">{groupTabs.map(({ label, filter }) => {
            const count = filter === 'All' ? groups.length : groups.filter(group => group.status === filter).length
            return <button key={filter} className={activeTab === filter ? 'is-active' : ''} aria-current={activeTab === filter ? 'page' : undefined} onClick={() => { setActiveTab(filter); setStatusFilter(''); setPage(1) }}>{label} ({count})</button>
          })}</nav>
          <div className="groups-filter-row">
            <label className="client-filter-search"><Search size={15} /><input aria-label="Search groups" placeholder="Search groups by name or description..." value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} /></label>
            <label className="groups-status-filter"><span className="sr-only">Status filter</span><select aria-label="Status filter" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option value="">Status: All Statuses</option><option>Active</option><option>Inactive</option></select><ChevronDown size={14} /></label>
            <button className="client-filter-button" aria-label="Advanced group filters" onClick={() => setNotice('Use the status and search filters to refine groups.')}><Filter size={15} /></button>
            <button className="client-reset-button" onClick={clearFilters}>Reset</button>
          </div>
          <div className="client-table-scroll groups-table-scroll"><table className="client-table groups-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all groups" /></th><th>Group Name</th><th>Description</th><th>Clients</th><th>Status</th><th>Created On</th><th>Actions</th></tr></thead>
            <tbody>{visibleGroups.map(group => {
              const Icon = group.icon
              return <tr key={group.id}>
                <td><input type="checkbox" aria-label={`Select ${group.name}`} /></td>
                <td><span className="group-name"><i><Icon size={15} /></i><b>{group.name}</b></span></td>
                <td className="group-description">{group.description}</td>
                <td className="group-client-count">{group.clients}</td>
                <td><span className={`client-status ${group.status.toLowerCase()}`}>{group.status === 'Active' && <i />}{group.status}</span></td>
                <td>{group.created}</td>
                <td><details className="client-row-menu"><summary aria-label={`Actions for ${group.name}`}><MoreHorizontal size={18} /></summary><div><button onClick={() => editGroup(group)}>Edit group</button><button onClick={() => setNotice(`${group.clients} clients belong to ${group.name}.`)}>View clients</button><button onClick={() => setNotice(`Communications for ${group.name} are ready to configure.`)}>Create campaign</button></div></details></td>
              </tr>
            })}
              {!visibleGroups.length && <tr><td className="client-empty" colSpan={7}>No groups match these filters.</td></tr>}
            </tbody>
          </table></div>
          <footer className="client-pagination groups-pagination">
            <span>Showing <b>{visibleGroups.length ? (page - 1) * pageSize + 1 : 0} to {(page - 1) * pageSize + visibleGroups.length}</b> of <b>{filteredGroups.length}</b> groups</span>
            <div className="client-page-controls"><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(current => Math.max(1, current - 1))}><ChevronLeft size={14} /></button><button className="is-current">{page}</button>{totalPages > 1 && <button onClick={() => setPage(2)}>2</button>}<button aria-label="Next page" disabled={page >= totalPages} onClick={() => setPage(current => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button></div>
            <label className="client-rows-per-page">Rows per page: <select value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select><ChevronDown size={13} /></label>
          </footer>
        </section>

        <aside className="client-groups-aside">
          <section className="add-client-section group-form-panel">
            <header><UsersRound size={17} /><h2>{editingId ? 'Edit Client Group' : 'Add / Edit Client Group'}</h2></header>
            <form onSubmit={saveGroup}>
              <label className="group-form-field"><b>Group Name <i>*</i></b><input ref={groupNameRef} value={formName} onChange={event => { setFormName(event.target.value); setError('') }} placeholder="Enter group name (e.g., Student Visa)" /></label>
              <label className="group-form-field"><b>Description</b><textarea rows={2} value={formDescription} onChange={event => setFormDescription(event.target.value)} placeholder="Enter short description about this group..." /></label>
              <label className="group-form-field"><b>Status <i>*</i></b><span><select value={formStatus} onChange={event => setFormStatus(event.target.value as ClientGroup['status'])}><option>Active</option><option>Inactive</option></select><ChevronDown size={14} /></span></label>
              {error && <p className="group-form-error" role="alert">{error}</p>}
              <div><button type="submit" className="client-primary-button"><Check size={14} />{editingId ? 'Save Changes' : 'Save Group'}</button><button type="button" className="client-secondary-button" onClick={resetForm}><X size={14} />Cancel</button></div>
            </form>
          </section>

          <section className="client-groups-workflow">
            <header><Zap size={16} /><h2>Workflow – Client Group Management</h2></header>
            <div className="group-workflow-steps">
              <article><UsersRound size={19} /><b>1. Create Group</b><p>Add a group with name, description and status</p></article><ChevronRight size={17} />
              <article><Users size={19} /><b>2. Add Clients</b><p>Assign existing clients or add new clients to the group</p></article><ChevronRight size={17} />
              <article><Mail size={19} /><b>3. Use &amp; Manage</b><p>Use groups for campaigns, bulk communication and filters</p></article><ChevronRight size={17} />
              <article><BarChart3 size={19} /><b>4. Track Results</b><p>Monitor group-wise clients, visa cases and conversion reports</p></article>
            </div>
            <div className="group-use-cases"><h3><span>◎</span> Use Cases</h3><ul><li>Segment clients by visa type (Student, Work, Visitor, etc.)</li><li>Run targeted email/SMS campaigns</li><li>Filter and manage clients more efficiently</li><li>Track group-wise visa cases and performance</li></ul></div>
          </section>
        </aside>
      </div>
      {notice && <div className="client-feedback" role="status"><Check size={14} />{notice}<button aria-label="Dismiss message" onClick={() => setNotice('')}><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => { if (command === 'Search clients') document.querySelector<HTMLInputElement>('.groups-filter-row input')?.focus() }} />
    </div>
  </AppShell>
}

export default ClientGroupsPage

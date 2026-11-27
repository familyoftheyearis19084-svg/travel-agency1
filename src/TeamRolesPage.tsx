import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, Building2, Check, ChevronDown, ChevronRight, CircleHelp, Download,
  FileText, Filter, Home, Mail, Menu, Pencil, Plus, Search,
  ShieldCheck, Trash2, UserRound, UserRoundX, Users, UsersRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './GeneralSettingsPage.css'
import './TeamRolesPage.css'

type MemberStatus = 'Active' | 'Inactive'
type TeamMember = {
  id: number
  name: string
  role: string
  branch: string
  email: string
  status: MemberStatus
  lastLogin: string
}
type TeamRole = {
  name: string
  description: string
  color: string
  icon: typeof ShieldCheck
  permissions: string[]
}

const initialMembers: TeamMember[] = [
  { id: 1, name: 'James Carter', role: 'Administrator', branch: 'Head Office', email: 'james@globaltravel.com', status: 'Active', lastLogin: 'Today, 10:24 AM' },
  { id: 2, name: 'Sarah Ahmed', role: 'Visa Officer', branch: 'Sahiwal Branch', email: 'sarah@globaltravel.com', status: 'Active', lastLogin: 'Today, 09:12 AM' },
  { id: 3, name: 'Rehan Ali', role: 'Client Manager', branch: 'Lahore Branch', email: 'rehan@globaltravel.com', status: 'Active', lastLogin: 'Nov 25, 04:36 PM' },
  { id: 4, name: 'Maria Khan', role: 'Documents Specialist', branch: 'Islamabad Branch', email: 'maria@globaltravel.com', status: 'Active', lastLogin: 'Nov 25, 02:18 PM' },
  { id: 5, name: 'Ali Hassan', role: 'Accounts', branch: 'Head Office', email: 'ali@globaltravel.com', status: 'Active', lastLogin: 'Nov 24, 11:07 AM' },
  { id: 6, name: 'Nimra Zahid', role: 'Receptionist', branch: 'Sahiwal Branch', email: 'nimra@globaltravel.com', status: 'Inactive', lastLogin: 'Nov 20, 03:22 PM' },
  { id: 7, name: 'Ayesha Malik', role: 'Visa Officer', branch: 'Lahore Branch', email: 'ayesha@globaltravel.com', status: 'Active', lastLogin: 'Nov 24, 09:40 AM' },
  { id: 8, name: 'Usman Raza', role: 'Client Manager', branch: 'Head Office', email: 'usman@globaltravel.com', status: 'Active', lastLogin: 'Nov 23, 04:15 PM' },
  { id: 9, name: 'Hina Shah', role: 'Documents Specialist', branch: 'Sahiwal Branch', email: 'hina@globaltravel.com', status: 'Active', lastLogin: 'Nov 23, 01:50 PM' },
  { id: 10, name: 'Bilal Ahmed', role: 'Accounts', branch: 'Lahore Branch', email: 'bilal@globaltravel.com', status: 'Active', lastLogin: 'Nov 22, 12:20 PM' },
  { id: 11, name: 'Noor Fatima', role: 'Receptionist', branch: 'Head Office', email: 'noor@globaltravel.com', status: 'Active', lastLogin: 'Nov 22, 10:05 AM' },
  { id: 12, name: 'Hamza Iqbal', role: 'Visa Officer', branch: 'Islamabad Branch', email: 'hamza@globaltravel.com', status: 'Active', lastLogin: 'Nov 21, 03:44 PM' },
  { id: 13, name: 'Sana Tariq', role: 'Client Manager', branch: 'Sahiwal Branch', email: 'sana@globaltravel.com', status: 'Active', lastLogin: 'Nov 21, 11:19 AM' },
  { id: 14, name: 'Omar Farooq', role: 'Documents Specialist', branch: 'Lahore Branch', email: 'omar@globaltravel.com', status: 'Active', lastLogin: 'Nov 20, 02:30 PM' },
  { id: 15, name: 'Zara Sheikh', role: 'Accounts', branch: 'Islamabad Branch', email: 'zara@globaltravel.com', status: 'Active', lastLogin: 'Nov 19, 04:10 PM' },
  { id: 16, name: 'Daniyal Khan', role: 'Receptionist', branch: 'Lahore Branch', email: 'daniyal@globaltravel.com', status: 'Active', lastLogin: 'Nov 19, 09:15 AM' },
  { id: 17, name: 'Maham Riaz', role: 'Visa Officer', branch: 'Head Office', email: 'maham@globaltravel.com', status: 'Active', lastLogin: 'Nov 18, 01:35 PM' },
  { id: 18, name: 'Saad Malik', role: 'Client Manager', branch: 'Islamabad Branch', email: 'saad@globaltravel.com', status: 'Active', lastLogin: 'Nov 17, 10:45 AM' },
]

const roleSeed: TeamRole[] = [
  { name: 'Administrator', description: 'Full system access and configuration', color: 'red', icon: ShieldCheck, permissions: ['All permissions'] },
  { name: 'Visa Officer', description: 'Manage visa cases and applications', color: 'purple', icon: FileText, permissions: ['Cases', 'Applications', 'Appointments', 'Documents'] },
  { name: 'Client Manager', description: 'Client management and communication', color: 'blue', icon: UsersRound, permissions: ['Clients', 'Cases', 'Appointments'] },
  { name: 'Documents Specialist', description: 'Handle documents, verification & checklist', color: 'green', icon: FileText, permissions: ['Documents', 'Applications'] },
  { name: 'Accounts', description: 'Billing, invoices and payment management', color: 'yellow', icon: Building2, permissions: ['Billing', 'Reports'] },
  { name: 'Receptionist', description: 'Manage walk-ins and basic client details', color: 'red', icon: Bell, permissions: ['Clients', 'Appointments'] },
]

const permissionModules = ['Clients', 'Visa Cases', 'Applications', 'Documents', 'Appointments', 'Billing', 'Reports', 'Settings']
const permissionActions = ['View', 'Create', 'Edit', 'Delete']

function TeamTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar settings-topbar team-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search settings, users, branches..." aria-label="Search settings" onFocus={onSearchClick} /><kbd>Ctrl + K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><Users size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function MemberDialog({ member, onClose, onSave }: {
  member: TeamMember | null
  onClose: () => void
  onSave: (member: Omit<TeamMember, 'id'>) => void
}) {
  const [name, setName] = useState(member?.name ?? '')
  const [email, setEmail] = useState(member?.email ?? '')
  const [role, setRole] = useState(member?.role ?? 'Visa Officer')
  const [branch, setBranch] = useState(member?.branch ?? 'Head Office')
  const [status, setStatus] = useState<MemberStatus>(member?.status ?? 'Active')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave({ name: name.trim(), email: email.trim(), role, branch, status, lastLogin: member?.lastLogin ?? 'Never logged in' })
  }

  return <div className="team-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="team-dialog" role="dialog" aria-modal="true" aria-labelledby="team-member-dialog-title">
      <header><div><Users size={18} /><h2 id="team-member-dialog-title">{member ? 'Edit Team Member' : 'Add Team Member'}</h2></div><button type="button" aria-label="Close dialog" onClick={onClose}><X size={17} /></button></header>
      <form onSubmit={submit}>
        <label>Full name<input required autoFocus value={name} onChange={event => setName(event.target.value)} placeholder="Enter team member name" /></label>
        <label>Email address<input required type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="name@company.com" /></label>
        <div className="team-dialog-row">
          <label>Role<select value={role} onChange={event => setRole(event.target.value)}>{roleSeed.map(item => <option key={item.name}>{item.name}</option>)}</select></label>
          <label>Branch<select value={branch} onChange={event => setBranch(event.target.value)}>{['Head Office', 'Sahiwal Branch', 'Lahore Branch', 'Islamabad Branch'].map(item => <option key={item}>{item}</option>)}</select></label>
        </div>
        <label>Status<select value={status} onChange={event => setStatus(event.target.value as MemberStatus)}><option>Active</option><option>Inactive</option></select></label>
        <footer><button type="button" className="client-secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="client-primary-button"><Check size={14} />{member ? 'Save Changes' : 'Add Member'}</button></footer>
      </form>
    </section>
  </div>
}

function TeamRolesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'members' | 'roles'>('members')
  const [members, setMembers] = useState(initialMembers)
  const [roles, setRoles] = useState(roleSeed)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [page, setPage] = useState(1)
  const [dialogMember, setDialogMember] = useState<TeamMember | null | undefined>(undefined)
  const [selectedRole, setSelectedRole] = useState(roleSeed[0].name)
  const [message, setMessage] = useState('')

  const filteredMembers = useMemo(() => members.filter(member => {
    const matchesQuery = `${member.name} ${member.email} ${member.role} ${member.branch}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (statusFilter === 'All statuses' || member.status === statusFilter)
  }), [members, query, statusFilter])
  const pages = Math.max(1, Math.ceil(filteredMembers.length / 6))
  const visibleMembers = filteredMembers.slice((page - 1) * 6, page * 6)
  const activeMembers = members.filter(member => member.status === 'Active').length
  const inactiveMembers = members.length - activeMembers
  const currentRole = roles.find(role => role.name === selectedRole) ?? roles[0]

  const saveMember = (newMember: Omit<TeamMember, 'id'>) => {
    if (dialogMember) {
      setMembers(current => current.map(member => member.id === dialogMember.id ? { ...member, ...newMember } : member))
      setMessage(`${newMember.name}'s details were updated.`)
    } else {
      setMembers(current => [{ ...newMember, id: Math.max(0, ...current.map(member => member.id)) + 1 }, ...current])
      setPage(1)
      setMessage(`${newMember.name} was added to your team.`)
    }
    setDialogMember(undefined)
  }

  const removeMember = (member: TeamMember) => {
    if (!window.confirm(`Remove ${member.name} from your team?`)) return
    setMembers(current => current.filter(item => item.id !== member.id))
    setPage(current => Math.min(current, Math.max(1, Math.ceil((filteredMembers.length - 1) / 6))))
    setMessage(`${member.name} was removed from your team.`)
  }

  const exportMembers = () => {
    const rows = [['Name', 'Role', 'Branch', 'Email', 'Status', 'Last Login'], ...filteredMembers.map(({ name, role, branch, email, status, lastLogin }) => [name, role, branch, email, status, lastLogin])]
    const csv = rows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'team-members.csv'
    anchor.click()
    URL.revokeObjectURL(url)
    setMessage('Team member list exported.')
  }

  const togglePermission = (permission: string) => {
    setRoles(current => current.map(role => {
      if (role.name !== selectedRole) return role
      const permissions = role.permissions.flatMap(item => {
        if (item === 'All permissions') return permissionModules.flatMap(module => permissionActions.map(action => `${module}:${action}`))
        if (permissionModules.includes(item)) return [`${item}:View`, `${item}:Create`]
        return [item]
      })
      return {
        ...role,
        permissions: permissions.includes(permission)
          ? permissions.filter(item => item !== permission)
          : [...permissions, permission],
      }
    }))
    setMessage('Role permissions updated.')
  }

  const addRole = () => {
    const name = window.prompt('Enter a name for the new role:')?.trim()
    if (!name) return
    if (roles.some(role => role.name.toLowerCase() === name.toLowerCase())) {
      setMessage('A role with that name already exists.')
      return
    }
    const role: TeamRole = { name, description: 'Custom team role', color: 'blue', icon: ShieldCheck, permissions: [] }
    setRoles(current => [...current, role])
    setSelectedRole(name)
    setMessage(`${name} role created.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Settings" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<TeamTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="general-settings-page team-roles-page workspace-page">
      <nav className="settings-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Settings</span><ChevronRight size={13} /><b>Team &amp; Roles</b></nav>
      <div className="settings-heading"><div className="settings-heading-icon"><UsersRound size={34} /></div><div><h1>Team &amp; Roles</h1><p>Manage your team members, roles, and access permissions for VisaERP.</p></div></div>

      <div className="team-tabs" role="tablist" aria-label="Team settings sections">
        <button type="button" role="tab" aria-selected={activeTab === 'members'} className={activeTab === 'members' ? 'is-active' : ''} onClick={() => setActiveTab('members')}><UsersRound size={16} />Team Members</button>
        <button type="button" role="tab" aria-selected={activeTab === 'roles'} className={activeTab === 'roles' ? 'is-active' : ''} onClick={() => setActiveTab('roles')}><ShieldCheck size={16} />Roles &amp; Permissions</button>
      </div>

      <div className="team-stats">
        <article className="team-stat team-stat--red"><span><UsersRound size={21} /></span><div><small>Total Team Members</small><b>{members.length}</b></div></article>
        <article className="team-stat team-stat--blue"><span><ShieldCheck size={21} /></span><div><small>Total Roles</small><b>{roles.length}</b></div></article>
        <article className="team-stat team-stat--green"><span><UserRound size={21} /></span><div><small>Active Users</small><b>{activeMembers}</b></div></article>
        <article className="team-stat team-stat--rose"><span><UserRoundX size={21} /></span><div><small>Inactive Users</small><b>{inactiveMembers}</b></div></article>
        {activeTab === 'members' && <button className="client-primary-button team-add-button" onClick={() => setDialogMember(null)}><Plus size={16} />Add Team Member</button>}
        {activeTab === 'roles' && <button className="client-primary-button team-add-button" onClick={addRole}><Plus size={16} />Add New Role</button>}
      </div>

      {activeTab === 'members' ? <div className="team-members-layout">
        <section className="team-panel team-members-panel">
          <header className="team-panel-header"><div><UsersRound size={18} /><h2>Team Members</h2></div><div className="team-toolbar">
            <label className="team-search"><Search size={15} /><input placeholder="Search team members..." aria-label="Search team members" value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} /></label>
            <label className="team-filter"><Filter size={14} /><select aria-label="Filter by status" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option>All statuses</option><option>Active</option><option>Inactive</option></select><ChevronDown size={13} /></label>
            <button type="button" className="team-outline-button" onClick={exportMembers}><Download size={14} />Export</button>
          </div></header>
          <div className="team-table-scroll"><table className="team-table">
            <thead><tr><th>#</th><th>Member</th><th>Role</th><th>Branch</th><th>Email</th><th>Status</th><th>Last Login</th><th>Actions</th></tr></thead>
            <tbody>{visibleMembers.length ? visibleMembers.map((member, index) => <tr key={member.id}>
              <td>{(page - 1) * 6 + index + 1}</td>
              <td><div className="team-member-cell"><UserAvatar name={member.name} size="sm" /><span><b>{member.name}</b><small>{member.role}</small></span></div></td>
              <td><span className={`team-role-pill team-role-pill--${roleSeed.find(role => role.name === member.role)?.color ?? 'blue'}`}>{member.role}</span></td>
              <td>{member.branch}</td><td><span className="team-email"><Mail size={13} />{member.email}</span></td>
              <td><span className={`team-status team-status--${member.status.toLowerCase()}`}><i />{member.status}</span></td>
              <td>{member.lastLogin}</td>
              <td><div className="team-row-actions"><button type="button" aria-label={`Edit ${member.name}`} onClick={() => setDialogMember(member)}><Pencil size={14} /></button><button type="button" aria-label={`Remove ${member.name}`} onClick={() => removeMember(member)}><Trash2 size={14} /></button></div></td>
            </tr>) : <tr><td className="team-empty" colSpan={8}>No team members match your search.</td></tr>}</tbody>
          </table></div>
          <footer className="team-pagination"><span>Showing {filteredMembers.length ? (page - 1) * 6 + 1 : 0}–{Math.min(page * 6, filteredMembers.length)} of {filteredMembers.length} members</span><div><button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(current => current - 1)}><ChevronRight size={15} className="team-chevron-prev" /></button>{Array.from({ length: pages }, (_, index) => index + 1).map(number => <button key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}<button aria-label="Next page" disabled={page >= pages} onClick={() => setPage(current => current + 1)}><ChevronRight size={15} /></button></div></footer>
        </section>
        <aside className="team-panel team-roles-panel"><header className="team-panel-header"><div><UserRound size={17} /><h2>Roles &amp; Permissions</h2></div></header><div className="team-role-list">{roles.map(role => {
          const Icon = role.icon
          const count = members.filter(member => member.role === role.name).length
          return <button type="button" className="team-role-summary" key={role.name} onClick={() => { setSelectedRole(role.name); setActiveTab('roles') }}>
            <span className={`team-role-icon team-role-icon--${role.color}`}><Icon size={17} /></span><span className="team-role-summary-copy"><b>{role.name}</b><small>{role.description}</small></span><i>{count}</i><ChevronRight size={15} />
          </button>
        })}</div></aside>
      </div> : <div className="team-permissions-layout">
        <section className="team-panel team-role-selector"><header className="team-panel-header"><div><ShieldCheck size={17} /><h2>Roles</h2></div></header>{roles.map(role => {
          const Icon = role.icon
          return <button type="button" key={role.name} className={`team-role-option${selectedRole === role.name ? ' is-selected' : ''}`} onClick={() => setSelectedRole(role.name)}><span className={`team-role-icon team-role-icon--${role.color}`}><Icon size={17} /></span><span><b>{role.name}</b><small>{role.description}</small></span><ChevronRight size={15} /></button>
        })}</section>
        <section className="team-panel team-permission-panel"><header className="team-panel-header"><div><ShieldCheck size={17} /><h2>{currentRole?.name ?? 'Role'} Permissions</h2></div><span className="team-permission-hint">Changes apply to all members with this role</span></header>
          <p className="team-role-description">{currentRole?.description}</p>
          <div className="team-permission-scroll"><table className="team-permission-table"><thead><tr><th>Module</th>{permissionActions.map(action => <th key={action}>{action}</th>)}</tr></thead><tbody>{permissionModules.map(module => {
            return <tr key={module}><td>{module}</td>{permissionActions.map((action, actionIndex) => {
              const permission = `${module}:${action}`
              const checked = currentRole?.permissions.includes('All permissions') || currentRole?.permissions.includes(permission) || (currentRole?.permissions.includes(module) && actionIndex < 2)
              return <td key={action}><input type="checkbox" aria-label={`${action} ${module}`} checked={checked} disabled={selectedRole === 'Administrator'} onChange={() => togglePermission(permission)} /></td>
            })}</tr>
          })}</tbody></table></div>
          {selectedRole === 'Administrator' && <p className="team-admin-note"><ShieldCheck size={14} />Administrator permissions are always enabled.</p>}
        </section>
      </div>}

      {message && <div className="team-feedback" role="status"><Check size={14} />{message}<button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
      {dialogMember !== undefined && <MemberDialog member={dialogMember} onClose={() => setDialogMember(undefined)} onSave={saveMember} />}
    </main>
  </AppShell>
}

export default TeamRolesPage

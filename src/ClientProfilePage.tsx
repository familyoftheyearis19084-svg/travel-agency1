import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  Activity, ArrowLeft, ArrowRight, Bell, Building2,
  CalendarDays, Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp,
  ClipboardList, Clock3, FileCheck2, FileText, Home, Layers3, Mail, MapPin,
  Menu, MessageSquareText, MoreHorizontal, Pencil, Phone, Plus, Search, Tag,
  UploadCloud, UserRound, UsersRound, X,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ClientProfilePage.css'

type ClientIdentity = {
  id: string
  name: string
  nationality: string
  phone: string
  email: string
  visaInterest: string
  status: 'Active' | 'Inactive'
}

const defaultClient: ClientIdentity = {
  id: 'CL-1001',
  name: 'Emily Rogers',
  nationality: 'Canada',
  phone: '+1 647 890 2211',
  email: 'emily.rogers@email.com',
  visaInterest: 'Student Visa',
  status: 'Active',
}

const clientDirectory: ClientIdentity[] = [
  { id: 'CL-2839', name: 'Emily Rogers', nationality: 'United Kingdom', phone: '+44 7712 345678', email: 'emily@rogersedu.co.uk', visaInterest: 'Study Visa', status: 'Active' },
  { id: 'CL-2837', name: 'Daniel Ahmed', nationality: 'Canada', phone: '+1 647 890 2211', email: 'daniel@techsolutions.com', visaInterest: 'Work Permit', status: 'Active' },
  { id: 'CL-2836', name: 'Priya Sharma', nationality: 'India', phone: '+91 98123 45678', email: 'priya@brightfuture.in', visaInterest: 'Visitor Visa', status: 'Active' },
  { id: 'CL-2835', name: 'Michael Lee', nationality: 'Canada', phone: '+1 416 555 0198', email: 'michael@leefamily.ca', visaInterest: 'Permanent Residence', status: 'Active' },
  { id: 'CL-2834', name: 'Noah Bennett', nationality: 'Australia', phone: '+61 412 345 678', email: 'noah@bennettholdings.com', visaInterest: 'Work Permit', status: 'Active' },
  { id: 'CL-2833', name: 'Sarah Collins', nationality: 'United Kingdom', phone: '+44 7911 223344', email: 'sarah@collinsedu.co.uk', visaInterest: 'Study Visa', status: 'Active' },
  { id: 'CL-2832', name: 'Olivia Brown', nationality: 'Canada', phone: '+1 604 778 9012', email: 'olivia@brownfamily.ca', visaInterest: 'Family Sponsorship', status: 'Active' },
  { id: 'CL-2831', name: 'Kevin Martin', nationality: 'United States', phone: '+1 202 555 0177', email: 'kevin@martingroup.com', visaInterest: 'Visitor Visa', status: 'Inactive' },
  { id: 'CL-2830', name: 'William Scott', nationality: 'United Kingdom', phone: '+44 7700 900123', email: 'william@scottindustries.co.uk', visaInterest: 'Corporate Relocation', status: 'Active' },
  { id: 'CL-2829', name: 'Ava Mitchell', nationality: 'Australia', phone: '+61 489 123 456', email: 'ava@edunext.com.au', visaInterest: 'Study Visa', status: 'Active' },
]

const profileTabs = ['Overview', 'Personal Info', 'Visa Cases', 'Documents', 'Communications', 'Activities', 'Notes']

const visaCases = [
  { caseNo: 'VS-1045', type: 'Student Visa', application: 'S123456789', status: 'In Progress', applied: 'Oct 15, 2026' },
  { caseNo: 'VS-0987', type: 'Work Visa', application: 'W987654321', status: 'Closed', applied: 'Jun 10, 2026' },
]

const recentActivities = [
  { icon: UploadCloud, title: 'Document uploaded', detail: 'Study Permit – Financial Statement', time: '10:24 AM' },
  { icon: UsersRound, title: 'Case status updated', detail: 'Student Visa – In Progress', time: 'Yesterday' },
  { icon: CalendarDays, title: 'Meeting scheduled', detail: 'Consultation – Nov 22, 2026', time: 'Nov 15' },
  { icon: Pencil, title: 'Note added', detail: 'Client provided updated bank statement.', time: 'Nov 14' },
]

const followUps = [
  { id: 'financial', title: 'Collect updated financial documents', date: 'Nov 22, 2026' },
  { id: 'affidavit', title: 'Follow up with client for affidavit', date: 'Nov 24, 2026' },
  { id: 'package', title: 'Prepare application package', date: 'Nov 26, 2026' },
]

function ProfileTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar profile-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, passport, case no., or phone..." onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ProfileSection({ title, icon: Icon, children, action }: { title: string; icon: LucideIcon; children: ReactNode; action?: ReactNode }) {
  return <section className="profile-section"><header><div><Icon size={17} /><h2>{title}</h2></div>{action}</header>{children}</section>
}

function StatusPill({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'green' | 'gray' | 'amber' }) {
  return <span className={`profile-status-pill profile-status-pill--${tone}`}>{children}</span>
}

function ClientProfilePage() {
  const requestedId = new URLSearchParams(window.location.search).get('clientId')
  const initialClient = clientDirectory.find(client => client.id === requestedId) ?? defaultClient
  const [client, setClient] = useState<ClientIdentity>(initialClient)
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Overview')
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [notes, setNotes] = useState(['Client provided updated bank statement.'])
  const [noteDraft, setNoteDraft] = useState('')
  const [tags, setTags] = useState(['Student Visa', 'Priority', 'Canada', 'Education'])
  const [tagDraft, setTagDraft] = useState('')
  const [message, setMessage] = useState('')
  const [editOpen, setEditOpen] = useState(false)
  const [editName, setEditName] = useState(initialClient.name)
  const [editEmail, setEditEmail] = useState(initialClient.email)
  const [editPhone, setEditPhone] = useState(initialClient.phone)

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

  const showTab = (tab: string) => setActiveTab(tab)
  const addNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const note = noteDraft.trim()
    if (!note) return
    setNotes(current => [note, ...current])
    setNoteDraft('')
    setMessage('Note added to the client profile.')
  }
  const addTag = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextTag = tagDraft.trim()
    if (!nextTag || tags.includes(nextTag)) return
    setTags(current => [...current, nextTag])
    setTagDraft('')
  }
  const saveClient = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setClient(current => ({ ...current, name: editName.trim() || current.name, email: editEmail.trim(), phone: editPhone.trim() }))
    setEditOpen(false)
    setMessage('Client profile updated.')
  }
  const exportProfile = () => {
    const content = [['Client ID', client.id], ['Name', client.name], ['Email', client.email], ['Phone', client.phone], ['Nationality', client.nationality], ['Visa Interest', client.visaInterest]]
      .map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `client-profile-${client.id}.csv`
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Client profile exported.')
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Clients" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<ProfileTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="client-profile-page">
      <nav className="profile-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><a href="/clients">Clients</a><ChevronRight size={12} /><b>Client Profile</b></nav>

      <header className="profile-page-heading">
        <button className="profile-back-button" onClick={() => { window.location.href = '/clients' }}><ArrowLeft size={15} />Back to Clients</button>
        <div className="profile-page-title"><h1>Client Profile</h1><p>View complete client information, visa cases, documents, and activity history.</p></div>
        <div className="profile-heading-actions">
          <button className="client-primary-button" onClick={() => { setEditName(client.name); setEditEmail(client.email); setEditPhone(client.phone); setEditOpen(true) }}><Pencil size={14} />Edit Client</button>
          <button className="client-secondary-button" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={15} />Create Case</button>
          <details className="profile-more-menu"><summary>More Actions <ChevronDown size={14} /></summary><div><button onClick={exportProfile}>Export profile</button><button onClick={() => window.print()}>Print profile</button><button onClick={() => setMessage(`${client.name} marked for follow-up.`)}>Mark for follow-up</button></div></details>
        </div>
      </header>

      <section className="profile-identity-card">
        <div className="profile-identity-main">
          <div className="profile-photo" aria-label={`${client.name} avatar`}>{client.name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()}</div>
          <div className="profile-identity-copy">
            <div className="profile-name-row"><h2>{client.name}</h2><span className={`client-status ${client.status.toLowerCase()}`}><i />{client.status}</span></div>
            <b className="profile-client-id">Client ID: {client.id}</b>
            <div className="profile-contact-row"><span><i className="profile-flag">{client.nationality === 'Canada' ? '🇨🇦' : '🌐'}</i>{client.nationality}</span><span><Phone size={13} />{client.phone}</span><span><Mail size={14} />{client.email}</span><span><MapPin size={14} />Toronto, ON, Canada</span></div>
          </div>
        </div>
        <div className="profile-identity-meta">
          <div><small>Visa Interest</small><StatusPill tone="blue">{client.visaInterest}</StatusPill></div>
          <div><small>Assigned To</small><span className="profile-assigned"><UserAvatar name="Daniel Ahmed" size="sm" />Daniel Ahmed</span></div>
          <div><small>Lead Source</small><StatusPill tone="gray">Website</StatusPill></div>
          <div><small>Client Since</small><b className="profile-date"><CalendarDays size={14} />Oct 12, 2026</b></div>
        </div>
      </section>

      <nav className="profile-tabs" aria-label="Client profile sections">{profileTabs.map(tab => {
        const Icon = tab === 'Overview' ? Home : tab === 'Personal Info' ? UserRound : tab === 'Visa Cases' ? Layers3 : tab === 'Documents' ? FileText : tab === 'Communications' ? MessageSquareText : tab === 'Activities' ? Activity : Pencil
        return <button key={tab} className={activeTab === tab ? 'is-active' : ''} aria-current={activeTab === tab ? 'page' : undefined} onClick={() => showTab(tab)}><Icon size={15} />{tab}</button>
      })}</nav>

      {activeTab === 'Overview' && <OverviewTab
        client={client}
        completedTasks={completedTasks}
        onToggleTask={taskId => setCompletedTasks(current => current.includes(taskId) ? current.filter(id => id !== taskId) : [...current, taskId])}
        tags={tags}
        tagDraft={tagDraft}
        onTagDraftChange={setTagDraft}
        onAddTag={addTag}
        onSelectTab={showTab}
      />}
      {activeTab === 'Personal Info' && <PersonalInfoTab client={client} onEdit={() => { setEditName(client.name); setEditEmail(client.email); setEditPhone(client.phone); setEditOpen(true) }} />}
      {activeTab === 'Visa Cases' && <VisaCasesTab onCreate={() => { window.location.href = '/visa-cases/new' }} />}
      {activeTab === 'Documents' && <DocumentsTab onOpenDocuments={() => { window.location.href = '/clients/documents' }} />}
      {activeTab === 'Communications' && <CommunicationsTab />}
      {activeTab === 'Activities' && <ActivitiesTab />}
      {activeTab === 'Notes' && <NotesTab notes={notes} value={noteDraft} onChange={setNoteDraft} onSubmit={addNote} />}

      {message && <div className="client-feedback" role="status"><Check size={14} />{message}<button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}

      {editOpen && <div className="profile-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setEditOpen(false) }}>
        <section className="profile-edit-modal" role="dialog" aria-modal="true" aria-labelledby="profile-edit-title">
          <header><h2 id="profile-edit-title">Edit Client</h2><button aria-label="Close dialog" onClick={() => setEditOpen(false)}><X size={17} /></button></header>
          <form onSubmit={saveClient}><label>Full Name<input required value={editName} onChange={event => setEditName(event.target.value)} /></label><label>Email<input type="email" required value={editEmail} onChange={event => setEditEmail(event.target.value)} /></label><label>Phone<input required value={editPhone} onChange={event => setEditPhone(event.target.value)} /></label><footer><button type="button" className="client-secondary-button" onClick={() => setEditOpen(false)}>Cancel</button><button type="submit" className="client-primary-button">Save Changes</button></footer></form>
        </section>
      </div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Create new visa case') window.location.href = '/visa-cases/new'
      if (command.toLowerCase().includes('client')) setCommandOpen(false)
    }} />
  </AppShell>
}

function OverviewTab({ client, completedTasks, onToggleTask, tags, tagDraft, onTagDraftChange, onAddTag, onSelectTab }: {
  client: ClientIdentity
  completedTasks: string[]
  onToggleTask: (taskId: string) => void
  tags: string[]
  tagDraft: string
  onTagDraftChange: (value: string) => void
  onAddTag: (event: FormEvent<HTMLFormElement>) => void
  onSelectTab: (tab: string) => void
}) {
  return <>
    <section className="profile-metrics" aria-label="Client case metrics">
      <article><span><FileText size={23} /></span><div><small>Total Cases</small><b>2</b></div></article>
      <article><span><Layers3 size={23} /></span><div><small>Active Cases</small><b>1</b></div></article>
      <article><span><CheckCircle2 size={24} /></span><div><small>Completed</small><b>0</b></div></article>
      <article><span><Clock3 size={23} /></span><div><small>In Progress</small><b>1</b></div></article>
      <article className="profile-followup-metric"><span><CalendarDays size={23} /></span><div><small>Next Follow-up</small><b>Nov 22, 2026</b></div></article>
    </section>

    <div className="profile-overview-grid">
      <ProfileSection title="Client Information" icon={UserRound}>
        <dl className="profile-information-list">
          <div><dt>Full Name</dt><dd>{client.name}</dd></div>
          <div><dt>Date of Birth</dt><dd>Mar 15, 2000 (Age: 26)</dd></div>
          <div><dt>Nationality</dt><dd><span className="profile-flag">{client.nationality === 'Canada' ? '🇨🇦' : '🌐'}</span>{client.nationality}</dd></div>
          <div><dt>Passport No.</dt><dd>P1234567</dd></div>
          <div><dt>Passport Expiry</dt><dd>Mar 14, 2030</dd></div>
          <div><dt>Email</dt><dd>{client.email}</dd></div>
          <div><dt>Phone</dt><dd>{client.phone}</dd></div>
          <div><dt>Address</dt><dd>123 Queen St W, Toronto,<br />ON M5H 2M9, Canada</dd></div>
        </dl>
      </ProfileSection>

      <div className="profile-center-column">
        <ProfileSection title="Visa Cases (2)" icon={Layers3} action={<button className="profile-inline-action" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={13} />Add Case</button>}>
          <div className="profile-table-wrap"><table className="profile-data-table"><thead><tr><th>Case No.</th><th>Visa Type</th><th>Application No.</th><th>Status</th><th>Applied On</th><th>Action</th></tr></thead><tbody>{visaCases.map(item => <tr key={item.caseNo}><td>{item.caseNo}</td><td><StatusPill tone={item.type === 'Student Visa' ? 'blue' : 'gray'}>{item.type}</StatusPill></td><td>{item.application}</td><td><StatusPill tone={item.status === 'In Progress' ? 'amber' : 'gray'}>{item.status}</StatusPill></td><td>{item.applied}</td><td><button className="profile-row-action" aria-label={`Actions for ${item.caseNo}`} onClick={() => onSelectTab('Visa Cases')}><MoreHorizontal size={16} /></button></td></tr>)}</tbody></table></div>
        </ProfileSection>
        <ProfileSection title="Documents (8)" icon={FileText} action={<button className="profile-inline-action" onClick={() => onSelectTab('Documents')}>View All <ArrowRight size={13} /></button>}>
          <div className="profile-document-categories">{[['Passport', '1'], ['Academic Docs', '3'], ['Financial Docs', '2'], ['Other Docs', '2']].map(([label, count]) => <button key={label} onClick={() => onSelectTab('Documents')}><FileText size={19} /><b>{label}</b><span>Uploaded</span><i><Check size={11} />{count}</i></button>)}</div>
        </ProfileSection>
      </div>

      <aside className="profile-right-column">
        <ProfileSection title="Recent Activities" icon={CalendarDays} action={<button className="profile-inline-action" onClick={() => onSelectTab('Activities')}>View All <ArrowRight size={13} /></button>}>
          <div className="profile-activity-list">{recentActivities.map(({ icon: Icon, title, detail, time }) => <article key={title}><span className="profile-activity-icon"><Icon size={15} /></span><div><b>{title}</b><p>{detail}</p></div><time>{time}</time></article>)}</div>
        </ProfileSection>
        <ProfileSection title="Next Actions" icon={ClipboardList} action={<button className="profile-inline-action" onClick={() => onSelectTab('Activities')}>Add Task <ArrowRight size={13} /></button>}>
          <div className="profile-next-actions">{followUps.map(task => <label key={task.id} className={completedTasks.includes(task.id) ? 'is-complete' : ''}><input type="checkbox" checked={completedTasks.includes(task.id)} onChange={() => onToggleTask(task.id)} /><span>{task.title}</span><time><CalendarDays size={12} />{task.date}</time></label>)}</div>
        </ProfileSection>
      </aside>
    </div>

    <div className="profile-bottom-grid">
      <section className="profile-summary-card"><header><FileText size={17} /><h2>Case Summary</h2></header><p>{client.visaInterest} application in progress. Documents received and under review.<br />Follow up scheduled for additional financial proof.</p></section>
      <section className="profile-tags-card"><header><Tag size={17} /><h2>Tags</h2></header><div className="profile-tags">{tags.map(tag => <span className={`profile-tag profile-tag--${tag.toLowerCase().replace(/\s+/g, '-')}`} key={tag}>{tag}</span>)}<form onSubmit={onAddTag}><input aria-label="New tag" value={tagDraft} onChange={event => onTagDraftChange(event.target.value)} placeholder="New tag" /><button aria-label="Add tag" type="submit"><Plus size={14} />Add Tag</button></form></div></section>
    </div>
  </>
}

function PersonalInfoTab({ client, onEdit }: { client: ClientIdentity; onEdit: () => void }) {
  return <div className="profile-tab-panel">
    <ProfileSection title="Personal Information" icon={UserRound} action={<button className="profile-inline-action" onClick={onEdit}><Pencil size={13} />Edit Info</button>}>
      <dl className="profile-personal-grid">
        <div><dt>Full Name</dt><dd>{client.name}</dd></div><div><dt>Client ID</dt><dd>{client.id}</dd></div><div><dt>Date of Birth</dt><dd>March 15, 2000</dd></div><div><dt>Nationality</dt><dd>{client.nationality}</dd></div><div><dt>Passport Number</dt><dd>P1234567</dd></div><div><dt>Passport Expiry</dt><dd>March 14, 2030</dd></div><div><dt>Email Address</dt><dd>{client.email}</dd></div><div><dt>Phone Number</dt><dd>{client.phone}</dd></div><div><dt>Residential Address</dt><dd>123 Queen St W, Toronto, ON M5H 2M9, Canada</dd></div><div><dt>Preferred Language</dt><dd>English</dd></div>
      </dl>
    </ProfileSection>
  </div>
}

function VisaCasesTab({ onCreate }: { onCreate: () => void }) {
  return <div className="profile-tab-panel"><ProfileSection title="Visa Cases (2)" icon={Layers3} action={<button className="client-primary-button" onClick={onCreate}><Plus size={14} />Create Case</button>}>
    <div className="profile-table-wrap"><table className="profile-data-table profile-full-table"><thead><tr><th>Case No.</th><th>Visa Type</th><th>Application No.</th><th>Status</th><th>Applied On</th><th>Assigned To</th></tr></thead><tbody>{visaCases.map(item => <tr key={item.caseNo}><td>{item.caseNo}</td><td>{item.type}</td><td>{item.application}</td><td><StatusPill tone={item.status === 'In Progress' ? 'amber' : 'gray'}>{item.status}</StatusPill></td><td>{item.applied}</td><td>Daniel Ahmed</td></tr>)}</tbody></table></div>
  </ProfileSection></div>
}

function DocumentsTab({ onOpenDocuments }: { onOpenDocuments: () => void }) {
  return <div className="profile-tab-panel"><ProfileSection title="Client Documents (8)" icon={FileText} action={<button className="client-primary-button" onClick={onOpenDocuments}><UploadCloud size={14} />Manage Documents</button>}>
    <div className="profile-documents-grid">{[
      ['Passport_Copy.pdf', 'Passport · 2.4 MB', 'Verified'],
      ['Academic_Transcript.pdf', 'Education · 1.8 MB', 'Verified'],
      ['Financial_Statement.pdf', 'Financial · 3.1 MB', 'Under Review'],
      ['Study_Permit_Form.pdf', 'Application · 980 KB', 'Pending'],
      ['Digital_Photo.jpg', 'Photograph · 420 KB', 'Verified'],
      ['Medical_Report.pdf', 'Medical · 1.2 MB', 'Verified'],
    ].map(([name, detail, status]) => <article key={name}><span className="profile-document-file"><FileText size={19} /></span><div><b>{name}</b><small>{detail}</small></div><StatusPill tone={status === 'Verified' ? 'green' : 'amber'}>{status}</StatusPill></article>)}</div>
  </ProfileSection></div>
}

function CommunicationsTab() {
  return <div className="profile-tab-panel"><ProfileSection title="Communications History" icon={MessageSquareText}><div className="profile-communications-list">
    <article><span>Email</span><div><b>Financial documents follow-up</b><p>Requested the latest bank statement for the student visa application.</p><small>Nov 20, 2026 · Sent by Sarah Collins</small></div><StatusPill tone="green">Delivered</StatusPill></article>
    <article><span>Call</span><div><b>Application status update</b><p>Discussed the case timeline and remaining requirements.</p><small>Nov 18, 2026 · 12 minutes</small></div><StatusPill tone="gray">Completed</StatusPill></article>
    <article><span>Email</span><div><b>Document checklist shared</b><p>Sent the checklist of supporting documents needed for review.</p><small>Nov 15, 2026 · Sent by Daniel Ahmed</small></div><StatusPill tone="green">Delivered</StatusPill></article>
  </div></ProfileSection></div>
}

function ActivitiesTab() {
  return <div className="profile-tab-panel"><ProfileSection title="Client Activity History" icon={Activity}><div className="profile-activity-list profile-activity-list--full">{recentActivities.concat([
    { icon: FileCheck2, title: 'Passport verified', detail: 'Identity document review completed.', time: 'Nov 12' },
    { icon: UsersRound, title: 'Client profile created', detail: 'Client onboarding completed.', time: 'Oct 12' },
  ]).map(({ icon: Icon, title, detail, time }) => <article key={title}><span className="profile-activity-icon"><Icon size={15} /></span><div><b>{title}</b><p>{detail}</p></div><time>{time}</time></article>)}</div></ProfileSection></div>
}

function NotesTab({ notes, value, onChange, onSubmit }: { notes: string[]; value: string; onChange: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <div className="profile-tab-panel"><ProfileSection title="Client Notes" icon={Pencil}>
    <form className="profile-note-form" onSubmit={onSubmit}><label htmlFor="client-note">Add a note</label><textarea id="client-note" rows={3} value={value} onChange={event => onChange(event.target.value)} placeholder="Write an update about this client..." /><button className="client-primary-button" type="submit"><Plus size={14} />Add Note</button></form>
    <div className="profile-notes-list">{notes.map((note, index) => <article key={`${index}-${note}`}><span><Pencil size={15} /></span><div><b>{index === 0 ? 'James Carter' : 'Sarah Collins'}</b><p>{note}</p><small>{index === 0 ? 'Just now' : 'Nov 14, 2026'}</small></div></article>)}</div>
  </ProfileSection></div>
}

export default ClientProfilePage

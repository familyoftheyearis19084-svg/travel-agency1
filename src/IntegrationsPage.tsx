import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, Building2, CalendarDays, Check, CheckCircle2, ChevronDown,
  ChevronRight, CircleHelp, Cloud, CreditCard, Ellipsis,
  FileText, Home, Mail, Menu, MessageCircle, MoreHorizontal, RefreshCw,
  Search, Settings, ShieldCheck, Users, X, Zap,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './GeneralSettingsPage.css'
import './IntegrationsPage.css'

type IntegrationCategory = 'Communication' | 'Payments' | 'Productivity' | 'Identity & Access' | 'Others'
type Integration = {
  id: string
  name: string
  description: string
  category: IntegrationCategory
  connected: boolean
  account: string
  lastSync: string
  color: string
  mark: string
  icon: LucideIcon
}

const initialIntegrations: Integration[] = [
  { id: 'gmail', name: 'Gmail', description: 'Send and receive emails from your company Gmail account.', category: 'Communication', connected: true, account: 'info@globaltravel.com', lastSync: 'Nov 27, 2026, 10:24 AM', color: 'gmail', mark: 'M', icon: Mail },
  { id: 'whatsapp', name: 'WhatsApp Business', description: 'Communicate with clients and send notifications via WhatsApp.', category: 'Communication', connected: true, account: '+92 300 1234567', lastSync: 'Nov 27, 2026, 10:20 AM', color: 'whatsapp', mark: 'W', icon: MessageCircle },
  { id: 'stripe', name: 'Stripe', description: 'Accept online payments and manage transactions securely.', category: 'Payments', connected: false, account: '', lastSync: '—', color: 'stripe', mark: 'S', icon: CreditCard },
  { id: 'paypal', name: 'PayPal', description: 'Receive payments from international clients via PayPal.', category: 'Payments', connected: false, account: '', lastSync: '—', color: 'paypal', mark: 'P', icon: CreditCard },
  { id: 'calendar', name: 'Google Calendar', description: 'Sync appointments and meeting schedules with Google Calendar.', category: 'Productivity', connected: true, account: 'info@globaltravel.com', lastSync: 'Nov 27, 2026, 09:58 AM', color: 'calendar', mark: '31', icon: CalendarDays },
  { id: 'zoom', name: 'Zoom', description: 'Create online meetings for client consultations and interviews.', category: 'Communication', connected: false, account: '', lastSync: '—', color: 'zoom', mark: 'Z', icon: Users },
  { id: 'twilio', name: 'Twilio (SMS)', description: 'Send SMS alerts, reminders, and updates to clients.', category: 'Communication', connected: true, account: 'AC••••••••••••2345', lastSync: 'Nov 26, 2026, 06:14 PM', color: 'twilio', mark: '✳', icon: MessageCircle },
  { id: 'dropbox', name: 'Dropbox', description: 'Store and share client documents securely in the cloud.', category: 'Productivity', connected: false, account: '', lastSync: '—', color: 'dropbox', mark: 'D', icon: Cloud },
  { id: 'outlook', name: 'Microsoft Outlook', description: 'Sync your business email and calendar with Outlook.', category: 'Communication', connected: true, account: 'james@globaltravel.com', lastSync: 'Nov 27, 2026, 09:45 AM', color: 'outlook', mark: 'O', icon: Mail },
  { id: 'slack', name: 'Slack', description: 'Keep your team updated with case and client notifications.', category: 'Communication', connected: true, account: 'Global Travel workspace', lastSync: 'Nov 27, 2026, 09:30 AM', color: 'slack', mark: '#', icon: MessageCircle },
  { id: 'drive', name: 'Google Drive', description: 'Back up and organize client files in shared Drive folders.', category: 'Productivity', connected: false, account: '', lastSync: '—', color: 'drive', mark: '△', icon: Cloud },
  { id: 'docusign', name: 'DocuSign', description: 'Send agreements and forms for secure digital signatures.', category: 'Others', connected: false, account: '', lastSync: '—', color: 'docusign', mark: 'D', icon: FileText },
  { id: 'entra', name: 'Microsoft Entra ID', description: 'Manage secure team sign-in and identity access policies.', category: 'Identity & Access', connected: false, account: '', lastSync: '—', color: 'entra', mark: 'E', icon: ShieldCheck },
]

const categories: { label: 'All Integrations' | IntegrationCategory; icon: LucideIcon }[] = [
  { label: 'All Integrations', icon: Zap },
  { label: 'Communication', icon: MessageCircle },
  { label: 'Payments', icon: CreditCard },
  { label: 'Productivity', icon: CalendarDays },
  { label: 'Identity & Access', icon: ShieldCheck },
  { label: 'Others', icon: MoreHorizontal },
]

function IntegrationsTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar settings-topbar integrations-topbar">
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

function IntegrationDialog({ integration, mode, onClose, onSave }: {
  integration: Integration
  mode: 'connect' | 'manage'
  onClose: () => void
  onSave: (account: string) => void
}) {
  const [account, setAccount] = useState(integration.account)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave(account.trim())
  }
  return <div className="integration-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="integration-dialog" role="dialog" aria-modal="true" aria-labelledby="integration-dialog-title">
      <header><div className={`integration-mark integration-mark--${integration.color}`}><integration.icon size={18} /></div><div><h2 id="integration-dialog-title">{mode === 'connect' ? `Connect ${integration.name}` : `Manage ${integration.name}`}</h2><p>{mode === 'connect' ? 'Add the account you want to connect to VisaERP.' : 'Update the account linked to this integration.'}</p></div><button type="button" aria-label="Close dialog" onClick={onClose}><X size={17} /></button></header>
      <form onSubmit={submit}>
        <label>Account email, phone, or ID<input required autoFocus value={account} onChange={event => setAccount(event.target.value)} placeholder="Enter your account details" /></label>
        <p className="integration-dialog-note"><ShieldCheck size={14} />Your connection details are managed securely by the provider.</p>
        <footer><button type="button" className="client-secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="client-primary-button"><Check size={14} />{mode === 'connect' ? 'Connect Account' : 'Save Changes'}</button></footer>
      </form>
    </section>
  </div>
}

function IntegrationsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [category, setCategory] = useState<(typeof categories)[number]['label']>('All Integrations')
  const [query, setQuery] = useState('')
  const [dialog, setDialog] = useState<{ integration: Integration; mode: 'connect' | 'manage' } | null>(null)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const filteredIntegrations = useMemo(() => integrations.filter(integration => {
    const matchesCategory = category === 'All Integrations' || integration.category === category
    const matchesQuery = `${integration.name} ${integration.description} ${integration.category}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  }), [category, integrations, query])
  const connected = integrations.filter(integration => integration.connected)

  const saveConnection = (account: string) => {
    if (!dialog) return
    setIntegrations(current => current.map(integration => integration.id === dialog.integration.id
      ? { ...integration, connected: true, account, lastSync: 'Just now' }
      : integration))
    setMessage(`${dialog.integration.name} connected successfully.`)
    setDialog(null)
  }

  const disconnect = (integration: Integration) => {
    setIntegrations(current => current.map(item => item.id === integration.id
      ? { ...item, connected: false, account: '', lastSync: '—' }
      : item))
    setOpenMenu(null)
    setMessage(`${integration.name} disconnected.`)
  }

  const syncIntegration = (integration: Integration) => {
    setIntegrations(current => current.map(item => item.id === integration.id ? { ...item, lastSync: 'Just now' } : item))
    setMessage(`${integration.name} synced just now.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Settings" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<IntegrationsTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="general-settings-page integrations-page workspace-page">
      <nav className="settings-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Settings</span><ChevronRight size={13} /><b>Integrations</b></nav>
      <div className="settings-heading"><div className="settings-heading-icon"><Zap size={34} /></div><div><h1>Integrations</h1><p>Connect VisaERP with your favorite tools and services to extend functionality and automate your workflow.</p></div></div>

      <div className="integration-stats">
        <article className="integration-stat integration-stat--green"><span><Zap size={21} /></span><div><small>Connected Integrations</small><b>{connected.length}</b></div></article>
        <article className="integration-stat integration-stat--blue"><span><Settings size={21} /></span><div><small>Available Integrations</small><b>12+</b></div></article>
        <article className="integration-stat integration-stat--amber"><span><RefreshCw size={21} /></span><div><small>Active Syncs</small><b>{Math.max(connected.length - 1, 0)}</b></div></article>
        <article className="integration-stat integration-stat--rose"><span><CircleHelp size={21} /></span><div><small>Connection Issues</small><b>0</b></div></article>
      </div>

      <div className="integrations-workspace">
        <nav className="integration-categories" aria-label="Integration categories" role="tablist">
          {categories.map(({ label, icon: Icon }) => <button type="button" role="tab" aria-selected={category === label} className={category === label ? 'is-active' : ''} key={label} onClick={() => setCategory(label)}><Icon size={17} /><span>{label}</span></button>)}
        </nav>
        <div className="integration-content">
          <section className="integration-catalog">
            <header className="integration-section-header"><div><Zap size={18} /><h2>Available Integrations</h2></div><label className="integration-search"><Search size={14} /><input aria-label="Search integrations" placeholder="Search integrations..." value={query} onChange={event => setQuery(event.target.value)} /></label></header>
            <div className="integration-card-grid">{filteredIntegrations.length ? filteredIntegrations.map(integration => <article className="integration-card" key={integration.id}>
              <header><span className={`integration-mark integration-mark--${integration.color}`} aria-hidden="true"><integration.icon size={19} /></span><h3>{integration.name}</h3><span className={`integration-badge${integration.connected ? ' is-connected' : ''}`}>{integration.connected && <Check size={11} />}{integration.connected ? 'Connected' : 'Not Connected'}</span></header>
              <p>{integration.description}</p>
              <footer><button type="button" className={integration.connected ? 'integration-manage-button' : 'integration-connect-button'} onClick={() => setDialog({ integration, mode: integration.connected ? 'manage' : 'connect' })}>{integration.connected ? 'Manage' : 'Connect'}</button>
                <div className="integration-more-wrap"><button type="button" className="integration-more-button" aria-label={`More options for ${integration.name}`} aria-expanded={openMenu === integration.id} onClick={() => setOpenMenu(openMenu === integration.id ? null : integration.id)}><Ellipsis size={17} /></button>
                  {openMenu === integration.id && <div className="integration-more-menu"><button type="button" onClick={() => { setOpenMenu(null); setMessage(`${integration.name}: ${integration.description}`) }}>View details</button>{integration.connected && <button type="button" onClick={() => disconnect(integration)}>Disconnect</button>}</div>}
                </div>
              </footer>
            </article>) : <div className="integration-no-results">No integrations match your search.</div>}</div>
          </section>

          <section className="integration-connected-panel">
            <header className="integration-section-header"><div><CheckCircle2 size={18} /><h2>Connected Integrations</h2></div><span className="integration-connected-count">{connected.length} connected</span></header>
            <div className="integration-table-scroll"><table className="integration-table"><thead><tr><th>Integration</th><th>Status</th><th>Connected Account</th><th>Last Sync</th><th>Actions</th></tr></thead><tbody>
              {connected.length ? connected.map(integration => <tr key={integration.id}>
                <td><span className="integration-name-cell"><span className={`integration-mark integration-mark--${integration.color}`}><integration.icon size={17} /></span><b>{integration.name}</b></span></td>
                <td><span className="integration-badge is-connected"><Check size={11} />Connected</span></td><td>{integration.account}</td><td>{integration.lastSync}</td>
                <td><span className="integration-table-actions"><button type="button" aria-label={`Sync ${integration.name}`} onClick={() => syncIntegration(integration)}><RefreshCw size={15} /></button><button type="button" aria-label={`Manage ${integration.name}`} onClick={() => setDialog({ integration, mode: 'manage' })}><Settings size={15} /></button></span></td>
              </tr>) : <tr><td className="integration-empty" colSpan={5}>No integrations are connected. Choose one above to get started.</td></tr>}
            </tbody></table></div>
          </section>
        </div>
      </div>

      {message && <div className="integration-feedback" role="status"><CheckCircle2 size={15} /><span>{message}</span><button type="button" aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
      {dialog && <IntegrationDialog integration={dialog.integration} mode={dialog.mode} onClose={() => setDialog(null)} onSave={saveConnection} />}
    </main>
  </AppShell>
}

export default IntegrationsPage

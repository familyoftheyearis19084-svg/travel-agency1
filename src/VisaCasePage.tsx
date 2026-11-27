import { useEffect, useState, type ReactNode } from 'react'
import {
  Activity, Bell, CalendarDays, Check, ChevronDown,
  ChevronRight, CircleCheck, CircleHelp, ClipboardList, Coins, FileCheck2,
  FileText, Flag, Home, Layers3, MapPin, Menu, Plane,
  Save, Search, ShieldCheck, UserRound, Users,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'

const stages = ['Client', 'Visa Details', 'Applicants', 'Documents', 'Billing', 'Review']
function Field({ label, required, children, className = '' }: { label: string; required?: boolean; children: ReactNode; className?: string }) {
  return <label className={`case-field ${className}`}><span>{label}{required && <b> *</b>}</span>{children}</label>
}

function Input({ value, placeholder, type = 'text', icon, trailing }: { value?: string; placeholder?: string; type?: string; icon?: ReactNode; trailing?: ReactNode }) {
  return <span className="case-input">{icon}{<input type={type} defaultValue={value} placeholder={placeholder} />}{trailing}</span>
}

function Select({ value, options, icon, onChange }: { value: string; options: string[]; icon?: ReactNode; onChange?: (value: string) => void }) {
  return <span className="case-input case-select">{icon}<select value={value} onChange={event => onChange?.(event.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select><ChevronDown size={14} /></span>
}

function FormCard({ title, icon: Icon, children, className = '', action }: { title: string; icon: typeof Users; children: ReactNode; className?: string; action?: ReactNode }) {
  return <section className={`case-card ${className}`}><header className="case-card__header"><Icon size={19} /><h2>{title}</h2>{action && <div className="case-card__action">{action}</div>}</header><div className="case-card__body">{children}</div></section>
}

function CaseTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <div className="case-topbar">
    <button className="case-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="case-global-search"><Search size={16} /><input placeholder="Search clients, leads, cases, applications, documents..." onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="case-topbar-spacer" />
    <button className="top-select"><ShieldCheck size={16} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="top-select branch-select"><MapPin size={16} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="case-icon-button" aria-label="Notifications"><Bell size={19} /><i>12</i></button>
    <button className="case-icon-button help-button" aria-label="Help"><CircleHelp size={20} /></button>
    <span className="topbar-divider" />
    <button className="case-user-menu"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={14} /></button>
  </div>
}

function CaseSummary({ client, visaType, priority }: { client: string; visaType: string; priority: string }) {
  return <aside className="case-summary">
    <header><FileText size={20} /><h2>Case Summary</h2></header>
    <div className="summary-content">
      <div className="summary-item"><UserRound /><div><b>Client</b><strong>{client || 'Emily Rogers (CLT-10458)'}</strong><small>Individual · United Kingdom</small></div><button>Edit</button></div>
      <div className="summary-item"><Plane /><div><b>Visa Case</b><strong>Canada – {visaType || 'Study Visa (PGWP)'}</strong><small>New Application</small></div><button>Edit</button></div>
      <div className="summary-item"><Coins /><div><b>Estimated Fee</b><strong className="summary-amount">CAD 3,005.00</strong></div><button>Edit</button></div>
      <div className="summary-item"><ClipboardList /><div><b>Checklist</b><strong>24 Items</strong><small>Canada – Study Visa (PGWP)</small></div><button>View</button></div>
      <div className="summary-item"><Users /><div><b>Assigned Team</b><small>Counsellor: <strong>Sarah Collins</strong></small><small>Case Officer: <strong>Michael Lee</strong></small></div><button>Edit</button></div>
      <div className="summary-item"><Flag /><div><b>Priority</b><span className={`priority-chip priority-${priority.toLowerCase()}`}>{priority}</span></div></div>
      <div className="next-action"><Activity size={17} /><div><b>Next Action</b><small>Add applicants and required documents.</small></div></div>
    </div>
  </aside>
}

function VisaCasePage() {
  const [activeStage, setActiveStage] = useState(0)
  const [client, setClient] = useState('Emily Rogers (CLT-10458)')
  const [visaType, setVisaType] = useState('Study Visa (PGWP)')
  const [priority, setPriority] = useState('High')
  const [notice, setNotice] = useState('')
  const [noteTab, setNoteTab] = useState('Internal Notes')
  const [noteText, setNoteText] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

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
  const notify = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2800)
  }

  return <AppShell sidebar={<WorkspaceSidebar active="Visa Cases" open={menuOpen} onClose={() => setMenuOpen(false)} />} topbar={<CaseTopbar onMenuClick={() => setMenuOpen(open => !open)} onSearchClick={() => setCommandOpen(true)} />}>
    <div className="case-page">
      <div className="case-context-row">
        <div className="case-breadcrumbs"><a href="#"><Home size={14} /></a><ChevronRight size={13} /><span>Visa Cases</span><ChevronRight size={13} /><b>Create New Visa Case</b></div>
      </div>
      <div className="case-heading-row">
        <div className="case-page-title"><span className="case-page-title__icon"><FileText size={29} /></span><div><h1>Create New Visa Case</h1><p>Create a new visa case, add applicants, set details, assign team, and configure services.</p></div></div>
        <nav className="case-stepper" aria-label="Case creation steps">{stages.map((stage, index) => <button key={stage} className={`case-step${index === activeStage ? ' is-active' : ''}${index < activeStage ? ' is-complete' : ''}`} onClick={() => setActiveStage(index)}><span>{index < activeStage ? <Check size={14} /> : index + 1}</span><b>{stage}</b></button>)}</nav>
      </div>

      <div className="case-workspace">
        <div className="case-main-form">
          <div className="case-card-grid">
            <FormCard title="Client Information" icon={Users}>
              <Field label="Client" required><Select value={client} onChange={setClient} options={['Select a client', 'Emily Rogers (CLT-10458)', 'Daniel Ahmed (CLT-10882)', 'Priya Sharma (CLT-11024)']} icon={<UserRound size={15} />} /><button className="inline-clear" onClick={() => setClient('Select a client')} aria-label="Clear selected client">×</button></Field>
              <div className="form-grid form-grid--three">
                <Field label="Client Type" required><Select value="Individual" options={['Individual', 'Business']} /></Field>
                <Field label="Source" required><Select value="Website Enquiry" options={['Website Enquiry', 'Referral', 'Walk-in']} /></Field>
                <Field label="Branch" required><Select value="Toronto (HQ)" options={['Toronto (HQ)', 'Vancouver', 'Calgary']} /></Field>
              </div>
            </FormCard>

            <FormCard title="Destination & Visa Category" icon={Plane}>
              <div className="form-grid form-grid--two">
                <Field label="Destination Country" required><Select value="Canada" options={['Canada', 'Australia', 'United Kingdom', 'United States']} icon={<span className="flag-emoji">🇨🇦</span>} /></Field>
                <Field label="Visa Type" required><Select value="Study Visa" options={['Study Visa', 'Work Permit', 'Visitor Visa', 'Permanent Residence']} /></Field>
              </div>
              <div className="form-grid form-grid--category">
                <Field label="Visa Category / Program" required><Select value={visaType} onChange={setVisaType} options={['Study Visa (PGWP)', 'Study Permit', 'Post-Graduate Work Permit (PGWP)', 'Spousal Open Work Permit']} /></Field>
                <Field label="Intake / Travel Date" required><Input type="date" value="2025-05-01" /></Field>
              </div>
            </FormCard>

            <FormCard title="Primary Applicant" icon={UserRound} action={<label className="same-client"><input type="checkbox" defaultChecked /><span><Check size={11} /></span>Same as Client</label>}>
              <div className="form-grid form-grid--applicant-name">
                <Field label="Full Name" required><Input value="Emily Rogers" /></Field>
                <Field label="Gender" required><Select value="Female" options={['Female', 'Male', 'Non-binary', 'Prefer not to say']} /></Field>
              </div>
              <div className="form-grid form-grid--two">
                <Field label="Date of Birth" required><Input type="date" value="1998-04-14" /></Field>
                <Field label="Passport Number" required><Input value="P98237456" /></Field>
                <Field label="Passport Expiry" required><Input type="date" value="2034-04-13" /></Field>
                <Field label="Nationality" required><Select value="United Kingdom" options={['United Kingdom', 'Canada', 'India', 'Australia']} /></Field>
              </div>
            </FormCard>

            <FormCard title="Case Details" icon={FileText}>
              <div className="form-grid form-grid--two">
                <Field label="Case Type" required><Select value="New Application" options={['New Application', 'Extension', 'Restoration']} /></Field>
                <Field label="Checklist Template" required><Select value="Canada – Study Visa (PGWP)" options={['Canada – Study Visa (PGWP)', 'Canada – Visitor Visa', 'Canada – Work Permit']} /></Field>
              </div>
              <div className="form-grid form-grid--case-detail">
                <Field label="Application Route" required><div className="radio-inline"><label><input type="radio" name="route" defaultChecked /><i />Outside Canada</label><label><input type="radio" name="route" /><i />Inside Canada</label></div></Field>
                <Field label="Case Reference (Optional)"><Input placeholder="e.g., NS-CA-STU-2025-001" /></Field>
              </div>
            </FormCard>

            <FormCard title="Service Package" icon={Layers3}>
              <div className="form-grid form-grid--package">
                <Field label="Service Package" required><Select value="Study Visa – Standard" options={['Study Visa – Standard', 'Study Visa – Premium', 'Application Review Only']} /></Field>
                <Field label="Estimated Fee (CAD)" required><Input value="2,750.00" icon={<span className="currency-prefix">CAD</span>} /></Field>
              </div>
              <div className="package-note"><CircleHelp size={16} /><span>Package includes case assessment, document review, application filing,<br className="desktop-break" /> and up to 3 follow-ups with IRCC.</span></div>
            </FormCard>

            <FormCard title="Assignment & Priority" icon={Users}>
              <div className="form-grid form-grid--two">
                <Field label="Assigned Counsellor" required><Select value="Sarah Collins" options={['Sarah Collins', 'Daniel Ahmed', 'Priya Sharma']} icon={<UserRound size={15} />} /></Field>
                <Field label="Case Officer" required><Select value="Michael Lee" options={['Michael Lee', 'Sarah Collins', 'James Carter']} icon={<UserRound size={15} />} /></Field>
              </div>
              <div className="form-grid form-grid--priority">
                <Field label="Priority" required><Select value={priority} onChange={setPriority} options={['Low', 'Medium', 'High', 'Urgent']} icon={<Flag size={15} />} /></Field>
                <label className="auto-assign"><input type="checkbox" defaultChecked /><span />Auto-assign tasks <CircleHelp size={12} /></label>
              </div>
            </FormCard>
          </div>

          <div className="case-bottom-grid">
            <FormCard title="Important Dates" icon={CalendarDays}>
              <div className="form-grid form-grid--two">
                <Field label="Case Opening Date" required><Input type="date" value="2024-12-17" /></Field>
                <Field label="Target Submission Date"><Input type="date" value="2025-02-28" /></Field>
                <Field label="Expected Decision Date"><Input type="date" value="2025-06-30" /></Field>
                <Field label="Visa Expiry (If applicable)"><Input type="date" /></Field>
              </div>
            </FormCard>
            <FormCard title="Billing Summary" icon={Coins}>
              <div className="billing-row"><span>Service Fee (CAD)</span><b>2,750.00</b></div>
              <div className="billing-row"><span>Government Fee (CAD)</span><b>255.00</b></div>
              <div className="billing-row"><span>Other Charges (CAD)</span><b>0.00</b></div>
              <div className="billing-total"><b>Estimated Total (CAD)</b><strong>3,005.00</strong></div>
            </FormCard>
            <FormCard title="Notes" icon={FileCheck2} className="notes-card">
              <div className="note-tabs"><button className={noteTab === 'Internal Notes' ? 'is-active' : ''} onClick={() => setNoteTab('Internal Notes')}>Internal Notes</button><button className={noteTab === 'Client Remarks' ? 'is-active' : ''} onClick={() => setNoteTab('Client Remarks')}>Client Remarks</button></div>
              <textarea placeholder={noteTab === 'Internal Notes' ? 'e.g., Client planning for May intake. IELTS already completed. Awaiting final academic documents.' : 'Add remarks visible to the client...'} maxLength={500} value={noteText} onChange={event => setNoteText(event.target.value)} />
              <span className="character-count">{noteText.length} / 500</span>
            </FormCard>
          </div>
        </div>
        <CaseSummary client={client} visaType={visaType} priority={priority} />
      </div>
    </div>
    <div className="case-actionbar">
      <button className="action-secondary" onClick={() => notify('Case creation cancelled.')}>Cancel</button>
      <button className="action-secondary" onClick={() => notify('You can assign this case later.') }><Users size={16} />Assign Later</button>
      <button className="action-save" onClick={() => notify('Draft saved successfully.')}><Save size={17} />Save Draft</button>
      <button className="action-create" onClick={() => notify('Visa case created successfully.')}><CircleCheck size={18} />Create Case</button>
    </div>
    {notice && <div className="case-toast"><CircleCheck size={17} />{notice}</div>}
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
  </AppShell>
}

export default VisaCasePage

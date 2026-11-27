import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, Bell, Building2, Camera, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, FileText, GraduationCap, Home,
  Mail, MapPin, Menu, Phone, Plane, Plus, Search, UserRound, Users, X, Zap,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './AddClientPage.css'

const steps = ['Basic Info', 'Contact Details', 'Visa Details', 'Documents & Notes', 'Review & Save']
const nextActionLabels = ['Complete Basic Info', 'Add Contact Details', 'Enter Visa / Case Information', 'Upload Documents & Add Notes', 'Review & Save Client']
const interests = ['Student Visa', 'Work Visa', 'Visit Visa', 'Immigration', 'Other']
const requiredDocuments = [
  { key: 'passport', label: 'Passport Copy', required: true, accept: '.pdf,.jpg,.jpeg,.png', Icon: FileText },
  { key: 'photo', label: 'Photo (Recent)', required: true, accept: '.jpg,.jpeg,.png', Icon: Camera },
  { key: 'education', label: 'Educational Documents', required: false, accept: '.pdf,.jpg,.jpeg,.png', Icon: GraduationCap },
  { key: 'financial', label: 'Financial Documents', required: false, accept: '.pdf,.jpg,.jpeg,.png', Icon: Building2 },
] as const

type ClientForm = {
  clientType: 'Individual' | 'Corporate'
  name: string
  passport: string
  nationality: string
  birthDate: string
  gender: string
  maritalStatus: string
  occupation: string
  branch: string
  phoneCode: string
  phone: string
  whatsappCode: string
  whatsapp: string
  email: string
  alternatePhone: string
  address: string
  city: string
  country: string
  postalCode: string
  interest: string
  destination: string
  intake: string
  leadSource: string
  consultant: string
  priority: string
  status: string
  caseNotes: string
  internalNotes: string
  followUp: boolean
  welcomeEmail: boolean
  consultation: boolean
}

const initialForm: ClientForm = {
  clientType: 'Individual',
  name: '',
  passport: '',
  nationality: '',
  birthDate: '',
  gender: '',
  maritalStatus: '',
  occupation: '',
  branch: '',
  phoneCode: '+44',
  phone: '',
  whatsappCode: '+44',
  whatsapp: '',
  email: '',
  alternatePhone: '',
  address: '',
  city: '',
  country: '',
  postalCode: '',
  interest: 'Student Visa',
  destination: '',
  intake: '',
  leadSource: '',
  consultant: '',
  priority: 'Normal',
  status: 'Active',
  caseNotes: '',
  internalNotes: '',
  followUp: true,
  welcomeEmail: false,
  consultation: false,
}

function AddClientTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search contacts, name, email, phone, company..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function Field({ label, required, children, className = '' }: { label: string; required?: boolean; children: ReactNode; className?: string }) {
  return <label className={`add-client-field${className ? ` ${className}` : ''}`}><span>{label}{required && <b> *</b>}</span>{children}</label>
}

function Select({ label, required, value, options, onChange, className = '' }: { label: string; required?: boolean; value: string; options: string[]; onChange: (value: string) => void; className?: string }) {
  return <Field label={label} required={required} className={className}><span className="add-client-select-wrap"><select required={required} value={value} onChange={event => onChange(event.target.value)}><option value="">Select {label.toLowerCase()}</option>{options.map(option => <option key={option}>{option}</option>)}</select><ChevronDown size={13} /></span></Field>
}

function ClientSection({ id, title, icon: Icon, children }: { id: string; title: string; icon: LucideIcon; children: ReactNode }) {
  return <section id={id} className="add-client-section"><header><Icon size={17} /><h2>{title}</h2></header><div className="add-client-section-body">{children}</div></section>
}

function AddClientPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [documents, setDocuments] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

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

  const updateForm = <K extends keyof ClientForm>(key: K, value: ClientForm[K]) => {
    setForm(current => ({ ...current, [key]: value }))
    setError('')
  }
  const navigateToStep = (nextStep: number) => {
    setStep(nextStep)
    setError('')
    const sectionIds = ['client-information', 'contact-information', 'visa-information', 'documents-notes', 'review-save']
    if (nextStep <= 4) document.getElementById(sectionIds[nextStep - 1])?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  const continueStep = () => {
    const invalidStep = step === 1
      ? !form.name.trim() || !form.passport.trim() || !form.nationality || !form.birthDate || !form.gender || !form.branch
      : step === 2
        ? !form.phone.trim() || !form.email.trim() || !form.address.trim() || !form.city.trim() || !form.country || !form.postalCode.trim()
        : step === 3
          ? !form.destination || !form.intake || !form.leadSource || !form.consultant
          : step === 4
            ? !documents.passport || !documents.photo
            : !form.email.trim() || !form.phone.trim() || !form.destination
    if (invalidStep && step < steps.length) {
      setError(`Complete the required ${steps[step - 1].toLowerCase()} fields before continuing.`)
      if (step === 1) formRef.current?.querySelector<HTMLInputElement>('[name="client-name"]')?.focus()
      return
    }
    if (step === steps.length && invalidStep) {
      setError('Add an email, phone number, and destination country before saving.')
      return
    }
    if (step < steps.length) {
      navigateToStep(step + 1)
      setNotice('')
      return
    }
    setNotice('Client details are complete and ready to save.')
    setError('')
  }
  const saveDraft = () => {
    try {
      window.sessionStorage.setItem('visaerp-client-draft', JSON.stringify({ form, documents, step }))
      setNotice('Draft saved in this browser session.')
      setError('')
    } catch (saveError) {
      setError(saveError instanceof Error ? `Could not save draft: ${saveError.message}` : 'Could not save the draft in this browser.')
    }
  }
  const setDocument = (key: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setDocuments(current => ({ ...current, [key]: file.name }))
      setError('')
    }
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Clients" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<AddClientTopbar onMenuClick={() => setMenuOpen(open => !open)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="add-client-page workspace-page">
      <div className="add-client-breadcrumb"><Home size={13} /><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><a href="/clients">Clients</a><ChevronRight size={12} /><b>Add Client</b></div>
      <header className="add-client-heading">
        <div className="add-client-title"><Users size={26} /><div><h1>Add Client</h1><p>Register a new client in the system and capture complete onboarding details.</p></div></div>
        <a className="add-client-back" href="/clients"><ArrowLeft size={15} />Back to Clients</a>
      </header>

      <nav className="add-client-stepper" aria-label="Client onboarding steps">
        {steps.map((label, index) => {
          const number = index + 1
          return <div key={label} className={`add-client-step${number === step ? ' is-active' : ''}${number < step ? ' is-complete' : ''}`}>
            <button type="button" aria-current={number === step ? 'step' : undefined} onClick={() => navigateToStep(number)}><span>{number < step ? <Check size={13} /> : number}</span><b>{label}</b></button>
            {number < steps.length && <i />}
          </div>
        })}
      </nav>

      <div className="add-client-layout">
        <form ref={formRef} className="add-client-form" noValidate onSubmit={event => { event.preventDefault(); continueStep() }}>
          <ClientSection id="client-information" title="Client Information" icon={UserRound}>
            <div className="add-client-grid add-client-grid--client">
              <fieldset className="add-client-type"><legend>Client Type <b>*</b></legend><label><input type="radio" name="client-type" checked={form.clientType === 'Individual'} onChange={() => updateForm('clientType', 'Individual')} />Individual</label><label><input type="radio" name="client-type" checked={form.clientType === 'Corporate'} onChange={() => updateForm('clientType', 'Corporate')} />Corporate</label></fieldset>
              <Field label="Client Name" required><input name="client-name" required value={form.name} onChange={event => updateForm('name', event.target.value)} placeholder="Enter full name as per passport" /></Field>
              <Field label="Passport / ID Number" required><input required value={form.passport} onChange={event => updateForm('passport', event.target.value)} placeholder="Enter passport or ID number" /></Field>
              <Select label="Nationality" required value={form.nationality} options={['Canada', 'India', 'Australia', 'United Kingdom', 'United States', 'Pakistan', 'Other']} onChange={value => updateForm('nationality', value)} />
              <Field label="Date of Birth" required><input type="date" required value={form.birthDate} onChange={event => updateForm('birthDate', event.target.value)} /></Field>
              <Select label="Gender" required value={form.gender} options={['Female', 'Male', 'Non-binary', 'Prefer not to say']} onChange={value => updateForm('gender', value)} />
              <Select label="Marital Status" value={form.maritalStatus} options={['Single', 'Married', 'Common-law', 'Divorced', 'Widowed']} onChange={value => updateForm('maritalStatus', value)} />
              <Field label="Occupation" className="add-client-span-2"><input value={form.occupation} onChange={event => updateForm('occupation', event.target.value)} placeholder="Enter occupation / profession" /></Field>
              <Select label="Preferred Branch" required value={form.branch} options={['Toronto (HQ)', 'Vancouver', 'Calgary', 'Surrey']} onChange={value => updateForm('branch', value)} className="add-client-span-2" />
            </div>
          </ClientSection>

          <ClientSection id="contact-information" title="Contact Information" icon={Phone}>
            <div className="add-client-grid add-client-grid--contact">
              <Field label="Phone" required><span className="add-client-phone"><select aria-label="Phone country code" value={form.phoneCode} onChange={event => updateForm('phoneCode', event.target.value)}><option>+44</option><option>+1</option><option>+61</option><option>+91</option></select><input required type="tel" value={form.phone} onChange={event => updateForm('phone', event.target.value)} placeholder="7712 345678" /></span></Field>
              <Field label="WhatsApp Number"><span className="add-client-phone"><select aria-label="WhatsApp country code" value={form.whatsappCode} onChange={event => updateForm('whatsappCode', event.target.value)}><option>+44</option><option>+1</option><option>+61</option><option>+91</option></select><input type="tel" value={form.whatsapp} onChange={event => updateForm('whatsapp', event.target.value)} placeholder="7712 345678" /></span></Field>
              <Field label="Email" required><span className="add-client-input-icon"><Mail size={14} /><input type="email" required value={form.email} onChange={event => updateForm('email', event.target.value)} placeholder="Enter email address" /></span></Field>
              <Field label="Alternate Phone"><input type="tel" value={form.alternatePhone} onChange={event => updateForm('alternatePhone', event.target.value)} placeholder="Enter alternate number" /></Field>
              <Field label="Current Address" required className="add-client-span-2"><input required value={form.address} onChange={event => updateForm('address', event.target.value)} placeholder="Enter current address (street, building, etc.)" /></Field>
              <Field label="City" required><input required value={form.city} onChange={event => updateForm('city', event.target.value)} placeholder="Enter city" /></Field>
              <Select label="Country" required value={form.country} options={['Canada', 'India', 'Australia', 'United Kingdom', 'United States', 'Pakistan']} onChange={value => updateForm('country', value)} />
              <Field label="Postal Code" required><input required value={form.postalCode} onChange={event => updateForm('postalCode', event.target.value)} placeholder="Enter postal code" /></Field>
            </div>
          </ClientSection>

          <ClientSection id="visa-information" title="Visa / Case Information" icon={Plane}>
            <div className="add-client-grid add-client-grid--visa">
              <fieldset className="add-client-interests"><legend>Primary Interest <b>*</b></legend>{interests.map(interest => <label key={interest}><input type="radio" name="visa-interest" checked={form.interest === interest} onChange={() => updateForm('interest', interest)} />{interest}</label>)}</fieldset>
              <Select label="Destination Country" required value={form.destination} options={['Canada', 'Australia', 'United Kingdom', 'United States', 'New Zealand']} onChange={value => updateForm('destination', value)} />
              <Select label="Intake / Travel Month" required value={form.intake} options={['January 2027', 'May 2027', 'September 2027', 'December 2027']} onChange={value => updateForm('intake', value)} />
              <Select label="Lead Source" required value={form.leadSource} options={['Website', 'Referral', 'Social Media', 'Partner', 'Event', 'Walk-in']} onChange={value => updateForm('leadSource', value)} />
              <Select label="Assigned Consultant" required value={form.consultant} options={['Sarah Collins', 'Michael Lee', 'Daniel Ahmed', 'James Carter']} onChange={value => updateForm('consultant', value)} />
              <Select label="Priority" required value={form.priority} options={['Normal', 'High', 'Urgent', 'Low']} onChange={value => updateForm('priority', value)} />
              <Select label="Status" required value={form.status} options={['Active', 'Inactive', 'On Hold']} onChange={value => updateForm('status', value)} />
              <Field label="Case Notes" className="add-client-span-2"><input value={form.caseNotes} onChange={event => updateForm('caseNotes', event.target.value)} placeholder="Enter brief case notes (e.g., study program, job role, etc.)" /></Field>
            </div>
          </ClientSection>

          <ClientSection id="documents-notes" title="Documents & Notes" icon={FileText}>
            <div className="add-client-documents-layout">
              <div className="add-client-upload-section"><b>Upload Documents</b><div className="add-client-upload-grid">{requiredDocuments.map(({ key, label, accept, Icon }) => <label className={`add-client-upload${documents[key] ? ' has-file' : ''}`} key={key}><input type="file" accept={accept} onChange={event => setDocument(key, event)} /><Icon size={18} /><b>{label}</b><small>{documents[key] ?? (key === 'photo' ? 'JPG, PNG (Max 5 MB)' : 'PDF, JPG, PNG (Max 10 MB)')}</small><span><Plus size={12} />{documents[key] ? 'Replace' : 'Upload'}</span></label>)}</div></div>
              <div className="add-client-notes"><Field label="Internal Notes"><textarea rows={3} value={form.internalNotes} onChange={event => updateForm('internalNotes', event.target.value)} placeholder="Add internal notes about the client, background, or special requirements..." /></Field><label className="add-client-checkbox"><input type="checkbox" checked={form.followUp} onChange={event => updateForm('followUp', event.target.checked)} />Needs follow-up call</label><label className="add-client-checkbox"><input type="checkbox" checked={form.welcomeEmail} onChange={event => updateForm('welcomeEmail', event.target.checked)} />Send welcome email</label><label className="add-client-checkbox"><input type="checkbox" checked={form.consultation} onChange={event => updateForm('consultation', event.target.checked)} />Create initial consultation task</label></div>
            </div>
          </ClientSection>

          {error && <p className="add-client-error" role="alert">{error}</p>}
          <div className="add-client-actions"><button type="submit" className="add-client-continue"><ArrowRight size={14} />{step === steps.length ? 'Save Client' : 'Save & Continue'}</button><button type="button" className="add-client-draft" onClick={saveDraft}><FileText size={14} />Save Draft</button><a className="add-client-cancel" href="/clients"><X size={14} />Cancel</a></div>
        </form>

        <aside className="add-client-aside">
          <section className="add-client-side-card">
            <header><FileText size={16} /><h2>Onboarding Summary</h2></header>
            <dl>
              <div><dt>Client Type</dt><dd>{form.clientType || '—'}</dd></div>
              <div><dt>Client Name</dt><dd>{form.name || '—'}</dd></div>
              <div><dt>Nationality</dt><dd>{form.nationality || '—'}</dd></div>
              <div><dt>Primary Interest</dt><dd>{form.interest || '—'}</dd></div>
              <div><dt>Destination Country</dt><dd>{form.destination || '—'}</dd></div>
              <div><dt>Status</dt><dd><span className="add-client-active-pill"><i />{form.status}</span></dd></div>
            </dl>
          </section>

          <section className="add-client-side-card">
            <header><FileText size={16} /><h2>Required Documents</h2></header>
            <ul className="add-client-required-docs">{requiredDocuments.map(({ key, label, required }) => <li key={key}><label><input type="checkbox" checked={Boolean(documents[key])} readOnly /><span>{label}</span></label><small className={documents[key] ? 'uploaded' : required ? 'required' : 'conditional'}>{documents[key] ? 'Uploaded' : required ? 'Required' : 'Conditional'}</small></li>)}</ul>
          </section>

          <section className="add-client-side-card add-client-next-actions">
            <header><Zap size={16} /><h2>Next Actions</h2></header>
            <ol>{steps.map((label, index) => <li key={label} className={step === index + 1 ? 'is-current' : index + 1 < step ? 'is-done' : ''}><button onClick={() => navigateToStep(index + 1)}><span>{index + 1 < step ? <Check size={12} /> : index + 1}</span><b>{nextActionLabels[index]}{step === index + 1 ? ' (Current Step)' : ''}</b></button></li>)}</ol>
          </section>

          <section className="add-client-progress-card"><div><b>Step {step} of 5</b></div><div className="add-client-progress-track"><i style={{ width: `${step * 20}%` }} /></div><div><span>Step Progress</span><b>{step * 20}%</b></div></section>
        </aside>
      </div>
      {notice && <div className="add-client-toast" role="status"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => { if (command === 'Search clients') window.location.href = '/clients' }} />
    </div>
  </AppShell>
}

export default AddClientPage

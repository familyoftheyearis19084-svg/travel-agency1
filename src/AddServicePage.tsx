import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  Bell, Building2, CalendarDays, Check, ChevronDown, ChevronRight,
  CircleHelp, FileText, Globe2, Home, Info, Layers3, MapPin, Menu,
  Plane, RotateCcw, Search, Settings, ShieldCheck, Tag, Upload, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import { addSavedService, readSavedServices, type SavedService } from './serviceStorage'
import './ClientPage.css'
import './AddServicePage.css'

type ServiceForm = {
  name: string
  category: SavedService['category']
  shortDescription: string
  detailedDescription: string
  serviceType: SavedService['serviceType']
  active: boolean
  allowDiscount: boolean
  showOnClientPortal: boolean
  basePrice: string
  taxType: SavedService['taxType']
  taxRate: string
  processingTime: string
  validityDays: string
  displayOrder: string
  inclusions: Record<string, boolean>
}

const initialForm: ServiceForm = {
  name: '',
  category: 'Visa',
  shortDescription: '',
  detailedDescription: '',
  serviceType: 'Standard',
  active: true,
  allowDiscount: true,
  showOnClientPortal: true,
  basePrice: '110000',
  taxType: 'Percentage',
  taxRate: '5',
  processingTime: '15–20 Days',
  validityDays: '90',
  displayOrder: '1',
  inclusions: {
    'Visa Processing': true,
    'Document Preparation': true,
    'Application Submission': true,
    'Basic Consultation': true,
    'Travel Insurance': false,
  },
}

const categories: Array<{ value: SavedService['category']; label: string }> = [
  { value: 'Visa', label: 'Visa Services' },
  { value: 'Tour', label: 'Tour Packages' },
  { value: 'Umrah', label: 'Umrah Services' },
  { value: 'Ticket', label: 'Air Ticketing' },
  { value: 'Other', label: 'Other Services' },
]
const inclusionOptions = ['Visa Processing', 'Document Preparation', 'Application Submission', 'Basic Consultation', 'Travel Insurance']

function compressServiceImage(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file)
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      URL.revokeObjectURL(objectUrl)
      const scale = Math.min(1, 600 / image.naturalWidth, 400 / image.naturalHeight)
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
      const context = canvas.getContext('2d')
      if (!context) {
        reject(new Error('Could not process the uploaded service image.'))
        return
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.8))
    }
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Could not read the uploaded service image.'))
    }
    image.src = objectUrl
  })
}

function AddServiceTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar add-service-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search cases, clients, services..." aria-label="Global search" onFocus={onSearchClick} /><kbd>Ctrl + K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ServiceToggle({ title, checked, onChange, icon: Icon }: {
  title: string
  checked: boolean
  onChange: (value: boolean) => void
  icon: typeof ShieldCheck
}) {
  return <div className="add-service-toggle-row"><Icon size={16} /><span>{title}</span><button type="button" role="switch" aria-checked={checked} aria-label={title} className={`add-service-switch${checked ? ' is-on' : ''}`} onClick={() => onChange(!checked)}><i /></button></div>
}

function AddServicePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [form, setForm] = useState<ServiceForm>(initialForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [codeSequence, setCodeSequence] = useState(() => Math.max(24, ...readSavedServices().map(service => service.id)) + 1)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)
  const imageInput = useRef<HTMLInputElement>(null)
  const taxRate = Number(form.taxRate) || 0
  const basePrice = Number(form.basePrice) || 0
  const taxAmount = form.taxType === 'Percentage' ? basePrice * taxRate / 100 : taxRate
  const totalPrice = Math.round(basePrice + taxAmount)

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  const update = <K extends keyof ServiceForm>(key: K, value: ServiceForm[K]) => {
    setForm(current => ({ ...current, [key]: value }))
    setMessage('')
  }

  const selectImage = (file: File | undefined) => {
    if (!file) return
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setMessage('Please choose a JPG or PNG image.')
      setMessageIsError(true)
      if (imageInput.current) imageInput.current.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setMessage('Service image must be 2 MB or smaller.')
      setMessageIsError(true)
      if (imageInput.current) imageInput.current.value = ''
      return
    }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setMessage('')
  }

  const resetForm = () => {
    setForm(initialForm)
    setImageFile(null)
    setImagePreview('')
    if (imageInput.current) imageInput.current.value = ''
    setMessage('Form reset to its defaults.')
    setMessageIsError(false)
  }

  const saveService = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const displayOrder = Number(form.displayOrder)
    const validity = form.validityDays.trim() ? Number(form.validityDays) : null
    if (!Number.isFinite(displayOrder) || displayOrder < 1) {
      setMessage('Display order must be a positive number.')
      setMessageIsError(true)
      return
    }
    if (validity !== null && (!Number.isFinite(validity) || validity < 1)) {
      setMessage('Validity must be a positive number of days.')
      setMessageIsError(true)
      return
    }
    try {
      setSaving(true)
      const imageDataUrl = imageFile ? await compressServiceImage(imageFile) : undefined
      addSavedService({
        name: form.name.trim(),
        category: form.category,
        destination: 'Worldwide',
        shortDescription: form.shortDescription.trim(),
        detailedDescription: form.detailedDescription.trim(),
        code: `SV-${String(codeSequence).padStart(4, '0')}`,
        serviceType: form.serviceType,
        status: form.active ? 'Active' : 'Inactive',
        allowDiscount: form.allowDiscount,
        showOnClientPortal: form.showOnClientPortal,
        basePrice,
        taxType: form.taxType,
        taxRate,
        processingTime: form.processingTime.trim(),
        validityDays: validity,
        displayOrder,
        inclusions: inclusionOptions.filter(inclusion => form.inclusions[inclusion]),
        imageDataUrl,
      })
      setMessage('Service saved. It is now available in Service Packages and Service Rates.')
      setMessageIsError(false)
      setCodeSequence(current => current + 1)
      setForm(initialForm)
      setImageFile(null)
      setImagePreview('')
      if (imageInput.current) imageInput.current.value = ''
    } catch (error) {
      setMessage(error instanceof Error ? `Could not save service: ${error.message}` : 'Could not save service to this browser.')
      setMessageIsError(true)
    } finally {
      setSaving(false)
    }
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Services" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<AddServiceTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="add-service-page workspace-page">
      <nav className="add-service-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Services</span><ChevronRight size={13} /><b>Add Service</b></nav>
      <header className="add-service-heading"><div className="add-service-heading-icon"><Layers3 size={36} /></div><div><h1>Add Service</h1><p>Create a new service and configure pricing, taxes, and availability.</p></div></header>

      <form className="add-service-form" onSubmit={saveService}>
        <div className="add-service-columns">
          <div className="add-service-primary-column">
            <section className="add-service-card add-service-basic">
              <header><Info size={19} /><h2>Basic Information</h2></header>
              <div className="add-service-basic-grid">
                <label>Service Name <b>*</b><input required maxLength={100} value={form.name} onChange={event => update('name', event.target.value)} placeholder="e.g. USA Visit Visa" /></label>
                <label>Service Category <b>*</b><span className="add-service-select-wrap"><select required value={form.category} onChange={event => update('category', event.target.value as SavedService['category'])}>{categories.map(category => <option key={category.value} value={category.value}>{category.label}</option>)}</select><ChevronDown size={15} /></span></label>
                <label>Service Code<span className="add-service-readonly">Auto-generated on save</span><input readOnly value={`SV-${String(codeSequence).padStart(4, '0')}`} /></label>
                <label className="add-service-wide">Short Description<textarea required maxLength={240} rows={2} value={form.shortDescription} onChange={event => update('shortDescription', event.target.value)} placeholder="A short summary of this service..." /></label>
                <label className="add-service-wide">Detailed Description (Optional)<textarea rows={3} value={form.detailedDescription} onChange={event => update('detailedDescription', event.target.value)} placeholder="Describe the service, process, and what clients can expect..." /></label>
              </div>
            </section>

            <section className="add-service-card add-service-pricing">
              <header><Tag size={18} /><h2>Pricing &amp; Tax</h2></header>
              <div className="add-service-pricing-grid">
                <label>Base Price (PKR) <b>*</b><input required type="number" min="0" step="1" value={form.basePrice} onChange={event => update('basePrice', event.target.value)} /></label>
                <label>Tax Type<span className="add-service-select-wrap"><select value={form.taxType} onChange={event => update('taxType', event.target.value as SavedService['taxType'])}><option>Percentage</option><option>Fixed</option></select><ChevronDown size={15} /></span></label>
                <label>Tax ({form.taxType === 'Percentage' ? '%' : 'PKR'})<input type="number" min="0" max={form.taxType === 'Percentage' ? 100 : undefined} step="0.1" value={form.taxRate} onChange={event => update('taxRate', event.target.value)} /></label>
                <label>Total Price (PKR)<output>{totalPrice.toLocaleString('en-US')}</output></label>
              </div>
              <p className="add-service-price-hint"><Info size={15} />Total Price = Base Price + {form.taxType === 'Percentage' ? `Tax (${taxRate}%)` : `Tax (PKR ${taxRate.toLocaleString('en-US')})`}</p>
            </section>

            <section className="add-service-card add-service-processing">
              <header><CalendarDays size={18} /><h2>Processing &amp; Validity</h2></header>
              <div className="add-service-processing-grid">
                <label>Processing Time <b>*</b><span><CalendarDays size={15} /><input required value={form.processingTime} onChange={event => update('processingTime', event.target.value)} placeholder="e.g. 15–20 Days" /></span></label>
                <label>Validity (Optional)<span><CalendarDays size={15} /><input type="number" min="1" value={form.validityDays} onChange={event => update('validityDays', event.target.value)} placeholder="Days" /></span></label>
                <label>Display Order<input type="number" min="1" value={form.displayOrder} onChange={event => update('displayOrder', event.target.value)} /></label>
              </div>
            </section>
          </div>

          <div className="add-service-side-column">
            <section className="add-service-card add-service-settings">
              <header><Settings size={18} /><h2>Service Settings</h2></header>
              <div className="add-service-type">
                <b>Service Type <i>*</i></b>
                {(['Standard', 'Package', 'Variable'] as const).map(type => <label key={type}><input type="radio" name="service-type" value={type} checked={form.serviceType === type} onChange={() => update('serviceType', type)} /><span />{type}</label>)}
              </div>
              <ServiceToggle title="Active (Available for booking)" checked={form.active} onChange={value => update('active', value)} icon={ShieldCheck} />
              <ServiceToggle title="Allow Discount" checked={form.allowDiscount} onChange={value => update('allowDiscount', value)} icon={Tag} />
              <ServiceToggle title="Show on Client Portal" checked={form.showOnClientPortal} onChange={value => update('showOnClientPortal', value)} icon={Globe2} />
            </section>

            <section className="add-service-card add-service-inclusions">
              <header><Layers3 size={18} /><h2>Service Includes</h2></header>
              <div>{inclusionOptions.map(inclusion => <label key={inclusion}><input type="checkbox" checked={form.inclusions[inclusion]} onChange={() => update('inclusions', { ...form.inclusions, [inclusion]: !form.inclusions[inclusion] })} /><span>{inclusion}</span>{inclusion === 'Travel Insurance' && <small>(Optional)</small>}</label>)}</div>
            </section>

            <section className="add-service-card add-service-image">
              <header><Upload size={18} /><h2>Service Image</h2></header>
              <div className="add-service-image-row">
                <div className="add-service-image-preview">{imagePreview ? <><img src={imagePreview} alt={`Preview of ${imageFile?.name ?? 'service image'}`} /><button type="button" aria-label="Remove service image" onClick={() => { setImageFile(null); setImagePreview(''); if (imageInput.current) imageInput.current.value = '' }}><X size={12} /></button></> : <span><Plane size={35} /><FileText size={23} /></span>}</div>
                <label className="add-service-image-upload"><Upload size={19} /><b>Upload Service Image</b><small>JPG, PNG (Max 2 MB)</small><input ref={imageInput} type="file" accept="image/png,image/jpeg" onChange={event => selectImage(event.currentTarget.files?.[0])} /></label>
              </div>
            </section>
          </div>
        </div>

        <footer className="add-service-footer">
          <a className="add-service-back" href="/services/packages"><ChevronRight size={15} />Back to Services</a>
          <div>{message && <span className={`add-service-message${messageIsError ? ' is-error' : ''}`} role="status">{message}</span>}<button type="button" className="add-service-reset" onClick={resetForm} disabled={saving}><RotateCcw size={14} />Reset</button><button type="submit" className="add-service-save" disabled={saving}><Check size={16} />{saving ? 'Saving...' : 'Save Service'}</button></div>
        </footer>
      </form>
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
    </main>
  </AppShell>
}

export default AddServicePage

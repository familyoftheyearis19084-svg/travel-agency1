import { useMemo, useRef, useState, type FormEvent } from 'react'
import {
  Bell, Building2, CalendarDays, Check, ChevronDown, ChevronRight,
  CircleHelp, Clock3, Coins, Download, FileText, Filter, Globe2, Home,
  Layers3, MapPin, Menu, Pencil, Percent, Plane, Plus, Search, Settings,
  ShieldCheck, Tag, Upload, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import { readSavedServices, updateSavedService } from './serviceStorage'
import './ClientPage.css'
import './GeneralSettingsPage.css'
import './ServiceRatesPage.css'

type RateTab = 'Rate Configuration' | 'Taxes' | 'Discounts & Offers' | 'Branch Rates' | 'Rate History'
type RateService = {
  id: number
  name: string
  category: string
  basePrice: number
  taxType: 'Percentage' | 'Fixed'
  taxRate: number
  active: boolean
  allowDiscount: boolean
  showOnPortal: boolean
  currency: string
  branches: string[]
  branchRates: Record<string, number>
  inclusions: Record<string, boolean>
  discountPercent: number
  rateType: string
}
type RateHistoryEntry = { serviceId: number; date: string; user: string; change: string; amount: number }

const branchNames = ['Head Office', 'Sahiwal Branch', 'Lahore Branch', 'Islamabad Branch']
const inclusionOptions = ['Visa Processing', 'Document Preparation', 'Application Submission', 'Travel Insurance', 'Basic Consultation']
const serviceSeed: Array<[string, string, number, number, boolean, number]> = [
  ['USA Visit Visa', 'Visa Service', 110000, 5, true, 10],
  ['Schengen Visa', 'Visa Service', 135000, 5, true, 5],
  ['UK Visit Visa', 'Visa Service', 95000, 5, true, 5],
  ['Turkey Tour Package', 'Tour Package', 395000, 10, true, 10],
  ['Umrah Package', 'Religious Service', 285000, 0, true, 8],
  ['Document Attestation', 'Other Service', 18000, 5, true, 0],
  ['Canada Study Visa', 'Visa Service', 125000, 5, true, 0],
  ['UAE Visit Visa', 'Visa Service', 72000, 5, true, 0],
  ['Australia Work Visa', 'Visa Service', 145000, 5, true, 0],
  ['Japan Tourist Visa', 'Visa Service', 88000, 5, true, 0],
  ['Saudi Family Visit', 'Visa Service', 84000, 0, true, 0],
  ['Travel Insurance', 'Travel Service', 18000, 5, true, 0],
  ['Flight Booking', 'Travel Service', 28000, 5, true, 0],
  ['Hotel Reservation', 'Travel Service', 25000, 5, true, 0],
  ['USA Study Visa', 'Visa Service', 118000, 5, true, 0],
  ['Canada Work Permit', 'Visa Service', 132000, 5, true, 0],
  ['Germany Job Seeker', 'Visa Service', 142000, 5, true, 0],
  ['France Visit Visa', 'Visa Service', 99000, 5, true, 0],
  ['Qatar Visit Visa', 'Visa Service', 68000, 0, true, 0],
  ['Malaysia E-Visa', 'Visa Service', 42000, 5, true, 0],
  ['Singapore Visit Visa', 'Visa Service', 75000, 5, true, 0],
  ['Biometrics Assistance', 'Other Service', 12000, 0, true, 0],
  ['Visa Consultation', 'Consultation', 8000, 0, true, 0],
  ['Travel Itinerary', 'Travel Service', 5000, 0, false, 0],
]

const initialServices: RateService[] = [
  ...serviceSeed.map(([name, category, basePrice, taxRate, active, discountPercent], index) => ({
  id: index + 1,
  name,
  category,
  basePrice,
  taxType: 'Percentage' as const,
  taxRate,
  active,
  allowDiscount: true,
  showOnPortal: true,
  currency: 'PKR',
  branches: ['Head Office', 'Sahiwal Branch', 'Lahore Branch', 'Islamabad Branch'],
  branchRates: {
    'Head Office': basePrice,
    'Sahiwal Branch': Math.round(basePrice * 1.02),
    'Lahore Branch': Math.round(basePrice * 1.05),
    'Islamabad Branch': Math.round(basePrice * 1.03),
  },
  inclusions: Object.fromEntries(inclusionOptions.map((item, inclusionIndex) => [item, inclusionIndex !== 3])),
  discountPercent,
  rateType: 'Standard',
  })),
  ...readSavedServices().map(service => ({
  id: service.id,
  name: service.name,
  category: service.category === 'Visa' ? 'Visa Service' : service.category === 'Tour' ? 'Tour Package' : service.category === 'Umrah' ? 'Religious Service' : service.category === 'Ticket' ? 'Travel Service' : 'Other Service',
  basePrice: service.basePrice,
  taxType: service.taxType,
  taxRate: service.taxRate,
  active: service.status === 'Active',
  allowDiscount: service.allowDiscount,
  showOnPortal: service.showOnClientPortal,
  currency: 'PKR',
  branches: [...branchNames],
  branchRates: Object.fromEntries(branchNames.map(branch => [branch, service.basePrice])),
  inclusions: Object.fromEntries(inclusionOptions.map(inclusion => [inclusion, service.inclusions.includes(inclusion)])),
  discountPercent: 0,
  rateType: service.serviceType,
  })),
]

const initialHistory: RateHistoryEntry[] = [
  { serviceId: 1, date: 'Nov 27, 2026, 10:24 AM', user: 'James Carter', change: 'Base rate updated', amount: 110000 },
  { serviceId: 1, date: 'Nov 25, 2026, 03:15 PM', user: 'James Carter', change: 'Tax rule applied', amount: 110000 },
  { serviceId: 1, date: 'Nov 18, 2026, 09:42 AM', user: 'Sarah Ahmed', change: 'Service rate created', amount: 105000 },
]

const currencyNames: Record<string, string> = {
  PKR: 'PKR (Pakistani Rupee)',
  USD: 'USD (US Dollar)',
  EUR: 'EUR (Euro)',
  GBP: 'GBP (British Pound)',
}

function RatesTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar service-rates-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search services, rates, clients..." aria-label="Global service search" onFocus={onSearchClick} /><kbd>Ctrl + K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ServiceRateDialog({ service, mode, onClose, onSave }: {
  service: RateService | null
  mode: 'service' | 'rate' | 'edit'
  onClose: () => void
  onSave: (name: string, category: string, basePrice: number) => void
}) {
  const [name, setName] = useState(service?.name ?? '')
  const [category, setCategory] = useState(service?.category ?? 'Visa Service')
  const [basePrice, setBasePrice] = useState(String(service?.basePrice ?? ''))
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave(name.trim(), category, Number(basePrice))
  }
  return <div className="rate-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section className="rate-dialog" role="dialog" aria-modal="true" aria-labelledby="rate-dialog-title">
      <header><div><Coins size={18} /><h2 id="rate-dialog-title">{mode === 'edit' ? 'Edit Service' : mode === 'service' ? 'Add Service' : 'Add Service Rate'}</h2></div><button type="button" aria-label="Close dialog" onClick={onClose}><X size={17} /></button></header>
      <form onSubmit={submit}>
        <label>Service name<input required autoFocus value={name} onChange={event => setName(event.target.value)} placeholder="e.g. USA Visit Visa" /></label>
        <div className="rate-dialog-row">
          <label>Service type<select value={category} onChange={event => setCategory(event.target.value)}>{['Visa Service', 'Tour Package', 'Religious Service', 'Travel Service', 'Other Service', 'Consultation'].map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Base price (PKR)<input required type="number" min="0" step="1" value={basePrice} onChange={event => setBasePrice(event.target.value)} placeholder="0" /></label>
        </div>
        <footer><button type="button" className="rate-secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="rate-primary-button"><Check size={14} />{mode === 'edit' ? 'Save Service' : mode === 'service' ? 'Add Service' : 'Add Service Rate'}</button></footer>
      </form>
    </section>
  </div>
}

function parseCsvRow(row: string): string[] {
  const values: string[] = []
  let value = ''
  let quoted = false
  for (let index = 0; index < row.length; index += 1) {
    const character = row[index]
    if (character === '"' && quoted && row[index + 1] === '"') {
      value += '"'
      index += 1
    } else if (character === '"') {
      quoted = !quoted
    } else if (character === ',' && !quoted) {
      values.push(value.trim())
      value = ''
    } else {
      value += character
    }
  }
  values.push(value.trim())
  return values
}

function ServiceRatesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [services, setServices] = useState(initialServices)
  const [selectedId, setSelectedId] = useState(1)
  const [draft, setDraft] = useState<RateService>(initialServices[0])
  const [activeTab, setActiveTab] = useState<RateTab>('Rate Configuration')
  const [search, setSearch] = useState('')
  const [activeOnly, setActiveOnly] = useState(false)
  const [history, setHistory] = useState(initialHistory)
  const [dialogService, setDialogService] = useState<RateService | null | undefined>(undefined)
  const [dialogMode, setDialogMode] = useState<'service' | 'rate' | 'edit'>('rate')
  const [message, setMessage] = useState('')
  const importInput = useRef<HTMLInputElement>(null)

  const selectedService = services.find(service => service.id === selectedId)
  const filteredServices = useMemo(() => services.filter(service =>
    (!activeOnly || service.active)
    && service.name.toLowerCase().includes(search.trim().toLowerCase()),
  ), [activeOnly, search, services])
  const activeRates = services.filter(service => service.active).length
  const discountCount = services.filter(service => service.discountPercent > 0).length
  const taxRuleCount = new Set(services.map(service => service.taxRate)).size
  const totalPrice = Math.round(draft.taxType === 'Percentage' ? draft.basePrice * (1 + draft.taxRate / 100) : draft.basePrice + draft.taxRate)
  const serviceHistory = history.filter(entry => entry.serviceId === selectedId)

  const updateDraft = <K extends keyof RateService>(key: K, value: RateService[K]) => {
    setDraft(current => ({ ...current, [key]: value }))
    setMessage('')
  }

  const selectService = (service: RateService) => {
    setSelectedId(service.id)
    setDraft(service)
    setActiveTab('Rate Configuration')
    setMessage('')
  }

  const saveDraft = () => {
    if (selectedId > 24) {
      try {
        updateSavedService(selectedId, {
          basePrice: draft.basePrice,
          taxType: draft.taxType,
          taxRate: draft.taxRate,
          status: draft.active ? 'Active' : 'Inactive',
          allowDiscount: draft.allowDiscount,
          showOnClientPortal: draft.showOnPortal,
          inclusions: inclusionOptions.filter(inclusion => draft.inclusions[inclusion]),
        })
      } catch (error) {
        setMessage(error instanceof Error ? `Could not save rate changes: ${error.message}` : 'Could not save service rate changes.')
        return
      }
    }
    setServices(current => current.map(service => service.id === selectedId ? draft : service))
    const entry: RateHistoryEntry = {
      serviceId: selectedId,
      date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
      user: 'James Carter',
      change: 'Rate configuration saved',
      amount: draft.basePrice,
    }
    setHistory(current => [entry, ...current])
    setMessage(`${draft.name} rate changes saved.`)
  }

  const cancelDraft = () => {
    if (!selectedService) return
    setDraft(selectedService)
    setMessage('Unsaved changes were discarded.')
  }

  const saveDialogService = (name: string, category: string, basePrice: number) => {
    if (dialogService) {
      const updated = { ...dialogService, name, category, basePrice, branchRates: Object.fromEntries(Object.entries(dialogService.branchRates).map(([branch, rate]) => [branch, branch === 'Head Office' ? basePrice : Math.round(rate * basePrice / Math.max(dialogService.basePrice, 1))])) }
      setServices(current => current.map(service => service.id === updated.id ? updated : service))
      if (updated.id === selectedId) setDraft(updated)
      setMessage(`${name} service updated.`)
    } else {
      const id = Math.max(0, ...services.map(service => service.id)) + 1
      const created: RateService = {
        ...initialServices[0],
        id,
        name,
        category,
        basePrice,
        taxType: 'Percentage',
        taxRate: 5,
        active: true,
        discountPercent: 0,
        branches: [...branchNames],
        branchRates: Object.fromEntries(branchNames.map(branch => [branch, basePrice])),
      }
      setServices(current => [created, ...current])
      setSelectedId(id)
      setDraft(created)
      setActiveTab('Rate Configuration')
      setMessage(`${name} service rate added.`)
    }
    setDialogService(undefined)
  }

  const exportRates = () => {
    const rows = [
      ['Service', 'Category', 'Base Price (PKR)', 'Tax (%)', 'Status'],
      ...services.map(service => [service.name, service.category, String(service.basePrice), String(service.taxRate), service.active ? 'Active' : 'Inactive']),
    ]
    const csv = rows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'service-rates.csv'
    anchor.click()
    URL.revokeObjectURL(url)
    setMessage('Service rates exported as CSV.')
  }

  const importRates = async (file: File | undefined) => {
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setMessage('Choose a CSV file to import service rates.')
      if (importInput.current) importInput.current.value = ''
      return
    }
    const lines = (await file.text()).split(/\r?\n/).filter(line => line.trim())
    const header = parseCsvRow(lines[0]?.replace(/^\uFEFF/, '') ?? '').map(value => value.trim().toLowerCase())
    const serviceIndex = header.indexOf('service')
    const priceIndex = header.indexOf('base price (pkr)')
    const taxIndex = header.indexOf('tax (%)')
    if (serviceIndex < 0 || priceIndex < 0 || taxIndex < 0) {
      setMessage('CSV must include Service, Base Price (PKR), and Tax (%) columns.')
      if (importInput.current) importInput.current.value = ''
      return
    }
    const imported = lines.slice(1).map(parseCsvRow).map(row => ({
      name: row[serviceIndex],
      basePrice: Number(row[priceIndex]),
      taxRate: Number(row[taxIndex]),
    })).filter(row => row.name && Number.isFinite(row.basePrice) && row.basePrice >= 0 && Number.isFinite(row.taxRate) && row.taxRate >= 0)
    if (!imported.length) {
      setMessage('The CSV has no valid service rate rows.')
      if (importInput.current) importInput.current.value = ''
      return
    }
    let updatedCount = 0
    setServices(current => current.map(service => {
      const row = imported.find(item => item.name.toLowerCase() === service.name.toLowerCase())
      if (!row) return service
      updatedCount += 1
      return { ...service, basePrice: row.basePrice, taxRate: row.taxRate }
    }))
    const selectedImport = imported.find(item => item.name.toLowerCase() === draft.name.toLowerCase())
    if (selectedImport) setDraft(current => ({ ...current, basePrice: selectedImport.basePrice, taxRate: selectedImport.taxRate }))
    setMessage(`${updatedCount} existing service rate${updatedCount === 1 ? '' : 's'} imported from CSV.`)
    if (importInput.current) importInput.current.value = ''
  }

  const applyOffer = (percent: number) => {
    setDraft(current => ({ ...current, discountPercent: percent, allowDiscount: true }))
    setMessage(`${percent}% discount applied to ${draft.name}.`)
  }

  const toggleBranch = (branch: string) => {
    const enabled = draft.branches.includes(branch)
    updateDraft('branches', enabled ? draft.branches.filter(item => item !== branch) : [...draft.branches, branch])
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Services" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<RatesTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="general-settings-page service-rates-page workspace-page">
      <nav className="settings-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Services</span><ChevronRight size={13} /><b>Service Rates</b></nav>
      <div className="rate-page-heading"><div className="settings-heading"><div className="settings-heading-icon"><Coins size={34} /></div><div><h1>Service Rates</h1><p>Manage pricing for all services with taxes, discounts, and branch-specific rates.</p></div></div><div className="rate-page-actions"><input ref={importInput} type="file" accept=".csv,text/csv" className="rate-import-input" aria-label="Import rates CSV" onChange={event => { void importRates(event.currentTarget.files?.[0]) }} /><button type="button" className="rate-secondary-button" onClick={() => importInput.current?.click()}><Upload size={15} />Import Rates</button><button type="button" className="rate-secondary-button" onClick={exportRates}><Download size={15} />Export</button><button type="button" className="rate-primary-button" onClick={() => { setDialogMode('rate'); setDialogService(null) }}><Plus size={16} />Add Service Rate</button></div></div>

      <div className="rate-stats">
        <article className="rate-stat rate-stat--red"><span><Layers3 size={21} /></span><div><small>Total Services</small><b>{services.length}</b></div></article>
        <article className="rate-stat rate-stat--green"><span><Tag size={21} /></span><div><small>Active Rates</small><b>{activeRates}</b></div></article>
        <article className="rate-stat rate-stat--amber"><span><Percent size={21} /></span><div><small>Discounts</small><b>{discountCount}</b></div></article>
        <article className="rate-stat rate-stat--purple"><span><ShieldCheck size={21} /></span><div><small>Tax Rules</small><b>{taxRuleCount}</b></div></article>
      </div>

      <div className="rate-workspace">
        <aside className="rate-service-list-card">
          <header><div><Layers3 size={18} /><h2>Services</h2></div><button type="button" className="rate-add-service" onClick={() => { setDialogMode('service'); setDialogService(null) }}><Plus size={14} />Add Service</button></header>
          <div className="rate-service-tools"><label><Search size={15} /><input aria-label="Search services" placeholder="Search service..." value={search} onChange={event => setSearch(event.target.value)} /></label><button type="button" aria-label={activeOnly ? 'Show all services' : 'Show active services'} className={activeOnly ? 'is-filter-active' : ''} onClick={() => setActiveOnly(value => !value)}><Filter size={15} /></button></div>
          <div className="rate-service-list">{filteredServices.map(service => <button type="button" key={service.id} className={`rate-service-item${selectedId === service.id ? ' is-selected' : ''}`} onClick={() => selectService(service)}>
            <span className={`rate-service-icon rate-service-icon--${service.category.toLowerCase().split(' ')[0]}`}>{service.category.includes('Visa') ? <Plane size={19} /> : service.category.includes('Tour') ? <Globe2 size={19} /> : service.category.includes('Religious') ? <Building2 size={19} /> : <FileText size={19} />}</span>
            <span><b>{service.name}</b><small>{service.category}</small></span><ChevronRight size={16} />
          </button>)}
          {!filteredServices.length && <p className="rate-empty-services">No services match your search.</p>}</div>
          <button type="button" className="rate-add-service-bottom" onClick={() => { setDialogMode('service'); setDialogService(null) }}><Plus size={14} />Add Service</button>
        </aside>

        <section className="rate-detail-panel">
          {selectedService ? <>
            <header className="rate-detail-heading"><div className="rate-service-icon rate-service-icon--large"><Plane size={21} /></div><div><h2>{draft.name}</h2><small>{draft.category}</small></div><span className={`rate-active-pill${draft.active ? '' : ' is-inactive'}`}>{draft.active ? 'Active' : 'Inactive'}</span><button type="button" className="rate-edit-service" onClick={() => { setDialogMode('edit'); setDialogService(draft) }}><Pencil size={14} />Edit Service</button></header>
            <div className="rate-tabs" role="tablist" aria-label="Service rate sections">
              {(['Rate Configuration', 'Taxes', 'Discounts & Offers', 'Branch Rates', 'Rate History'] as RateTab[]).map((tab, index) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'is-active' : ''} key={tab} onClick={() => setActiveTab(tab)}>{index === 0 ? <Layers3 size={15} /> : index === 1 ? <Percent size={15} /> : index === 2 ? <Tag size={15} /> : index === 3 ? <CalendarDays size={15} /> : <Clock3 size={15} />}{tab}</button>)}
            </div>

            {activeTab === 'Rate Configuration' && <div className="rate-tab-content">
              <section className="rate-subsection">
                <h3><Coins size={17} />Rate Details</h3>
                <div className="rate-fields">
                  <label>Rate Type <b>*</b><span className="rate-input-select"><select value={draft.rateType} onChange={event => updateDraft('rateType', event.target.value)}>{['Standard', 'Premium', 'Custom'].map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={14} /></span></label>
                  <label>Base Price ({draft.currency}) <b>*</b><input type="number" min="0" value={draft.basePrice} onChange={event => updateDraft('basePrice', Number(event.target.value))} /></label>
                  <label>Tax ({draft.taxType === 'Percentage' ? '%' : draft.currency})<input type="number" min="0" max={draft.taxType === 'Percentage' ? 100 : undefined} step="0.1" value={draft.taxRate} onChange={event => updateDraft('taxRate', Number(event.target.value))} /></label>
                  <label>Total Price ({draft.currency})<output>{currencyNames[draft.currency].split(' ')[0]} {totalPrice.toLocaleString('en-US')}</output></label>
                </div>
              </section>
              <div className="rate-config-grid">
                <section className="rate-subsection rate-inclusions"><h3><FileText size={17} />Rate Includes</h3>{inclusionOptions.map(inclusion => <label key={inclusion}><input type="checkbox" checked={draft.inclusions[inclusion] ?? false} onChange={() => updateDraft('inclusions', { ...draft.inclusions, [inclusion]: !draft.inclusions[inclusion] })} /><span>{inclusion}</span></label>)}</section>
                <section className="rate-subsection rate-settings"><h3><Settings size={17} />Rate Settings</h3><RateToggle title="Active" checked={draft.active} onChange={value => updateDraft('active', value)} /><RateToggle title="Allow Discount" checked={draft.allowDiscount} onChange={value => updateDraft('allowDiscount', value)} /><RateToggle title="Show on Client Portal" checked={draft.showOnPortal} onChange={value => updateDraft('showOnPortal', value)} /></section>
                <section className="rate-subsection rate-defaults"><h3><Globe2 size={17} />Rate Defaults</h3><label>Default Currency<select value={draft.currency} onChange={event => updateDraft('currency', event.target.value)}>{Object.entries(currencyNames).map(([currency, name]) => <option key={currency} value={currency}>{name}</option>)}</select></label><label>Applicable Branches<select value={draft.branches.length === branchNames.length ? 'All Branches' : draft.branches.join(', ') || 'No Branches'} onChange={event => updateDraft('branches', event.target.value === 'All Branches' ? [...branchNames] : event.target.value === 'No Branches' ? [] : event.target.value.split(', '))}><option>All Branches</option><option>Sahiwal Branch</option><option>Lahore Branch</option><option>Islamabad Branch</option><option>No Branches</option></select></label></section>
              </div>
            </div>}

            {activeTab === 'Taxes' && <div className="rate-tab-content"><section className="rate-subsection rate-tax-rules"><h3><Percent size={17} />Tax Rules</h3><p>Choose the tax rate applied to this service. The total price updates automatically.</p><label className="rate-custom-tax">Tax type<select value={draft.taxType} onChange={event => updateDraft('taxType', event.target.value as RateService['taxType'])}><option>Percentage</option><option>Fixed</option></select></label><div className="rate-tax-list">{[{ name: 'Standard Service Tax', value: 5, detail: 'Visa processing and consultancy' }, { name: 'Travel & Tour Tax', value: 10, detail: 'Tour packages and travel services' }, { name: 'Tax Exempt', value: 0, detail: 'Exempt services and government fees' }].map(rule => <button type="button" key={rule.name} className={draft.taxType === 'Percentage' && draft.taxRate === rule.value ? 'is-selected' : ''} onClick={() => { updateDraft('taxType', 'Percentage'); updateDraft('taxRate', rule.value) }}><span><b>{rule.name}</b><small>{rule.detail}</small></span><strong>{rule.value}%</strong>{draft.taxType === 'Percentage' && draft.taxRate === rule.value && <Check size={16} />}</button>)}</div><label className="rate-custom-tax">Custom tax amount ({draft.taxType === 'Percentage' ? '%' : draft.currency})<input type="number" min="0" max={draft.taxType === 'Percentage' ? 100 : undefined} step="0.1" value={draft.taxRate} onChange={event => updateDraft('taxRate', Number(event.target.value))} /></label></section></div>}

            {activeTab === 'Discounts & Offers' && <div className="rate-tab-content"><section className="rate-subsection rate-offers"><h3><Tag size={17} />Discounts &amp; Offers</h3><RateToggle title="Allow discounts for this service" checked={draft.allowDiscount} onChange={value => updateDraft('allowDiscount', value)} /><div className="rate-offer-grid">{[{ title: 'Seasonal Offer', percent: 10, note: 'Limited-time customer offer' }, { title: 'Returning Client', percent: 5, note: 'Reward returning customers' }, { title: 'Family Package', percent: 15, note: 'Discount for family applications' }].map(offer => <article key={offer.title}><span className="rate-offer-icon"><Percent size={17} /></span><div><b>{offer.title}</b><small>{offer.note}</small></div><strong>{offer.percent}%</strong><button type="button" className={draft.discountPercent === offer.percent ? 'is-applied' : ''} disabled={!draft.allowDiscount} onClick={() => applyOffer(offer.percent)}>{draft.discountPercent === offer.percent ? 'Applied' : 'Apply'}</button></article>)}</div><label className="rate-custom-tax">Custom discount (%)<input type="number" min="0" max="100" value={draft.discountPercent} onChange={event => updateDraft('discountPercent', Number(event.target.value))} /></label></section></div>}

            {activeTab === 'Branch Rates' && <div className="rate-tab-content"><section className="rate-subsection rate-branch-rates"><h3><MapPin size={17} />Branch-specific Rates</h3><p>Set a separate base price for each branch. Branch rates override the default base price.</p><div className="rate-branch-list">{branchNames.map(branch => <label key={branch}><span><b>{branch}</b><small>{draft.branches.includes(branch) ? 'Available at this branch' : 'Not available'}</small></span><input type="number" min="0" disabled={!draft.branches.includes(branch)} value={draft.branchRates[branch] ?? draft.basePrice} onChange={event => updateDraft('branchRates', { ...draft.branchRates, [branch]: Number(event.target.value) })} /><span>{draft.currency}</span><input type="checkbox" aria-label={`Enable ${branch}`} checked={draft.branches.includes(branch)} onChange={() => toggleBranch(branch)} /></label>)}</div></section></div>}

            {activeTab === 'Rate History' && <div className="rate-tab-content"><section className="rate-subsection rate-history"><h3><Clock3 size={17} />Rate History</h3><p>Review recent pricing updates for {draft.name}.</p><div className="rate-history-scroll"><table><thead><tr><th>Date &amp; Time</th><th>Changed By</th><th>Update</th><th>Base Price</th></tr></thead><tbody>{serviceHistory.length ? serviceHistory.map((entry, index) => <tr key={`${entry.date}-${index}`}><td>{entry.date}</td><td>{entry.user}</td><td>{entry.change}</td><td>{draft.currency} {entry.amount.toLocaleString('en-US')}</td></tr>) : <tr><td colSpan={4}>No rate changes recorded yet.</td></tr>}</tbody></table></div></section></div>}

            <footer className="rate-save-footer"><span><ShieldCheck size={15} />Last updated: {history.find(entry => entry.serviceId === selectedId)?.date ?? 'Not saved yet'} by {history.find(entry => entry.serviceId === selectedId)?.user ?? 'James Carter'}</span><div><button type="button" className="rate-secondary-button" onClick={cancelDraft}>Cancel</button><button type="button" className="rate-primary-button" onClick={saveDraft}><Check size={15} />Save Changes</button></div></footer>
          </> : <div className="rate-no-selection">Select a service to manage its rate.</div>}
        </section>
      </div>
      {message && <div className="rate-feedback" role="status"><Check size={15} /><span>{message}</span><button type="button" aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
      {dialogService !== undefined && <ServiceRateDialog service={dialogService} mode={dialogMode} onClose={() => setDialogService(undefined)} onSave={saveDialogService} />}
    </main>
  </AppShell>
}

function RateToggle({ title, checked, onChange }: { title: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <div className="rate-toggle-row"><span>{title}</span><button type="button" role="switch" aria-checked={checked} aria-label={title} className={`rate-switch${checked ? ' is-on' : ''}`} onClick={() => onChange(!checked)}><i /></button></div>
}

export default ServiceRatesPage

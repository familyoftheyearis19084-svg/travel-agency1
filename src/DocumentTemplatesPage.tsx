import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  Bell, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, ClipboardCheck, Copy, FileCheck2, FileText, History, Home,
  Layers3, MapPin, Menu, MoreHorizontal, Pencil, Plane, Plus, Search, ShieldCheck,
  Trash2, Upload, Users, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './DocumentTemplatesPage.css'

type Requirement = 'Required' | 'Optional'
type TemplateItem = { name: string; type: string; requirement: Requirement }
type DocumentTemplate = {
  id: string
  name: string
  subtitle: string
  tripType: string
  category: string
  description: string
  active: boolean
  assignedCases: number
  version: string
  items: TemplateItem[]
}

const umrahItems: TemplateItem[] = [
  { name: 'Passport Copy (Front & Back)', type: 'Passport', requirement: 'Required' },
  { name: 'CNIC / National ID', type: 'Identity', requirement: 'Required' },
  { name: 'Passport Size Photograph (Recent)', type: 'Photo', requirement: 'Required' },
  { name: 'Umrah Visa Copy', type: 'Visa', requirement: 'Required' },
  { name: 'Travel Insurance', type: 'Insurance', requirement: 'Optional' },
  { name: 'Return Flight Ticket', type: 'Flight', requirement: 'Required' },
  { name: 'Hotel Reservation / Voucher', type: 'Hotel', requirement: 'Required' },
  { name: 'Vaccination Certificate', type: 'Medical', requirement: 'Required' },
  { name: 'Proof of Accommodation', type: 'Hotel', requirement: 'Optional' },
  { name: 'Emergency Contact Form', type: 'Application', requirement: 'Required' },
]

const initialTemplates: DocumentTemplate[] = [
  { id: 'TPL-01', name: 'Umrah Package Checklist', subtitle: 'Religious Travel (Umrah)', tripType: 'Umrah', category: 'Religious Travel', description: 'Required documents for Umrah package booking and processing.', active: true, assignedCases: 36, version: '2.4', items: umrahItems },
  { id: 'TPL-02', name: 'Visit Visa Checklist', subtitle: 'Tourist / Visit Visa', tripType: 'Visit Visa', category: 'Visa Services', description: 'Documents needed for visitor and tourist visa applications.', active: true, assignedCases: 24, version: '1.8', items: umrahItems.slice(0, 8).map((item, index) => ({ ...item, name: ['Passport Copy', 'Visa Application Form', 'Travel Insurance', 'Bank Statement', 'Travel History', 'Hotel Reservation', 'Flight Itinerary', 'Passport Photograph'][index] })) },
  { id: 'TPL-03', name: 'Tour Package Checklist', subtitle: 'Group & Individual Tours', tripType: 'Tour Package', category: 'Tour Packages', description: 'Travel documents required for domestic and international tours.', active: true, assignedCases: 18, version: '1.5', items: umrahItems.slice(0, 8) },
  { id: 'TPL-04', name: 'Hajj Package Checklist', subtitle: 'Religious Travel (Hajj)', tripType: 'Hajj', category: 'Religious Travel', description: 'Required documentation for Hajj package registration.', active: true, assignedCases: 14, version: '3.1', items: umrahItems },
  { id: 'TPL-05', name: 'Schengen Visa Checklist', subtitle: 'Europe (Schengen)', tripType: 'Schengen', category: 'Visa Services', description: 'Standard checklist for Schengen visa application documents.', active: false, assignedCases: 8, version: '2.0', items: umrahItems.slice(0, 8) },
  { id: 'TPL-06', name: 'Flight Booking Documents', subtitle: 'Air Travel', tripType: 'Flight', category: 'Travel Services', description: 'Identity and travel information needed to issue flight bookings.', active: true, assignedCases: 6, version: '1.2', items: umrahItems.slice(0, 6) },
]

const templateTabs = [
  { label: 'All Documents', href: '/documents', icon: Layers3 },
  { label: 'Document Checklists', href: '/documents/checklists', icon: ClipboardCheck },
  { label: 'Document Requests', href: '/documents/requests', icon: FileCheck2, count: 6 },
  { label: 'Review & Verification', href: '/documents/review', icon: ShieldCheck },
  { label: 'Templates', href: '/documents/templates', icon: Layers3 },
]

function TemplatesTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar templates-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, documents..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Layers3 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function DocumentTemplatesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [templates, setTemplates] = useState(initialTemplates)
  const [selectedId, setSelectedId] = useState(initialTemplates[0].id)
  const [search, setSearch] = useState('')
  const [detailTab, setDetailTab] = useState('Template Details')
  const [modal, setModal] = useState<'new' | 'add-item' | 'edit-item' | null>(null)
  const [newTemplateName, setNewTemplateName] = useState('')
  const [newTemplateTripType, setNewTemplateTripType] = useState('Visit Visa')
  const [newTemplateCategory, setNewTemplateCategory] = useState('Visa Services')
  const [newItemName, setNewItemName] = useState('')
  const [newItemType, setNewItemType] = useState('Passport')
  const [newItemRequirement, setNewItemRequirement] = useState<Requirement>('Required')
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const importRef = useRef<HTMLInputElement>(null)

  const visibleTemplates = useMemo(() => templates.filter(item => `${item.name} ${item.subtitle} ${item.tripType}`.toLowerCase().includes(search.toLowerCase())), [templates, search])
  const selectedTemplate = templates.find(item => item.id === selectedId) ?? templates[0]
  const updateSelected = (patch: Partial<DocumentTemplate>) => setTemplates(current => current.map(item => item.id === selectedId ? { ...item, ...patch } : item))

  const createTemplate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = newTemplateName.trim()
    if (!name) return
    const categorySubtitle: Record<string, string> = { 'Religious Travel': `Religious Travel (${newTemplateTripType})`, 'Visa Services': `${newTemplateTripType} Visa`, 'Tour Packages': 'Group & Individual Tours', 'Travel Services': 'Travel Services' }
    const template: DocumentTemplate = { ...initialTemplates[0], id: `TPL-${Date.now()}`, name, subtitle: categorySubtitle[newTemplateCategory], tripType: newTemplateTripType, category: newTemplateCategory, description: '', items: [], assignedCases: 0, version: '1.0', active: true }
    setTemplates(current => [template, ...current])
    setSelectedId(template.id)
    setDetailTab('Template Details')
    setNewTemplateName('')
    setNewTemplateTripType('Visit Visa')
    setNewTemplateCategory('Visa Services')
    setModal(null)
    setMessage(`${name} template created.`)
  }

  const openAddItem = (index?: number) => {
    setEditingIndex(index ?? null)
    if (index !== undefined) {
      const item = selectedTemplate.items[index]
      setNewItemName(item.name)
      setNewItemType(item.type)
      setNewItemRequirement(item.requirement)
      setModal('edit-item')
    } else {
      setNewItemName('')
      setNewItemType('Passport')
      setNewItemRequirement('Required')
      setModal('add-item')
    }
  }

  const saveItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = newItemName.trim()
    if (!name) return
    const item = { name, type: newItemType, requirement: newItemRequirement }
    updateSelected({ items: editingIndex === null ? [...selectedTemplate.items, item] : selectedTemplate.items.map((current, index) => index === editingIndex ? item : current) })
    setMessage(editingIndex === null ? `${name} added to the template.` : `${name} updated.`)
    setModal(null)
  }

  const importTemplate = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!/\.(json|csv)$/i.test(file.name)) {
      setMessage('Import a JSON or CSV template file.')
      event.target.value = ''
      return
    }
    const template: DocumentTemplate = { ...initialTemplates[0], id: `TPL-${Date.now()}`, name: file.name.replace(/\.(json|csv)$/i, ''), subtitle: 'Imported Template', active: false, assignedCases: 0, items: [] }
    setTemplates(current => [template, ...current])
    setSelectedId(template.id)
    setMessage(`${file.name} imported as a draft template.`)
    event.target.value = ''
  }

  const duplicateTemplate = () => {
    const duplicate = { ...selectedTemplate, id: `TPL-${Date.now()}`, name: `${selectedTemplate.name} (Copy)`, subtitle: 'Duplicated Template', assignedCases: 0, active: false, version: '1.0', items: selectedTemplate.items.map(item => ({ ...item })) }
    setTemplates(current => [duplicate, ...current])
    setSelectedId(duplicate.id)
    setMessage('Template duplicated as an inactive draft.')
  }

  const removeItem = (index: number) => {
    const itemName = selectedTemplate.items[index].name
    updateSelected({ items: selectedTemplate.items.filter((_, itemIndex) => itemIndex !== index) })
    setMessage(`${itemName} removed from the template.`)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Documents" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<TemplatesTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="document-templates-page">
      <nav className="templates-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><a href="/documents">Documents</a><ChevronRight size={13} /><b>Templates</b></nav>

      <header className="templates-heading">
        <div className="templates-heading-title"><FileText size={33} /><div><h1>Document Templates</h1><p>Create and manage reusable document checklist templates for different travel services and visa types.</p></div></div>
        <div className="templates-heading-actions"><input ref={importRef} type="file" accept=".json,.csv" hidden onChange={importTemplate} /><button className="client-secondary-button" onClick={() => importRef.current?.click()}><Upload size={15} />Import Template</button><button className="client-primary-button" onClick={() => setModal('new')}><Plus size={16} />New Template</button></div>
      </header>

      <nav className="templates-tabs" aria-label="Document sections">{templateTabs.map(({ label, href, icon: Icon, count }) => <a key={href} href={href} className={label === 'Templates' ? 'is-active' : ''} aria-current={label === 'Templates' ? 'page' : undefined}><Icon size={16} /><span>{label}</span>{count && <b>{count}</b>}</a>)}</nav>

      <div className="templates-workspace">
        <section className="templates-list-panel">
          <header><h2><FileText size={17} />Document Templates ({templates.length === initialTemplates.length ? 12 : templates.length + 6})</h2><button aria-label="Filter templates" onClick={() => setMessage('Search templates by name, service or visa type.')}><Search size={14} /></button></header>
          <label className="templates-search"><Search size={14} /><input aria-label="Search templates" placeholder="Search template by name or visa type..." value={search} onChange={event => setSearch(event.target.value)} /></label>
          <div className="templates-list">{visibleTemplates.map(item => <button key={item.id} className={selectedId === item.id ? 'is-selected' : ''} onClick={() => { setSelectedId(item.id); setDetailTab('Template Details') }}>
            <span className={`template-list-icon type-${item.tripType.toLowerCase().replace(/\s+/g, '-')}`}>{item.tripType === 'Flight' ? <Plane size={18} /> : item.tripType === 'Umrah' || item.tripType === 'Hajj' ? <Layers3 size={18} /> : <FileCheck2 size={18} />}</span><span className="template-list-copy"><b>{item.name}</b><small>{item.subtitle}</small></span><span className="template-doc-count">{item.items.length || 0} Docs</span>
          </button>)}{visibleTemplates.length === 0 && <div className="templates-empty">No templates found.</div>}</div>
          <footer className="templates-list-pagination"><span>Showing 1–{visibleTemplates.length} of {templates.length === initialTemplates.length ? 12 : templates.length + 6} templates</span><div><button aria-label="Previous template page" disabled><ChevronLeft size={15} /></button><button className="is-current">1</button><button>2</button><button aria-label="Next template page"><ChevronRight size={15} /></button></div></footer>
        </section>

        <section className="template-editor">
          <header className="template-editor-heading"><div><Layers3 size={20} /><h2>{selectedTemplate.name}</h2></div><div><span className={`template-active-badge${selectedTemplate.active ? '' : ' is-inactive'}`}><i />{selectedTemplate.active ? 'Active' : 'Inactive'}</span><details className="template-more-menu"><summary aria-label="More template actions"><MoreHorizontal size={17} /></summary><div><button onClick={duplicateTemplate}><Copy size={13} />Duplicate</button><button onClick={() => setMessage('Template export is ready to download.')}><Upload size={13} />Export</button></div></details></div></header>
          <nav className="template-detail-tabs" aria-label="Template details tabs">{['Template Details', `Checklist Items (${selectedTemplate.items.length})`, `Assigned Cases (${selectedTemplate.assignedCases})`, 'Version History'].map(tab => <button key={tab} className={detailTab === tab.split(' (')[0] ? 'is-active' : ''} onClick={() => setDetailTab(tab.split(' (')[0])}>{tab.startsWith('Template Details') ? <FileText size={14} /> : tab.startsWith('Checklist Items') ? <ClipboardCheck size={14} /> : tab.startsWith('Assigned Cases') ? <Users size={14} /> : <History size={14} />}<span>{tab}</span></button>)}</nav>

          {detailTab === 'Template Details' || detailTab === 'Checklist Items' ? <>
            <div className="template-fields">
              <label>Template Name <i>*</i><input aria-label="Template name" value={selectedTemplate.name} onChange={event => updateSelected({ name: event.target.value })} /></label>
              <label>Description<textarea aria-label="Template description" maxLength={250} rows={3} value={selectedTemplate.description} onChange={event => updateSelected({ description: event.target.value })} /><small>{selectedTemplate.description.length} / 250</small></label>
              <label>Travel / Visa Type <i>*</i><select aria-label="Travel or visa type" value={selectedTemplate.tripType} onChange={event => updateSelected({ tripType: event.target.value })}>{['Umrah', 'Hajj', 'Visit Visa', 'Tour Package', 'Schengen', 'Flight'].map(value => <option key={value}>{value}</option>)}</select></label>
              <label>Category<select aria-label="Template category" value={selectedTemplate.category} onChange={event => updateSelected({ category: event.target.value })}>{['Religious Travel', 'Visa Services', 'Tour Packages', 'Travel Services'].map(value => <option key={value}>{value}</option>)}</select></label>
            </div>
            <section className="template-items-panel"><header><div><FileText size={16} /><h3>Required Documents ({selectedTemplate.items.length})</h3></div><button className="client-primary-button" onClick={() => openAddItem()}><Plus size={14} />Add Document</button></header>
              <div className="template-items-table-wrap"><table className="template-items-table"><thead><tr><th><input type="checkbox" aria-label="Select all required documents" /></th><th>#</th><th>Document Name</th><th>Document Type</th><th>Requirement</th><th>Actions</th></tr></thead><tbody>{selectedTemplate.items.slice(0, detailTab === 'Checklist Items' ? undefined : 7).map((item, index) => <tr key={`${selectedTemplate.id}-${index}`}><td><input type="checkbox" aria-label={`Select ${item.name}`} /></td><td>{index + 1}</td><td>{item.name}</td><td><span className={`template-type-chip type-${item.type.toLowerCase()}`}><FileText size={12} />{item.type}</span></td><td><span className={`template-requirement requirement-${item.requirement.toLowerCase()}`}>{item.requirement}</span></td><td><div className="template-item-actions"><button aria-label={`Edit ${item.name}`} onClick={() => openAddItem(index)}><Pencil size={14} /></button><button aria-label={`Delete ${item.name}`} onClick={() => removeItem(index)}><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>
            </section>
          </> : detailTab === 'Assigned Cases' ? <section className="template-tab-content"><header><Users size={17} /><h3>Assigned Cases ({selectedTemplate.assignedCases})</h3><button className="client-secondary-button" onClick={() => setMessage('Template assignment panel opened.')}>Assign Cases</button></header>{selectedTemplate.assignedCases > 0 ? <><div className="template-assigned-case"><span>TR-6842</span><b>Michael Lee</b><small>{selectedTemplate.tripType} · Checklist {Math.min(selectedTemplate.items.length, 8)} of {selectedTemplate.items.length} complete</small><span className="template-case-status">In Progress</span></div><div className="template-assigned-case"><span>TR-6841</span><b>Sarah Collins</b><small>{selectedTemplate.tripType} · Checklist {Math.min(selectedTemplate.items.length, 6)} of {selectedTemplate.items.length} complete</small><span className="template-case-status">In Progress</span></div><div className="template-assigned-case"><span>TR-6840</span><b>Daniel Ahmed</b><small>{selectedTemplate.tripType} · Recently assigned</small><span className="template-case-status">New</span></div></> : <p className="template-no-cases">No cases are using this template yet.</p>}</section> : <section className="template-tab-content"><header><History size={17} /><h3>Version History</h3></header><div className="template-version"><b>Version {selectedTemplate.version}</b><span>Current version · Updated by James Carter</span><small>Today</small></div><div className="template-version"><b>Version 1.0</b><span>Template created · Initial required documents added</span><small>Earlier</small></div></section>}

          <footer className="template-editor-footer"><label className="template-active-toggle"><input type="checkbox" checked={selectedTemplate.active} onChange={event => updateSelected({ active: event.target.checked })} /><span className="toggle-track" /><b>Active Template</b></label><div><button className="client-secondary-button" onClick={duplicateTemplate}><Copy size={14} />Duplicate</button><button className="client-primary-button" onClick={() => setMessage(`${selectedTemplate.name} updated successfully.`)}><Check size={15} />Update Template</button></div></footer>
        </section>
      </div>

      {message && <div className="templates-toast" role="status"><CheckCircle2 size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {modal && <div className="templates-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModal(null) }}><section className="templates-modal" role="dialog" aria-modal="true" aria-labelledby="template-modal-title"><header><div><FileText size={18} /><h2 id="template-modal-title">{modal === 'new' ? 'Create New Template' : modal === 'add-item' ? 'Add Checklist Document' : 'Edit Checklist Document'}</h2></div><button aria-label="Close dialog" onClick={() => setModal(null)}><X size={17} /></button></header>
        {modal === 'new' ? <form onSubmit={createTemplate}><label>Template name<input required value={newTemplateName} onChange={event => setNewTemplateName(event.target.value)} placeholder="e.g. Family Visit Visa Checklist" /></label><label>Travel / visa type<select value={newTemplateTripType} onChange={event => setNewTemplateTripType(event.target.value)}>{['Umrah', 'Hajj', 'Visit Visa', 'Tour Package', 'Schengen', 'Flight'].map(value => <option key={value}>{value}</option>)}</select></label><label>Category<select value={newTemplateCategory} onChange={event => setNewTemplateCategory(event.target.value)}>{['Religious Travel', 'Visa Services', 'Tour Packages', 'Travel Services'].map(value => <option key={value}>{value}</option>)}</select></label><footer><button type="button" className="client-secondary-button" onClick={() => setModal(null)}>Cancel</button><button type="submit" className="client-primary-button">Create Template</button></footer></form> : <form onSubmit={saveItem}><label>Document name<input required value={newItemName} onChange={event => setNewItemName(event.target.value)} placeholder="Enter document name" /></label><label>Document type<select value={newItemType} onChange={event => setNewItemType(event.target.value)}>{['Passport', 'Identity', 'Photo', 'Visa', 'Insurance', 'Flight', 'Hotel', 'Medical', 'Financial', 'Application'].map(value => <option key={value}>{value}</option>)}</select></label><label>Requirement<select value={newItemRequirement} onChange={event => setNewItemRequirement(event.target.value as Requirement)}><option>Required</option><option>Optional</option></select></label><footer><button type="button" className="client-secondary-button" onClick={() => setModal(null)}>Cancel</button><button type="submit" className="client-primary-button">{modal === 'edit-item' ? 'Save Document' : 'Add Document'}</button></footer></form>}
      </section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'View documents') window.location.href = '/documents'
      if (command.toLowerCase().includes('document')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default DocumentTemplatesPage

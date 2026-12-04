import { useMemo, useState, type FormEvent } from 'react'
import {
  Archive, Bell, BriefcaseBusiness, Building2, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, CirclePause, FileCheck2,
  GraduationCap, Grid2X2, Home, Layers3, List, MapPin, Menu,
  Pencil, Plane, Plus, Search, Settings, Trash2, TrendingUp,
  UsersRound, X, type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './ServicePackagesPage.css'
import './ServiceCategoriesPage.css'

type CategoryStatus = 'Active' | 'Inactive'
type ServiceCategory = {
  id: number
  name: string
  description: string
  serviceCount: number
  status: CategoryStatus
  icon: LucideIcon
}

const initialCategories: ServiceCategory[] = [
  { id: 1, name: 'Student Visa', description: 'Student visa processing, admission support and study permits.', serviceCount: 6, status: 'Active', icon: GraduationCap },
  { id: 2, name: 'Work Visa', description: 'Work permits, skilled worker visas and employment immigration.', serviceCount: 7, status: 'Active', icon: BriefcaseBusiness },
  { id: 3, name: 'Visit Visa', description: 'Tourist, family visit and short term visit visas.', serviceCount: 5, status: 'Active', icon: Plane },
  { id: 4, name: 'Permanent Residency', description: 'PR applications, immigration settlement and residency programs.', serviceCount: 4, status: 'Active', icon: Home },
  { id: 5, name: 'Business & Investor', description: 'Business visas, investor programs and entrepreneur immigration.', serviceCount: 3, status: 'Active', icon: TrendingUp },
  { id: 6, name: 'Family & Spouse', description: 'Spouse, dependent and family sponsorship visas.', serviceCount: 4, status: 'Active', icon: UsersRound },
  { id: 7, name: 'Study & Work (Combined)', description: 'Combined study and work permit programs.', serviceCount: 2, status: 'Active', icon: Layers3 },
  { id: 8, name: 'Other Immigration Services', description: 'Additional immigration and support services (e.g., document verification, profile review).', serviceCount: 3, status: 'Active', icon: Settings },
  { id: 9, name: 'Other Visa Services', description: 'Specialized and destination-specific visa assistance.', serviceCount: 13, status: 'Active', icon: FileCheck2 },
  { id: 10, name: 'Inactive Category', description: 'Reserved for discontinued or temporary services.', serviceCount: 1, status: 'Inactive', icon: Archive },
]

function CategoriesTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar services-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search services, categories, packages..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function ServiceCategoriesPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [categories, setCategories] = useState(initialCategories)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [draft, setDraft] = useState<ServiceCategory | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [message, setMessage] = useState('')

  const activeCount = categories.filter(category => category.status === 'Active').length
  const inactiveCount = categories.length - activeCount
  const serviceCount = categories.reduce((total, category) => total + category.serviceCount, 0)
  const visibleCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    return categories.filter(category =>
      (selectedId === null || category.id === selectedId)
      && (!query || `${category.name} ${category.description}`.toLowerCase().includes(query)),
    )
  }, [categories, search, selectedId])
  const selectedCategory = categories.find(category => category.id === selectedId)

  const openNewCategory = () => setDraft({
    id: 0,
    name: '',
    description: '',
    serviceCount: 0,
    status: 'Active',
    icon: Layers3,
  })

  const saveCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft) return
    const name = draft.name.trim()
    const description = draft.description.trim()
    if (draft.id) {
      setCategories(current => current.map(category => category.id === draft.id ? { ...category, name, description, status: draft.status } : category))
      setMessage(`${name} updated.`)
    } else {
      const newCategory = { ...draft, id: Math.max(0, ...categories.map(category => category.id)) + 1, name, description }
      setCategories(current => [...current, newCategory])
      setSelectedId(null)
      setMessage(`${name} added.`)
    }
    setDraft(null)
  }

  const deleteCategory = () => {
    if (deleteId === null) return
    const deleted = categories.find(category => category.id === deleteId)
    setCategories(current => current.filter(category => category.id !== deleteId))
    if (selectedId === deleteId) setSelectedId(null)
    setMessage(deleted ? `${deleted.name} deleted.` : 'Category deleted.')
    setDeleteId(null)
  }

  const openEdit = (category: ServiceCategory) => setDraft({ ...category })
  const selectedHeading = selectedCategory ? selectedCategory.name : 'All Categories'

  return <AppShell
    sidebar={<WorkspaceSidebar active="Services" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<CategoriesTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="service-categories-page">
      <nav className="services-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><a href="/services/packages">Services</a><ChevronRight size={13} /><b>Categories</b></nav>

      <header className="category-page-heading">
        <div className="category-page-title"><Layers3 size={34} /><div><h1>Service Categories</h1><p>Manage and organize service categories for your visa and immigration services.</p></div></div>
        <button className="category-primary-button" onClick={openNewCategory}><Plus size={16} />Add Category</button>
      </header>

      <section className="category-summary" aria-label="Category overview">
        <article className="category-summary-card category-summary-total"><span><Layers3 size={22} /></span><div><small>Total Categories</small><b>{categories.length}</b><em>↑ +25.0% <i>vs. previous period</i></em></div></article>
        <article className="category-summary-card category-summary-services"><span><Grid2X2 size={22} /></span><div><small>Total Services</small><b>{serviceCount}</b><em>↑ +14.3% <i>vs. previous period</i></em></div></article>
        <article className="category-summary-card category-summary-active"><span><CheckCircle2 size={22} /></span><div><small>Active Categories</small><b>{activeCount}</b></div></article>
        <article className="category-summary-card category-summary-inactive"><span><CirclePause size={22} /></span><div><small>Inactive Categories</small><b>{inactiveCount}</b></div></article>
      </section>

      <div className="category-browser">
        <aside className="category-filter-panel">
          <h2>Categories</h2>
          <label className="category-search"><Search size={15} /><input aria-label="Search categories" placeholder="Search categories..." value={search} onChange={event => setSearch(event.target.value)} /></label>
          <div className="category-filter-list">
            <button className={`category-filter-item${selectedId === null ? ' is-selected' : ''}`} onClick={() => setSelectedId(null)}><Layers3 size={15} /><span>All Categories</span><small>{categories.length}</small></button>
            {categories.filter(category => !search.trim() || category.name.toLowerCase().includes(search.trim().toLowerCase())).map(category => {
              const Icon = category.icon
              return <button key={category.id} className={`category-filter-item${selectedId === category.id ? ' is-selected' : ''}`} onClick={() => setSelectedId(category.id)}><Icon size={15} /><span>{category.name}</span><small>{category.serviceCount}</small></button>
            })}
            {categories.length === 0 && <p className="category-filter-empty">No categories yet.</p>}
          </div>
        </aside>

        <section className="category-results-panel">
          <header className="category-results-heading"><h2>{selectedHeading} ({visibleCategories.length})</h2><div className="category-view-toggle" role="group" aria-label="Category view"><button className={view === 'grid' ? 'is-selected' : ''} aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><Grid2X2 size={15} /></button><button className={view === 'list' ? 'is-selected' : ''} aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={16} /></button></div></header>
          {visibleCategories.length ? <div className={`service-category-cards${view === 'list' ? ' is-list' : ''}`}>
            {visibleCategories.map(category => {
              const Icon = category.icon
              return <article className="service-category-card" key={category.id}>
                <header className="service-category-card-heading"><span className="service-category-icon"><Icon size={22} /></span><div><h3>{category.name}</h3><small>{category.serviceCount} {category.serviceCount === 1 ? 'Service' : 'Services'}</small></div><div className="service-category-actions"><button aria-label={`Edit ${category.name}`} onClick={() => openEdit(category)}><Pencil size={14} /></button><button aria-label={`Delete ${category.name}`} onClick={() => setDeleteId(category.id)}><Trash2 size={14} /></button></div></header>
                <p>{category.description}</p>
                <span className={`category-status category-status-${category.status.toLowerCase()}`}>{category.status}</span>
              </article>
            })}
          </div> : <div className="category-empty"><Layers3 size={24} /><b>No categories found</b><span>Try a different search or add a new category.</span></div>}
        </section>
      </div>

      {message && <div className="category-toast" role="status"><CheckCircle2 size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {draft && <div className="category-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDraft(null) }}><section className="category-modal" role="dialog" aria-modal="true" aria-labelledby="category-form-title"><header><div><Layers3 size={17} /><h2 id="category-form-title">{draft.id ? 'Edit Category' : 'Add Category'}</h2></div><button type="button" aria-label="Close category form" onClick={() => setDraft(null)}><X size={17} /></button></header><form onSubmit={saveCategory}><label><span>Category Name <b>*</b></span><input required value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} placeholder="e.g. Student Visa" /></label><label><span>Description</span><textarea value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} placeholder="Describe the services in this category..." /></label><label><span>Status</span><select value={draft.status} onChange={event => setDraft({ ...draft, status: event.target.value as CategoryStatus })}><option>Active</option><option>Inactive</option></select></label><footer><button type="button" onClick={() => setDraft(null)}>Cancel</button><button type="submit"><Check size={14} />{draft.id ? 'Save Changes' : 'Add Category'}</button></footer></form></section></div>}
      {deleteId !== null && <div className="category-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDeleteId(null) }}><section className="category-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="category-delete-title"><header><h2 id="category-delete-title">Delete category?</h2><button aria-label="Close confirmation" onClick={() => setDeleteId(null)}><X size={16} /></button></header><p>This category and its association with services will be removed.</p><footer><button onClick={() => setDeleteId(null)}>Cancel</button><button onClick={deleteCategory}><Trash2 size={14} />Delete Category</button></footer></section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default ServiceCategoriesPage

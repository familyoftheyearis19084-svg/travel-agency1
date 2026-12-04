import { useEffect, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import {
  Activity, AlertCircle, Bell, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command,
  Download, Ellipsis, File, FileText, Filter, LayoutDashboard, LogOut, Menu,
  MoreHorizontal, Plane, Search, Settings, ShieldCheck, SlidersHorizontal, Upload,
  UserRound, X, type LucideIcon,
} from 'lucide-react'
import { FrequentPageLinks } from './FrequentPageLinks'

export type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'
type StateProps = { disabled?: boolean; loading?: boolean; error?: string; success?: string; className?: string }

export function AppShell({ sidebar, topbar, children, collapsed = false }: { sidebar: ReactNode; topbar: ReactNode; children: ReactNode; collapsed?: boolean }) {
  return <div className={`app-shell${collapsed ? ' app-shell--collapsed' : ''}`}>{sidebar}<div className="app-shell__main">{topbar}<FrequentPageLinks /><main>{children}</main></div></div>
}
export function Sidebar({ children, footer, collapsed = false, className = '' }: { children: ReactNode; footer?: ReactNode; collapsed?: boolean; className?: string }) {
  return <aside className={`sidebar${collapsed ? ' sidebar--collapsed' : ''}${className ? ` ${className}` : ''}`}><a className="brand" href="/design-system" aria-label="VisaERP Cloud home"><span className="brand__mark"><Plane size={23} /></span><span className="brand__name">VisaERP <b>Cloud</b></span></a><nav className="sidebar__nav">{children}</nav>{footer && <div className="sidebar__footer">{footer}</div>}</aside>
}
export function SidebarGroup({ label, children }: { label: string; children: ReactNode }) {
  return <section className="sidebar-group"><div className="sidebar-group__label">{label}</div>{children}</section>
}
export function SidebarItem({ icon: Icon, children, active = false, badge, onClick, expandable = false, expanded = false }: { icon: LucideIcon; children: ReactNode; active?: boolean; badge?: string; onClick?: () => void; expandable?: boolean; expanded?: boolean }) {
  return <button type="button" className={`sidebar-item${active ? ' is-active' : ''}${expandable ? ' has-submenu' : ''}`} aria-current={active ? 'page' : undefined} aria-expanded={expandable ? expanded : undefined} onClick={onClick}><Icon size={18} /><span>{children}</span>{badge && <small>{badge}</small>}{expandable && <ChevronRight className={`sidebar-item__chevron${expanded ? ' is-expanded' : ''}`} size={15} />}</button>
}
export function Topbar({ children, onSearch }: { children?: ReactNode; onSearch?: () => void }) {
  return <header className="topbar"><button className="icon-button mobile-menu" aria-label="Open navigation"><Menu size={19} /></button><div className="topbar__search"><Search size={16} /><input aria-label="Search" placeholder="Search clients, leads, cases, applications..." onFocus={onSearch} /><kbd>⌘ K</kbd></div><div className="topbar__spacer" />{children ?? <><button className="topbar__tenant"><ShieldCheck size={16} /> NorthStar Immigration Ltd <ChevronDown size={15} /></button><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i className="notification-dot">3</i></button><button className="topbar__profile"><span className="avatar avatar--sm">JC</span><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={14} /></button></>}</header>
}
export function Breadcrumbs({ items }: { items: string[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/design-system"><LayoutDashboard size={14} /></a>{items.map((item, index) => <span key={item}><ChevronRight size={13} /><span className={index === items.length - 1 ? 'is-current' : ''}>{item}</span></span>)}</nav>
}
export function PageHeader({ title, description, icon: Icon = Plane, actions }: { title: string; description?: string; icon?: LucideIcon; actions?: ReactNode }) {
  return <div className="page-header"><div className="page-header__title"><span className="page-header__icon"><Icon size={21} /></span><div><h1>{title}</h1>{description && <p>{description}</p>}</div></div>{actions && <div className="page-header__actions">{actions}</div>}</div>
}
export function ContentContainer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`content-container ${className}`}>{children}</div>
}

export function KPICard({ label, value, change, icon: Icon = Activity, tone = 'info', loading = false, error, empty = false }: { label: string; value: ReactNode; change?: string; icon?: LucideIcon; tone?: Tone; loading?: boolean; error?: string; empty?: boolean }) {
  if (loading) return <article className="kpi-card kpi-card--state" aria-label={`${label} loading`}><span className="skeleton-line" /><span className="skeleton-line" /><span className="skeleton-line" /></article>
  if (error) return <article className="kpi-card kpi-card--state"><ErrorState title={`${label} unavailable`} description={error} /></article>
  return <article className="kpi-card"><div className={`kpi-card__icon tone-${tone}`}><Icon size={18} /></div><div className="kpi-card__label">{label}</div><div className="kpi-card__value">{empty ? '—' : value}</div>{empty ? <div className="kpi-card__change">No data available</div> : change && <div className="kpi-card__change"><span>↗ {change}</span> vs last month</div>}</article>
}
export function StatCard({ title, value, detail, icon: Icon = Activity, tone = 'neutral', children, loading = false, error, empty = false }: { title: string; value: ReactNode; detail?: string; icon?: LucideIcon; tone?: Tone; children?: ReactNode; loading?: boolean; error?: string; empty?: boolean }) {
  if (loading) return <article className="stat-card stat-card--state" aria-label={`${title} loading`}><span className="skeleton-line" /><span className="skeleton-line" /><span className="skeleton-line" /></article>
  if (error) return <article className="stat-card stat-card--state"><ErrorState title={`${title} unavailable`} description={error} /></article>
  return <article className={`stat-card stat-card--${tone}`}><div className="stat-card__top"><span>{title}</span><Icon size={17} /></div><strong>{empty ? '—' : value}</strong>{empty ? <small>No data available</small> : detail && <small>{detail}</small>}{!empty && children}</article>
}

export type DataColumn<T> = { key: keyof T | string; title: string; render?: (row: T) => ReactNode; align?: 'left' | 'right' | 'center' }
export function DataTable<T extends Record<string, unknown>>({ columns, rows, emptyText = 'No records found', loading = false, error, onRetry }: { columns: DataColumn<T>[]; rows: T[]; emptyText?: string; loading?: boolean; error?: string; onRetry?: () => void }) {
  if (loading) return <LoadingSkeleton rows={4} />
  if (error) return <ErrorState title="Unable to load records" description={error} onRetry={onRetry} />
  if (!columns.length) return <EmptyState title="No columns selected" description="Choose at least one column to display." compact />
  return <div className="data-table-wrap"><table className="data-table"><thead><tr>{columns.map(column => <th key={String(column.key)} className={`text-${column.align ?? 'left'}`}>{column.title}</th>)}</tr></thead><tbody>{rows.length ? rows.map((row, i) => <tr key={String(row.id ?? i)}>{columns.map(column => <td key={String(column.key)} className={`text-${column.align ?? 'left'}`}>{column.render ? column.render(row) : String(row[column.key as keyof T] ?? '')}</td>)}</tr>) : <tr><td colSpan={columns.length}><EmptyState title={emptyText} compact /></td></tr>}</tbody></table></div>
}
export function TableToolbar({ children, onSearch }: { children?: ReactNode; onSearch?: (value: string) => void }) {
  return <div className="table-toolbar"><label className="toolbar-search"><Search size={15} /><input placeholder="Search records..." aria-label="Search records" onChange={event => onSearch?.(event.target.value)} /></label><div className="table-toolbar__actions">{children ?? <><button className="button button--outline button--sm"><Filter size={14} /> Filters</button><button className="button button--outline button--sm"><Download size={14} /> Export</button></>}</div></div>
}
export function TablePagination({ page, pages, total, onPageChange }: { page: number; pages: number; total: number; onPageChange?: (page: number) => void }) {
  return <div className="table-pagination"><span>Showing <b>{total ? (page - 1) * 10 + 1 : 0}–{Math.min(page * 10, total)}</b> of <b>{total}</b> results</span><div><button className="icon-button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange?.(page - 1)}><ChevronLeft size={16} /></button><span className="pagination-current">{page}</span><button className="icon-button" aria-label="Next page" disabled={page >= pages} onClick={() => onPageChange?.(page + 1)}><ChevronRight size={16} /></button></div></div>
}
export function ColumnVisibilityMenu({ columns, visible, onChange }: { columns: string[]; visible: string[]; onChange?: (column: string) => void }) {
  return <details className="column-menu"><summary className="button button--outline button--sm"><SlidersHorizontal size={14} /> Columns</summary><div className="column-menu__content">{columns.map(column => <label key={column}><input type="checkbox" checked={visible.includes(column)} onChange={() => onChange?.(column)} />{column}</label>)}</div></details>
}
export function StatusBadge({ status, tone = 'neutral' }: { status: string; tone?: Tone }) {
  return <span className={`badge badge--${tone}`}><i />{status}</span>
}
export function PriorityBadge({ priority }: { priority: 'Low' | 'Medium' | 'High' | 'Urgent' }) {
  const tone: Tone = priority === 'Urgent' || priority === 'High' ? 'danger' : priority === 'Medium' ? 'warning' : 'success'
  return <span className={`badge badge--${tone}`}><i />{priority}</span>
}
export function UserAvatar({ name, initials, size = 'md', online = false }: { name: string; initials?: string; size?: 'sm' | 'md' | 'lg'; online?: boolean }) {
  return <span className={`avatar avatar--${size}${online ? ' avatar--online' : ''}`} title={name}>{initials ?? name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()}</span>
}
export function EmptyState({ title = 'Nothing here yet', description, action, compact = false }: { title?: string; description?: string; action?: ReactNode; compact?: boolean }) {
  return <div className={`empty-state${compact ? ' empty-state--compact' : ''}`}><span className="empty-state__icon"><FileText size={22} /></span><strong>{title}</strong>{description && <p>{description}</p>}{action}</div>
}
export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return <div className="skeleton-list" aria-label="Loading" role="status">{Array.from({ length: rows }, (_, i) => <span key={i} className="skeleton-line" />)}</div>
}
export function ErrorState({ title = 'Unable to load this content', description = 'Please try again in a moment.', onRetry }: { title?: string; description?: string; onRetry?: () => void }) {
  return <div className="state-panel state-panel--error"><AlertCircle size={20} /><div><strong>{title}</strong><p>{description}</p></div>{onRetry && <button className="button button--outline button--sm" onClick={onRetry}>Retry</button>}</div>
}

function Validation({ error, success }: { error?: string; success?: string }) {
  if (error) return <span className="field-message field-message--error"><AlertCircle size={13} />{error}</span>
  if (success) return <span className="field-message field-message--success"><CheckCircle2 size={13} />{success}</span>
  return null
}
type FieldProps = StateProps & { label: string; hint?: string; required?: boolean }
function FieldShell({ label, hint, required, error, success, className = '', children }: FieldProps & { children: ReactNode }) {
  return <div className={`field ${className}`}><label className="field__label">{label}{required && <b> *</b>}</label>{children}{hint && !error && !success && <small className="field__hint">{hint}</small>}<Validation error={error} success={success} /></div>
}
export function TextField({ label, hint, required, error, success, className, loading, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <FieldShell {...{ label, hint, required, error, success, className }}><span className={`input-wrap${loading ? ' input-wrap--loading' : ''}`}><input className={`input${error ? ' input--error' : ''}`} aria-busy={loading || undefined} {...props} />{loading && <span className="spinner" />}</span></FieldShell>
}
export function EmailField(props: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <TextField {...props} type="email" placeholder={props.placeholder ?? 'name@company.com'} />
}
export function PhoneField(props: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <TextField {...props} type="tel" placeholder={props.placeholder ?? '+1 (555) 000-0000'} />
}
export function SelectField({ label, hint, required, error, success, className, loading, options = [], ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options?: { label: string; value: string }[] }) {
  return <FieldShell {...{ label, hint, required, error, success, className }}><span className={`select-wrap${loading ? ' select-wrap--loading' : ''}`}><select className={`input${error ? ' input--error' : ''}`} {...props} aria-busy={loading || undefined} disabled={props.disabled || loading}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown size={15} />{loading && <span className="spinner" />}</span></FieldShell>
}
export function MultiSelectField({ label, hint, required, error, success, className, loading, options = [], ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options?: { label: string; value: string }[] }) {
  return <FieldShell {...{ label, hint, required, error, success, className }}><span className={`multi-select-wrap${loading ? ' is-loading' : ''}`}><select multiple className={`input input--multi${error ? ' input--error' : ''}`} {...props} aria-busy={loading || undefined} disabled={props.disabled || loading}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>{loading && <span className="spinner spinner--field" />}</span></FieldShell>
}
export function DateField(props: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <TextField {...props} type="date" />
}
export function DateRangePicker({ label = 'Date range', value = 'Last 30 days', disabled = false, loading = false, error, success, onClick }: { label?: string; value?: string; disabled?: boolean; loading?: boolean; error?: string; success?: string; onClick?: () => void }) {
  return <span className="date-range-field"><button className={`date-range${error ? ' has-error' : ''}`} type="button" disabled={disabled || loading} onClick={onClick}><CalendarDays size={15} /><span><small>{label}</small><b>{value}</b></span>{loading ? <span className="spinner" /> : <ChevronDown size={14} />}</button><Validation error={error} success={success} /></span>
}
export function CurrencyField({ label, hint, required, error, success, className, loading, currency = 'CAD', ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement> & { currency?: string }) {
  return <FieldShell {...{ label, hint, required, error, success, className }}><div className="currency-input"><span>{currency}</span><span className={`input-wrap${loading ? ' input-wrap--loading' : ''}`}><input className={`input${error ? ' input--error' : ''}`} type="number" min="0" step="0.01" {...props} aria-busy={loading || undefined} disabled={props.disabled || loading} />{loading && <span className="spinner" />}</span></div></FieldShell>
}
export function FileUpload({ label = 'Upload documents', accept = '.pdf,.jpg,.png', maxSizeMB = 10, disabled = false, loading = false, error, success, onFiles }: { label?: string; accept?: string; maxSizeMB?: number; disabled?: boolean; loading?: boolean; error?: string; success?: string; onFiles?: (files: FileList | null) => void }) {
  const [localError, setLocalError] = useState('')
  const [dragging, setDragging] = useState(false)
  const validationError = error ?? localError
  const receiveFiles = (files: FileList | null) => {
    if (!files?.length) return
    const acceptedTypes = accept.split(',').map(type => type.trim().toLowerCase()).filter(Boolean)
    const invalidType = Array.from(files).find(file => acceptedTypes.length > 0 && !acceptedTypes.some(type => type.startsWith('.')
      ? file.name.toLowerCase().endsWith(type)
      : type.endsWith('/*') ? file.type.startsWith(type.slice(0, -1)) : file.type === type))
    if (invalidType) {
      setLocalError(`${invalidType.name} is not an accepted file type.`)
      return
    }
    const oversizedFile = Array.from(files).find(file => file.size > maxSizeMB * 1024 * 1024)
    if (oversizedFile) {
      setLocalError(`${oversizedFile.name} exceeds the ${maxSizeMB} MB limit.`)
      return
    }
    setLocalError('')
    onFiles?.(files)
  }
  const unavailable = disabled || loading
  return <div className="file-upload-field"><label className={`file-upload${unavailable ? ' is-disabled' : ''}${dragging ? ' is-dragging' : ''}${validationError ? ' has-error' : ''}${success ? ' has-success' : ''}`} onDragOver={event => { event.preventDefault(); if (!unavailable) setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={event => { event.preventDefault(); setDragging(false); if (!unavailable) receiveFiles(event.dataTransfer.files) }}><input type="file" accept={accept} disabled={unavailable} aria-busy={loading || undefined} onChange={(event: ChangeEvent<HTMLInputElement>) => receiveFiles(event.target.files)} />{loading ? <span className="spinner spinner--upload" /> : <Upload size={19} />}<b>{loading ? 'Uploading…' : label}</b><span>Drop files here or <strong>browse</strong></span><small>PDF, JPG or PNG · Max {maxSizeMB} MB</small></label><Validation error={validationError} success={success} /></div>
}
export function CheckboxField({ label, hint, required, disabled, error, success, loading, className, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <FieldShell {...{ label, hint: undefined, required, error, success, className }}><label className={`choice-field${disabled || loading ? ' is-disabled' : ''}`}><input {...props} type="checkbox" disabled={disabled || loading} aria-busy={loading || undefined} /><span className="choice-field__box">{loading ? <span className="spinner spinner--choice" /> : <Check size={12} />}</span><span><b>{label}</b>{hint && <small>{hint}</small>}</span></label></FieldShell>
}
export function RadioField({ label, name, options, disabled, loading = false, required = false, error, success }: { label: string; name: string; options: { label: string; value: string }[]; disabled?: boolean; loading?: boolean; required?: boolean; error?: string; success?: string }) {
  return <div className="field"><fieldset className="radio-field" disabled={disabled || loading} aria-busy={loading || undefined}><legend>{label}{required && <b> *</b>}</legend>{options.map(option => <label key={option.value}><input type="radio" name={name} value={option.value} required={required} /><span />{option.label}</label>)}{loading && <span className="spinner spinner--field" />}</fieldset><Validation error={error} success={success} /></div>
}
export function TextareaField({ label, hint, required, error, success, className, loading, ...props }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <FieldShell {...{ label, hint, required, error, success, className }}><span className={`textarea-wrap${loading ? ' textarea-wrap--loading' : ''}`}><textarea className={`input textarea${error ? ' input--error' : ''}`} {...props} aria-busy={loading || undefined} disabled={props.disabled || loading} />{loading && <span className="spinner" />}</span></FieldShell>
}
export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return <section className="form-section"><header><div><h3>{title}</h3>{description && <p>{description}</p>}</div>{children && <div className="form-section__content">{children}</div>}</header></section>
}
export function FormActions({ children }: { children?: ReactNode }) {
  return <div className="form-actions">{children ?? <><button className="button button--outline">Cancel</button><button className="button button--primary">Save changes</button></>}</div>
}
export function ValidationMessage({ children, tone = 'error' }: { children: ReactNode; tone?: 'error' | 'success' | 'info' }) {
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'info' ? CircleHelp : AlertCircle
  return <div className={`validation-message validation-message--${tone}`}><Icon size={15} />{children}</div>
}

export function DropdownMenu({ label = 'Actions', children }: { label?: string; children?: ReactNode }) {
  return <details className="dropdown-menu"><summary className="button button--outline">{label}<ChevronDown size={14} /></summary><div className="dropdown-menu__panel">{children ?? <><button><UserRound size={15} /> View profile</button><button><Settings size={15} /> Edit settings</button><button className="is-danger"><LogOut size={15} /> Sign out</button></>}</div></details>
}
export function ActionMenu({ children }: { children?: ReactNode }) {
  return <details className="dropdown-menu action-menu"><summary className="icon-button" aria-label="More actions"><MoreHorizontal size={17} /></summary><div className="dropdown-menu__panel">{children ?? <><button><UserRound size={15} /> View profile</button><button><Settings size={15} /> Edit settings</button><button className="is-danger"><LogOut size={15} /> Sign out</button></>}</div></details>
}
export function Modal({ open, title, children, onClose, footer }: { open: boolean; title: string; children: ReactNode; onClose: () => void; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])
  if (!open) return null
  return <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header><h2 id="modal-title">{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={17} /></button></header><div className="modal__body">{children}</div>{footer && <footer>{footer}</footer>}</section></div>
}
export function Drawer({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])
  if (!open) return null
  return <div className="overlay overlay--drawer" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><aside className="drawer" role="dialog" aria-modal="true"><header><h2>{title}</h2><button className="icon-button" aria-label="Close drawer" onClick={onClose}><X size={17} /></button></header><div className="drawer__body">{children}</div></aside></div>
}
export function ConfirmationDialog({ open, title, description, onCancel, onConfirm }: { open: boolean; title: string; description: string; onCancel: () => void; onConfirm: () => void }) {
  return <Modal open={open} title={title} onClose={onCancel} footer={<><button className="button button--outline" onClick={onCancel}>Cancel</button><button className="button button--danger" onClick={onConfirm}>Confirm</button></>}><div className="confirm-copy"><span><AlertCircle size={20} /></span><p>{description}</p></div></Modal>
}
export function Popover({ label = 'Details', children }: { label?: string; children: ReactNode }) {
  return <details className="popover"><summary>{label}<ChevronDown size={13} /></summary><div className="popover__panel">{children}</div></details>
}
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return <span className="tooltip" data-tooltip={label}>{children}</span>
}
export function Toast({ message, tone = 'success', onClose }: { message: string; tone?: Tone; onClose?: () => void }) {
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'danger' ? AlertCircle : CircleHelp
  return <div role="status" className={`toast toast--${tone}`}><Icon size={17} /><span>{message}</span>{onClose && <button onClick={onClose} aria-label="Dismiss notification"><X size={15} /></button>}</div>
}
export function SearchCommandPalette({ open, onClose, onSelect }: { open: boolean; onClose: () => void; onSelect?: (command: string) => void }) {
  const [query, setQuery] = useState('')
  const commands = ['Create new visa case', 'Search clients', 'View documents', 'Open appointments']
  const filtered = commands.filter(command => command.toLowerCase().includes(query.toLowerCase()))
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])
  if (!open) return null
  return <div className="overlay overlay--palette" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><div className="command-palette" role="dialog" aria-modal="true" aria-label="Search commands"><div><Search size={17} /><input autoFocus placeholder="Search pages and actions..." value={query} onChange={event => setQuery(event.target.value)} /><kbd>ESC</kbd></div>{filtered.length ? filtered.map(command => <button key={command} onClick={() => { onSelect?.(command); onClose() }}><Command size={15} />{command}<ChevronRight size={14} /></button>) : <p>No results found</p>}</div></div>
}
export function FilterPanel({ children, onApply, onReset }: { children?: ReactNode; onApply?: () => void; onReset?: () => void }) {
  return <section className="filter-panel"><header><span><Filter size={16} /> Filters</span><button className="text-button" onClick={onReset}>Clear all</button></header><div className="filter-panel__fields">{children ?? <SelectField label="Status" options={[{ label: 'All statuses', value: 'all' }, { label: 'In progress', value: 'progress' }]} />}</div><button className="button button--primary button--sm" onClick={onApply}>Apply filters</button></section>
}

export function ChartCard({ title, children, action, loading = false, error, empty = false }: { title: string; children: ReactNode; action?: ReactNode; loading?: boolean; error?: string; empty?: boolean }) {
  return <section className="chart-card"><header><h3>{title}</h3>{action}</header>{loading ? <LoadingSkeleton rows={3} /> : error ? <ErrorState title={`${title} unavailable`} description={error} /> : empty ? <EmptyState title={`No ${title.toLowerCase()} data`} compact /> : children}</section>
}
const DONUT_COLORS = ['#d50b18', '#f06a72', '#f6afb4', '#818791', '#c4c7cc']
export function DonutChart({ values = [32, 21, 17, 15, 15], labels = ['Canada', 'Australia', 'United Kingdom', 'United States', 'Other'], center = '820', caption = 'Applications' }: { values?: number[]; labels?: string[]; center?: string; caption?: string }) {
  const total = values.reduce((sum, value) => sum + value, 0)
  if (!values.length || total <= 0) return <EmptyState title={`No ${caption.toLowerCase()} data`} compact />
  const segments = values.map((value, index) => {
    const dash = (value / total) * 100
    const offset = values.slice(0, index).reduce((sum, prior) => sum + (prior / total) * 100, 0)
    return <circle key={labels[index] ?? index} cx="50" cy="50" r="36" fill="none" stroke={DONUT_COLORS[index % DONUT_COLORS.length]} strokeWidth="14" strokeDasharray={`${dash} ${100 - dash}`} strokeDashoffset={-offset} pathLength="100" />
  })
  return <div className="donut-chart"><div className="donut-chart__visual"><svg viewBox="0 0 100 100" role="img" aria-label={`${caption} by category`}><g transform="rotate(-90 50 50)">{segments}</g></svg><div><b>{center}</b><small>{caption}</small></div></div><ul>{labels.map((label, index) => <li key={label}><i style={{ background: DONUT_COLORS[index % DONUT_COLORS.length] }} />{label}<b>{values[index]}%</b></li>)}</ul></div>
}
export function BarChart({ values = [34, 52, 45, 70, 61, 88], labels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] }: { values?: number[]; labels?: string[] }) {
  if (!values.length) return <EmptyState title="No chart data" compact />
  const max = Math.max(...values, 1)
  return <div className="bar-chart"><div className="bar-chart__bars">{values.map((value, index) => <div key={labels[index]}><span style={{ height: `${Math.max(4, value / max * 100)}%` }} title={`${value}`} /><small>{labels[index]}</small></div>)}</div><div className="chart-axis"><span>$0</span><span>$200k</span><span>$400k</span><span>$600k</span></div></div>
}
export function LineChart({ values = [28, 42, 38, 63, 71, 89], labels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] }: { values?: number[]; labels?: string[] }) {
  if (!values.length) return <EmptyState title="No chart data" compact />
  const points = values.map((value, index) => `${index * (100 / Math.max(1, values.length - 1))},${94 - value * 0.82}`).join(' ')
  return <div className="line-chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Monthly trend"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d50b18" stopOpacity=".2" /><stop offset="1" stopColor="#d50b18" stopOpacity="0" /></linearGradient></defs><polygon points={`0,100 ${points} 100,100`} fill="url(#chart-fill)" /><polyline points={points} fill="none" stroke="#d50b18" strokeWidth="2" vectorEffect="non-scaling-stroke" />{values.map((value, i) => <circle key={i} cx={i * (100 / Math.max(1, values.length - 1))} cy={94 - value * .82} r="1.5" fill="#fff" stroke="#d50b18" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}</svg><div className="line-chart__labels">{labels.map(label => <small key={label}>{label}</small>)}</div></div>
}
export function ProgressIndicator({ value, label, tone = 'danger' }: { value: number; label?: string; tone?: Tone }) {
  return <div className="progress-indicator">{label && <div><span>{label}</span><b>{value}%</b></div>}<div className="progress-track"><span className={`progress-fill tone-bg-${tone}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div></div>
}
export function CasePipeline({ stages = [{ label: 'Leads', value: 1248 }, { label: 'Qualified', value: 1086 }, { label: 'In progress', value: 1036 }, { label: 'Submitted', value: 820 }, { label: 'Decision received', value: 768 }] }: { stages?: { label: string; value: number }[] }) {
  if (!stages.length) return <EmptyState title="No pipeline stages" compact />
  return <div className="case-pipeline">{stages.map((stage, index) => <div key={stage.label} style={{ width: `${100 - index * 9}%` }}><b>{stage.label}</b><span>{stage.value.toLocaleString()}</span></div>)}</div>
}
export function Stepper({ steps, current = 0, onChange }: { steps: string[]; current?: number; onChange?: (step: number) => void }) {
  if (!steps.length) return <EmptyState title="No steps available" compact />
  return <ol className={`stepper${onChange ? ' stepper--interactive' : ''}`}>{steps.map((step, index) => <li key={step} className={index < current ? 'is-complete' : index === current ? 'is-current' : ''}>{onChange ? <button type="button" onClick={() => onChange(index)} aria-current={index === current ? 'step' : undefined}><span>{index < current ? <Check size={13} /> : index + 1}</span><small>{step}</small></button> : <><span>{index < current ? <Check size={13} /> : index + 1}</span><small>{step}</small></>}</li>)}</ol>
}
export function Timeline({ items }: { items: { title: string; detail?: string; date?: string }[] }) {
  if (!items.length) return <EmptyState title="No timeline activity" compact />
  return <ol className="timeline">{items.map((item, index) => <li key={`${item.title}-${index}`}><i /><div><b>{item.title}</b>{item.detail && <p>{item.detail}</p>}</div>{item.date && <time>{item.date}</time>}</li>)}</ol>
}
export function CalendarWidget({ month = 'December 2024', events = [{ day: 17, label: 'Client consultation' }, { day: 19, label: 'Document review' }, { day: 23, label: 'Visa interview' }] }: { month?: string; events?: { day: number; label: string }[] }) {
  const [monthDate, setMonthDate] = useState(() => {
    const parsedDate = new Date(`1 ${month}`)
    return Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate
  })
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const monthLabel = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const firstDay = (monthDate.getDay() + 6) % 7
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate()
  return <section className="calendar-widget"><header><button className="icon-button" aria-label="Previous month" onClick={() => setMonthDate(date => new Date(date.getFullYear(), date.getMonth() - 1, 1))}><ChevronLeft size={15} /></button><b>{monthLabel}</b><button className="icon-button" aria-label="Next month" onClick={() => setMonthDate(date => new Date(date.getFullYear(), date.getMonth() + 1, 1))}><ChevronRight size={15} /></button></header><div className="calendar-grid">{days.map((day, i) => <small key={`${day}-${i}`}>{day}</small>)}{Array.from({ length: 35 }, (_, i) => { const day = i - firstDay + 1; const isInMonth = day > 0 && day <= daysInMonth; return <span key={i} className={`${isInMonth && day === new Date().getDate() && monthDate.getMonth() === new Date().getMonth() ? 'is-today' : ''}${isInMonth && events.some(event => event.day === day) ? ' has-event' : ''}`}>{isInMonth ? day : ''}</span> })}</div><div className="calendar-events">{events.slice(0, 2).map(event => <div key={event.day}><i />{event.label}<small>{monthDate.toLocaleDateString('en-US', { month: 'short' })} {event.day}</small></div>)}</div></section>
}
export function ActivityFeed({ items = [{ title: 'Approval received', detail: 'Case #VS-4407 · Patel, N.', time: '2 min ago' }, { title: 'Application submitted', detail: 'Case #VS-4552 · Chen, L.', time: '15 min ago' }, { title: 'New client added', detail: 'Wilson, T.', time: '28 min ago' }] }: { items?: { title: string; detail: string; time: string }[] }) {
  if (!items.length) return <EmptyState title="No recent activity" compact />
  return <ul className="activity-feed">{items.map((item, index) => <li key={item.title}><span className={`activity-feed__icon tone-${index === 0 ? 'success' : 'info'}`}><Activity size={14} /></span><div><b>{item.title}</b><p>{item.detail}</p></div><time>{item.time}</time></li>)}</ul>
}

export function DocumentCard({ name, type = 'PDF', size = '2.4 MB', status = 'Ready' }: { name: string; type?: string; size?: string; status?: string }) {
  return <article className="document-card"><span className="document-card__icon"><FileText size={20} /></span><div><b>{name}</b><small>{type} · {size}</small></div><StatusBadge status={status} tone={status === 'Ready' ? 'success' : 'warning'} /><button className="icon-button" aria-label={`More actions for ${name}`}><Ellipsis size={17} /></button></article>
}
export function DocumentPreview({ title = 'Document preview', filename = 'passport_scan.pdf' }: { title?: string; filename?: string }) {
  return <section className="document-preview"><header><b>{title}</b><button className="icon-button" aria-label="Download document" disabled={!filename}><Download size={15} /></button></header>{filename ? <div className="document-preview__page"><File size={36} /><b>{filename}</b><small>Preview will appear here</small></div> : <EmptyState title="No document selected" compact />}</section>
}
export function DocumentChecklist({ items }: { items: { label: string; complete: boolean }[] }) {
  if (!items.length) return <EmptyState title="No checklist items" compact />
  return <ul className="document-checklist">{items.map(item => <li key={item.label}><span className={item.complete ? 'is-complete' : ''}>{item.complete ? <Check size={13} /> : <FileText size={13} />}</span>{item.label}<small>{item.complete ? 'Received' : 'Required'}</small></li>)}</ul>
}
export function DocumentStatusIndicator({ status = 'Pending' }: { status?: 'Approved' | 'Pending' | 'Rejected' | 'Under review' }) {
  const tone: Tone = status === 'Approved' ? 'success' : status === 'Rejected' ? 'danger' : status === 'Under review' ? 'info' : 'warning'
  return <StatusBadge status={status} tone={tone} />
}

export function Button({ children, variant = 'primary', size = 'md', disabled, loading, ...props }: StateProps & { children: ReactNode; variant?: 'primary' | 'outline' | 'ghost' | 'danger'; size?: 'sm' | 'md' } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button button--${variant} button--${size}${props.className ? ` ${props.className}` : ''}`} disabled={disabled || loading} {...props}>{loading && <span className="spinner" />}{children}</button>
}


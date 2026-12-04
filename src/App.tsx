import { lazy, Suspense, useEffect, useState } from 'react'
import {
  Activity, BriefcaseBusiness, CheckCircle2, CircleDollarSign,
  FileCheck2, FolderOpen, LayoutDashboard, Plane, Search,
  Users,
} from 'lucide-react'
import {
  ActionMenu, ActivityFeed, AppShell, BarChart, Breadcrumbs, Button, CalendarWidget, CasePipeline,
  ChartCard, CheckboxField, ColumnVisibilityMenu, ConfirmationDialog, ContentContainer,
  CurrencyField, DataTable, DateField, DateRangePicker, DocumentCard, DocumentChecklist,
  DocumentPreview, DocumentStatusIndicator, DonutChart, Drawer, DropdownMenu, EmailField,
  EmptyState, ErrorState, FileUpload, FilterPanel, FormActions, FormSection, KPICard,
  LineChart, LoadingSkeleton, Modal, MultiSelectField, PageHeader, PhoneField, Popover,
  PriorityBadge, ProgressIndicator, RadioField, SearchCommandPalette,
  SelectField, StatCard, StatusBadge, Stepper,
  TablePagination, TableToolbar, TextareaField, TextField, Timeline, Toast, Tooltip,
  Topbar, UserAvatar, ValidationMessage,
} from './components/ui'
import './App.css'
import CRMPage from './CRMPage'
import ClientPage from './ClientPage'
import AddClientPage from './AddClientPage'
import ClientGroupsPage from './ClientGroupsPage'
import VisaCasePage from './VisaCasePage'
import DashboardPage from './DashboardPage'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'

const ClientProfilePage = lazy(() => import('./ClientProfilePage'))
const DocumentsPage = lazy(() => import('./DocumentsPage'))
const DocumentManagementPage = lazy(() => import('./DocumentManagementPage'))
const DocumentChecklistsPage = lazy(() => import('./DocumentChecklistsPage'))
const DocumentRequestsPage = lazy(() => import('./DocumentRequestsPage'))
const DocumentReviewPage = lazy(() => import('./DocumentReviewPage'))
const DocumentTemplatesPage = lazy(() => import('./DocumentTemplatesPage'))
const AppointmentCalendarPage = lazy(() => import('./AppointmentCalendarPage'))
const UpcomingAppointmentsPage = lazy(() => import('./UpcomingAppointmentsPage'))
const InterviewPreparationPage = lazy(() => import('./InterviewPreparationPage'))
const ApplicationsPage = lazy(() => import('./ApplicationsPage'))
const SubmittedApplicationsPage = lazy(() => import('./SubmittedApplicationsPage'))
const ApplicationDecisionsPage = lazy(() => import('./ApplicationDecisionsPage'))
const InvoicePage = lazy(() => import('./InvoicePage'))
const PaymentsPage = lazy(() => import('./PaymentsPage'))
const ServicePackagesPage = lazy(() => import('./ServicePackagesPage'))
const ServiceRatesPage = lazy(() => import('./ServiceRatesPage'))
const AddServicePage = lazy(() => import('./AddServicePage'))
const ServiceCategoriesPage = lazy(() => import('./ServiceCategoriesPage'))
const ExecutiveDashboardPage = lazy(() => import('./ExecutiveDashboardPage'))
const PerformanceReportPage = lazy(() => import('./PerformanceReportPage'))
const GeneralSettingsPage = lazy(() => import('./GeneralSettingsPage'))
const TeamRolesPage = lazy(() => import('./TeamRolesPage'))
const IntegrationsPage = lazy(() => import('./IntegrationsPage'))
const FinancialReportPage = lazy(() => import('./FinancialReportPage'))
const AllVisaCasesPage = lazy(() => import('./AllVisaCasesPage'))
const CasePipelinePage = lazy(() => import('./CasePipelinePage'))

const SAMPLE_CLIENTS = [
  { id: '1', client: 'Emily Rogers', case: 'Study Visa · Canada', status: 'In progress', priority: 'High', owner: 'Sarah Collins' },
  { id: '2', client: 'Daniel Ahmed', case: 'Work Permit · Australia', status: 'Documents pending', priority: 'Medium', owner: 'Michael Lee' },
  { id: '3', client: 'Priya Sharma', case: 'Visitor Visa · UK', status: 'Approved', priority: 'Low', owner: 'Sarah Collins' },
]

const clientColumns = [
  { key: 'client', title: 'Client', render: (row: (typeof SAMPLE_CLIENTS)[number]) => <div className="client-cell"><UserAvatar name={row.client} size="sm" /><b>{row.client}</b></div> },
  { key: 'case', title: 'Visa case' },
  { key: 'status', title: 'Status', render: (row: (typeof SAMPLE_CLIENTS)[number]) => <StatusBadge status={row.status} tone={row.status === 'Approved' ? 'success' : row.status === 'In progress' ? 'info' : 'warning'} /> },
  { key: 'priority', title: 'Priority', render: (row: (typeof SAMPLE_CLIENTS)[number]) => <PriorityBadge priority={row.priority as 'Low' | 'Medium' | 'High'} /> },
  { key: 'owner', title: 'Counsellor' },
]

function SectionHeading({ title, detail }: { title: string; detail?: string }) {
  return <div className="section-heading"><div><h2>{title}</h2>{detail && <p>{detail}</p>}</div><span className="section-kicker">Reusable UI</span></div>
}

function Showcase() {
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [tableSearch, setTableSearch] = useState('')
  const [showcaseStep, setShowcaseStep] = useState(2)
  const [visibleColumns, setVisibleColumns] = useState(['Client', 'Visa case', 'Status', 'Priority', 'Counsellor'])
  const filteredClients = SAMPLE_CLIENTS.filter(client => Object.values(client).some(value => value.toLowerCase().includes(tableSearch.toLowerCase())))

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

  return (
    <AppShell
      sidebar={<WorkspaceSidebar active="Design System" showDesignSystem />}
      topbar={<Topbar onSearch={() => setCommandOpen(true)} />}
    >
      <ContentContainer>
        <Breadcrumbs items={['Platform', 'Design system']} />
        <PageHeader
          title="VisaERP Cloud Design System"
          description="A reusable, accessible UI foundation for every VisaERP module."
          icon={Plane}
          actions={<Button variant="outline" size="sm" onClick={() => setCommandOpen(true)}> <span className="key-icon">⌘</span> Quick search</Button>}
        />
        <div className="showcase-intro">
          <div><b>Premium enterprise interface · v1.0</b><p>Black, red and white visual language inspired by the approved VisaERP Cloud screens.</p></div>
          <span>Tokens · Components · Patterns</span>
        </div>

        <SectionHeading title="Design tokens" detail="Core visual variables are defined once in tokens.css." />
        <div className="showcase-grid">
          <section className="showcase-card showcase-span-7"><header><h3>Color palette & semantic status</h3><small>Brand / neutral / feedback</small></header>
            <div className="token-swatches">
              {[['Visa red', '#d20d1b'], ['Ink', '#17191d'], ['Canvas', '#f6f7f9'], ['Border', '#e3e5e9'], ['Success', '#18834a'], ['Warning', '#a56205'], ['Danger', '#c61b28'], ['Info', '#2464a7'], ['Sidebar', '#191a1e'], ['White', '#ffffff'], ['Muted', '#727783'], ['Soft red', '#fff0f1']].map(([label, color]) => <div className="token-swatch" key={label}><i style={{ background: color }} /><b>{label}</b><small>{color}</small></div>)}
            </div>
          </section>
          <section className="showcase-card showcase-span-5"><header><h3>Typography</h3><small>Segoe UI / Inter</small></header>
            <div className="type-sample"><small>Display</small><span style={{ fontSize: 22, fontWeight: 750 }}>Visa cases overview</span></div>
            <div className="type-sample"><small>Heading</small><span style={{ fontSize: 15, fontWeight: 700 }}>Section heading</span></div>
            <div className="type-sample"><small>Body</small><span style={{ fontSize: 12 }}>A clear, readable enterprise interface.</span></div>
            <div className="type-sample"><small>Caption</small><span style={{ fontSize: 10, color: 'var(--color-muted)' }}>Last updated 4 minutes ago</span></div>
          </section>
          <section className="showcase-card showcase-span-4"><header><h3>Spacing scale</h3><small>4px base unit</small></header>{[4, 8, 12, 16, 20, 24, 32, 40].map(size => <div className="space-sample" key={size}><span>{size}px</span><i style={{ width: size * 2 }} /></div>)}</section>
          <section className="showcase-card showcase-span-4"><header><h3>Shape & elevation</h3><small>Radius / shadow</small></header><div className="shape-samples"><span>Small <i className="radius-sm" /></span><span>Medium <i className="radius-md" /></span><span>Large <i className="radius-lg" /></span></div><div className="elevation-sample">Subtle card shadow</div></section>
          <section className="showcase-card showcase-span-4"><header><h3>Responsive & layout</h3><small>Adaptive workspace</small></header><div className="token-facts"><span>Sidebar <b>236 / 72 px</b></span><span>Topbar <b>58 / 52 px</b></span><span>Breakpoints <b>640 · 900 · 1200 px</b></span><span>Input / row <b>38 / 48 px</b></span><span>Layers <b>20 · 30 · 40 · 80 · 90</b></span></div></section>
        </div>

        <SectionHeading title="Layout & navigation" detail="The page frame scales down from a full enterprise workspace to mobile." />
        <div className="showcase-grid">
          <section className="showcase-card showcase-span-12"><header><h3>AppShell · Sidebar · SidebarGroup · SidebarItem · Topbar · Breadcrumbs · PageHeader · ContentContainer</h3><small>Current page layout</small></header>
            <div className="layout-preview"><span><LayoutDashboard size={15} /> Dark navigation · active red selection</span><span><Search size={15} /> Global search · tenant · notifications · profile</span><span><FolderOpen size={15} /> Breadcrumb context and page actions</span></div>
          </section>
        </div>

        <SectionHeading title="Data display" detail="Consistent KPI summaries, tables, feedback states and identity." />
        <div className="metric-grid">
          <KPICard label="Total leads" value="1,248" change="+12.6%" icon={Users} />
          <KPICard label="Active clients" value="892" change="+8.3%" icon={Users} tone="success" />
          <KPICard label="Open cases" value="1,036" change="+6.9%" icon={BriefcaseBusiness} tone="warning" />
          <KPICard label="Approvals" value="768" change="+14.2%" icon={CheckCircle2} tone="success" />
          <KPICard label="Revenue" value="$428,750" change="+18.4%" icon={CircleDollarSign} tone="info" />
          <KPICard label="Pending files" value="214" change="Needs attention" icon={FileCheck2} tone="danger" />
        </div>
        <div className="showcase-grid showcase-grid--data">
          <section className="showcase-card showcase-span-12"><header><h3>DataTable · TableToolbar · TablePagination · ColumnVisibilityMenu</h3><small>3 sample cases</small></header>
            <TableToolbar onSearch={setTableSearch}><ColumnVisibilityMenu columns={['Client', 'Visa case', 'Status', 'Priority', 'Counsellor']} visible={visibleColumns} onChange={column => setVisibleColumns(current => current.includes(column) ? current.filter(item => item !== column) : [...current, column])} /><Button variant="outline" size="sm">Export CSV</Button></TableToolbar>
            <DataTable columns={clientColumns.filter(column => visibleColumns.includes(column.title))} rows={filteredClients} />
            <TablePagination page={1} pages={1} total={filteredClients.length} />
          </section>
          <section className="showcase-card showcase-span-4"><header><h3>StatCard</h3></header><StatCard title="Cases completed" value="85.4%" detail="Up 4.2% this quarter" icon={CheckCircle2} tone="success"><ProgressIndicator value={85} /></StatCard></section>
          <section className="showcase-card showcase-span-4"><header><h3>StatusBadge · PriorityBadge</h3></header><div className="showcase-stack"><div className="button-row"><StatusBadge status="Approved" tone="success" /><StatusBadge status="In review" tone="info" /><StatusBadge status="Action needed" tone="warning" /></div><div className="button-row"><PriorityBadge priority="Low" /><PriorityBadge priority="Medium" /><PriorityBadge priority="High" /><PriorityBadge priority="Urgent" /></div></div></section>
          <section className="showcase-card showcase-span-4"><header><h3>UserAvatar · EmptyState</h3></header><div className="button-row"><UserAvatar name="James Carter" size="sm" online /><UserAvatar name="Sarah Collins" /><UserAvatar name="Michael Lee" size="lg" /><span>James Carter</span></div><EmptyState title="No documents yet" description="Uploaded files will appear here." compact /></section>
          <section className="showcase-card showcase-span-6"><header><h3>LoadingSkeleton · ErrorState</h3></header><div className="state-examples"><div><small>Loading state</small><LoadingSkeleton rows={3} /></div><ErrorState title="Could not load cases" description="Check your connection and try again." onRetry={() => undefined} /></div></section>
          <section className="showcase-card showcase-span-6"><header><h3>Data states</h3></header><div className="showcase-stack"><div className="state-panel state-panel--success"><CheckCircle2 size={17} /><div><strong>Changes saved</strong><p>Your case details are up to date.</p></div></div><EmptyState title="No activity to show" description="Recent updates will be listed here." compact /></div></section>
        </div>

        <SectionHeading title="Forms & validation" detail="Reusable fields with clear focus, error, success, disabled and required states." />
        <div className="showcase-grid">
          <section className="showcase-card showcase-span-8"><header><h3>Field components</h3><small>Label, hint, validation and native input semantics</small></header>
            <div className="field-grid">
              <TextField label="Full name" placeholder="Emily Rogers" required />
              <EmailField label="Email address" required success="Email address is available." />
              <PhoneField label="Phone number" placeholder="+1 (416) 555-0182" />
              <SelectField label="Visa category" options={[{ label: 'Select a category', value: '' }, { label: 'Study visa', value: 'study' }, { label: 'Work permit', value: 'work' }]} />
              <MultiSelectField label="Services" size={3} options={[{ label: 'Case assessment', value: 'assessment' }, { label: 'Document review', value: 'review' }, { label: 'Application filing', value: 'filing' }]} />
              <DateField label="Intake date" defaultValue="2025-05-01" />
              <CurrencyField label="Estimated fee" currency="CAD" defaultValue="2750" />
              <TextField label="Passport number" placeholder="P98237456" error="Please check the document number." />
              <TextField label="Disabled field" placeholder="Not editable" disabled />
              <TextField label="Loading validation" placeholder="Checking..." loading />
              <SelectField label="Loading options" loading options={[{ label: 'Loading options…', value: '' }]} />
              <div className="field"><label className="field__label">DateRangePicker</label><DateRangePicker /></div>
              <TextareaField label="Notes" placeholder="Add a note about this case..." rows={3} />
            </div>
          </section>
          <section className="showcase-card showcase-span-4"><header><h3>Choice & document fields</h3></header>
            <div className="showcase-stack"><CheckboxField label="Same as client" defaultChecked /><CheckboxField label="Include archived cases" hint="Show inactive records in results." /><CheckboxField label="Disabled option" disabled /><RadioField label="Application route" name="route" options={[{ label: 'Outside Canada', value: 'outside' }, { label: 'Inside Canada', value: 'inside' }]} /><FileUpload label="Upload passport" /><FileUpload label="Uploading passport…" loading /><FileUpload label="Passport upload failed" error="Choose a PDF document under 10 MB." /><FileUpload label="Passport ready" success="Passport file is ready to attach." /><ValidationMessage>There are 2 required documents missing.</ValidationMessage><ValidationMessage tone="success">All required fields are complete.</ValidationMessage></div>
          </section>
          <section className="showcase-card showcase-span-12"><header><h3>FormSection · FormActions</h3><small>Consistent form grouping and action placement</small></header>
            <FormSection title="Client information" description="Contact details for the primary client."><span className="form-readout"><UserAvatar name="Emily Rogers" size="sm" /> Emily Rogers · emily@example.com</span></FormSection>
            <FormActions><Button variant="outline">Cancel</Button><Button variant="outline">Save draft</Button><Button>Save changes</Button></FormActions>
          </section>
        </div>

        <SectionHeading title="Interactions" detail="Menus, dialogs, filtering, command search and feedback." />
        <div className="showcase-grid">
          <section className="showcase-card showcase-span-6"><header><h3>DropdownMenu · ActionMenu · Popover · Tooltip</h3></header>
            <div className="button-row"><DropdownMenu label="Account actions" /><ActionMenu><button>Assign counsellor</button><button>Download case</button><button className="is-danger">Archive case</button></ActionMenu><Popover label="Helpful hint"><b>Case reference</b><p>Unique reference used in documents and messages.</p></Popover><Tooltip label="More information about this field"><button className="icon-button" aria-label="Help"><Activity size={16} /></button></Tooltip></div>
          </section>
          <section className="showcase-card showcase-span-6"><header><h3>Modal · Drawer · ConfirmationDialog</h3></header>
            <div className="button-row"><Button onClick={() => setModalOpen(true)}>Open modal</Button><Button variant="outline" onClick={() => setDrawerOpen(true)}>Open drawer</Button><Button variant="outline" onClick={() => setConfirmOpen(true)}>Confirm action</Button></div>
            <Modal open={modalOpen} title="Add a new client" onClose={() => setModalOpen(false)} footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => setModalOpen(false)}>Continue</Button></>}><TextField label="Client name" placeholder="Enter client name" required /><p className="modal-description">Create a client profile to start a new visa case.</p></Modal>
            <Drawer open={drawerOpen} title="Case details" onClose={() => setDrawerOpen(false)}><div className="showcase-stack"><StatusBadge status="In progress" tone="info" /><h3>Study Visa · Canada</h3><p>Emily Rogers · Updated 2 hours ago</p><ProgressIndicator value={64} label="Application progress" /><Button onClick={() => setDrawerOpen(false)}>Done</Button></div></Drawer>
            <ConfirmationDialog open={confirmOpen} title="Archive this case?" description="This case will be removed from active work queues. You can restore it later." onCancel={() => setConfirmOpen(false)} onConfirm={() => { setConfirmOpen(false); setToastOpen(true) }} />
          </section>
          <section className="showcase-card showcase-span-6"><header><h3>SearchCommandPalette · Toast</h3></header><div className="button-row"><Button onClick={() => setCommandOpen(true)}><Search size={14} /> Open command palette <kbd>⌘ K</kbd></Button><Button variant="outline" onClick={() => setToastOpen(true)}>Show toast</Button></div>{toastOpen && <Toast message="Case archived successfully." onClose={() => setToastOpen(false)} />}</section>
          <section className="showcase-card showcase-span-6"><header><h3>FilterPanel · disabled / loading actions</h3></header><FilterPanel onApply={() => setToastOpen(true)} onReset={() => undefined}><SelectField label="Case status" options={[{ label: 'All statuses', value: 'all' }, { label: 'In progress', value: 'progress' }, { label: 'Approved', value: 'approved' }]} /><DateField label="Created after" /></FilterPanel><div className="button-row button-row--spaced"><Button loading>Saving...</Button><Button disabled>Unavailable</Button></div></section>
        </div>

        <SectionHeading title="Visualization & workflow" detail="Chart cards, pipeline views, progress and activity patterns." />
        <div className="showcase-grid">
          <ChartCard title="Applications by country"><DonutChart /></ChartCard>
          <ChartCard title="Revenue by month"><BarChart /></ChartCard>
          <ChartCard title="Revenue trend"><LineChart /></ChartCard>
          <section className="showcase-card showcase-span-4"><header><h3>CasePipeline</h3></header><CasePipeline /></section>
          <section className="showcase-card showcase-span-8"><header><h3>Stepper</h3></header><Stepper steps={['Client', 'Visa details', 'Applicants', 'Documents', 'Billing', 'Review']} current={showcaseStep} onChange={setShowcaseStep} /></section>
          <ChartCard title="Empty chart state" empty><LineChart values={[]} /></ChartCard>
          <section className="showcase-card showcase-span-4"><header><h3>ProgressIndicator</h3></header><div className="showcase-stack"><ProgressIndicator value={72} label="Overall completion" /><ProgressIndicator value={34} label="Documents received" tone="warning" /><ProgressIndicator value={100} label="Client profile" tone="success" /></div></section>
          <section className="showcase-card showcase-span-4"><header><h3>Timeline</h3></header><Timeline items={[{ title: 'Application submitted', detail: 'IRCC portal submission complete', date: 'Today' }, { title: 'Documents verified', detail: 'All mandatory files checked', date: 'Yesterday' }, { title: 'Case opened', detail: 'Study visa · Canada', date: 'Dec 12' }]} /></section>
          <section className="showcase-card showcase-span-4"><header><h3>CalendarWidget</h3></header><CalendarWidget /></section>
          <section className="showcase-card showcase-span-4"><header><h3>ActivityFeed</h3></header><ActivityFeed /></section>
        </div>

        <SectionHeading title="Documents" detail="Document identity, preview, requirements and review status." />
        <div className="showcase-grid">
          <section className="showcase-card showcase-span-5"><header><h3>DocumentCard · DocumentStatusIndicator</h3><DocumentStatusIndicator status="Under review" /></header><div className="document-stack"><DocumentCard name="Emily_Rogers_Passport.pdf" type="PDF" size="2.4 MB" status="Ready" /><DocumentCard name="Proof_of_Funds.pdf" type="PDF" size="1.8 MB" status="Review" /><DocumentCard name="Study_Permit_Form.pdf" type="PDF" size="3.1 MB" status="Missing" /></div></section>
          <section className="showcase-card showcase-span-3"><header><h3>DocumentChecklist</h3></header><DocumentChecklist items={[{ label: 'Passport copy', complete: true }, { label: 'Letter of acceptance', complete: true }, { label: 'Proof of funds', complete: false }, { label: 'Digital photograph', complete: false }]} /></section>
          <section className="showcase-card showcase-span-4"><header><h3>DocumentPreview</h3></header><DocumentPreview title="Selected document" /></section>
        </div>

        <div className="showcase-footer"><span>VisaERP Cloud UI System</span><span>Design tokens · Reusable React components · Accessible states</span></div>
      </ContentContainer>
      <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => { if (command === 'Create new visa case') window.location.href = '/visa-cases/new' }} />
    </AppShell>
  )
}

function App() {
  const path = window.location.pathname
  useEffect(() => {
    document.title = path === '/visa-cases/new'
      ? 'VisaERP Cloud · Create New Visa Case'
      : path === '/visa-cases'
        ? 'VisaERP Cloud · Visa Cases · All Cases'
        : path === '/visa-cases/pipeline'
          ? 'VisaERP Cloud · Visa Cases · Case Pipeline'
        : path === '/documents' || path.startsWith('/documents/')
          ? `VisaERP Cloud · Documents · ${path === '/documents' ? 'All Documents' : path === '/documents/checklists' ? 'Checklists' : path === '/documents/requests' ? 'Document Requests' : path === '/documents/review' ? 'Review & Verification' : path === '/documents/templates' ? 'Templates' : path.split('/').pop()?.replace(/^\w/, letter => letter.toUpperCase())}`
        : path === '/appointments/calendar'
          ? 'VisaERP Cloud · Appointments · Calendar'
        : path === '/appointments/upcoming'
          ? 'VisaERP Cloud · Appointments · Upcoming Appointments'
        : path === '/appointments/interview-preparation'
          ? 'VisaERP Cloud · Appointments · Interview Preparation'
      : path === '/applications'
        ? 'VisaERP Cloud · Applications · All Applications'
      : path === '/applications/submitted'
        ? 'VisaERP Cloud · Applications · Submitted Applications'
      : path === '/applications/decisions'
        ? 'VisaERP Cloud · Applications · Decision'
      : path === '/billing/invoices'
        ? 'VisaERP Cloud · Billing · Create Invoice'
      : path === '/billing/payments'
        ? 'VisaERP Cloud · Billing · Payments'
      : path === '/services/packages'
        ? 'VisaERP Cloud · Services · Service Packages'
      : path === '/services/rates'
        ? 'VisaERP Cloud · Services · Service Rates'
      : path === '/services/add'
        ? 'VisaERP Cloud · Services · Add Service'
      : path === '/services/categories'
        ? 'VisaERP Cloud · Services · Categories'
      : path === '/reports/executive-dashboard'
        ? 'VisaERP Cloud · Reports · Executive Dashboard'
      : path === '/reports/performance'
        ? 'VisaERP Cloud · Reports · Performance Report'
      : path === '/reports/financial'
        ? 'VisaERP Cloud · Reports · Financial Report'
      : path === '/settings/general'
        ? 'VisaERP Cloud · Settings · General Settings'
      : path === '/settings/team-roles'
        ? 'VisaERP Cloud · Settings · Team & Roles'
      : path === '/settings/integrations'
        ? 'VisaERP Cloud · Settings · Integrations'
      : path === '/design-system'
        ? 'VisaERP Cloud · Design System'
        : path === '/clients' || path === '/clients/add' || path === '/clients/profile' || path === '/clients/groups' || path === '/clients/documents'
            ? `VisaERP Cloud · Clients · ${path === '/clients/add' ? 'Add Client' : path === '/clients/profile' ? 'Client Profile' : path === '/clients/groups' ? 'Client Groups' : path === '/clients/documents' ? 'Documents' : 'All Clients'}`
        : path === '/crm' || path.startsWith('/crm/')
          ? `VisaERP Cloud · CRM${path === '/crm' ? '' : ` · ${path.split('/').pop()?.replace(/^\w/, letter => letter.toUpperCase())}`}`
        : 'VisaERP Cloud · Executive Dashboard'
  }, [path])
  if (path === '/design-system') return <Showcase />
  if (path === '/documents/checklists') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentChecklistsPage /></Suspense>
  if (path === '/documents/requests') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentRequestsPage /></Suspense>
  if (path === '/documents/review') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentReviewPage /></Suspense>
  if (path === '/documents/templates') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentTemplatesPage /></Suspense>
  if (path === '/appointments/calendar') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><AppointmentCalendarPage /></Suspense>
  if (path === '/appointments/upcoming') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><UpcomingAppointmentsPage /></Suspense>
  if (path === '/appointments/interview-preparation') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><InterviewPreparationPage /></Suspense>
  if (path === '/applications') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ApplicationsPage /></Suspense>
  if (path === '/applications/submitted') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><SubmittedApplicationsPage /></Suspense>
  if (path === '/applications/decisions') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ApplicationDecisionsPage /></Suspense>
  if (path === '/billing/invoices') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><InvoicePage /></Suspense>
  if (path === '/billing/payments') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><PaymentsPage /></Suspense>
  if (path === '/services/packages') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ServicePackagesPage /></Suspense>
  if (path === '/services/rates') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ServiceRatesPage /></Suspense>
  if (path === '/services/add') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><AddServicePage /></Suspense>
  if (path === '/services/categories') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ServiceCategoriesPage /></Suspense>
  if (path === '/reports/executive-dashboard') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ExecutiveDashboardPage /></Suspense>
  if (path === '/reports/performance') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><PerformanceReportPage /></Suspense>
  if (path === '/reports/financial') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><FinancialReportPage /></Suspense>
  if (path === '/settings/general') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><GeneralSettingsPage /></Suspense>
  if (path === '/settings/team-roles') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><TeamRolesPage /></Suspense>
  if (path === '/settings/integrations') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><IntegrationsPage /></Suspense>
  if (path === '/documents' || path.startsWith('/documents/')) return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentManagementPage /></Suspense>
  if (path === '/clients/profile') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><ClientProfilePage /></Suspense>
  if (path === '/clients/documents') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><DocumentsPage /></Suspense>
  if (path === '/visa-cases') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><AllVisaCasesPage /></Suspense>
  if (path === '/visa-cases/pipeline') return <Suspense fallback={<div className="app-route-loading"><LoadingSkeleton rows={4} /></div>}><CasePipelinePage /></Suspense>
  if (path === '/clients/groups') return <ClientGroupsPage />
  if (path === '/clients/add') return <AddClientPage />
  if (path === '/clients') return <ClientPage />
  if (path === '/visa-cases/new') return <VisaCasePage />
  if (path === '/crm' || path.startsWith('/crm/')) return <CRMPage />
  return <DashboardPage />
}

export default App

import { useState } from 'react'
import {
  Activity, BriefcaseBusiness, CalendarDays, FileCheck2, FileText, Grid2X2, Layers3,
  Settings, UserRound, UserPlus, Users, UsersRound, WalletCards, X,
  type LucideIcon,
} from 'lucide-react'
import { Sidebar, SidebarItem } from './ui'

type MenuItem = { label: string; href?: string; icon?: LucideIcon }
type NavigationItem = { label: string; icon: typeof Users; href?: string; children?: MenuItem[] }

const items: NavigationItem[] = [
  { label: 'Dashboard', icon: Grid2X2, href: '/' },
  { label: 'CRM', icon: Users, children: [
    { label: 'Overview', href: '/crm' },
    { label: 'Leads', href: '/crm/leads' },
    { label: 'Deals', href: '/crm/deals' },
    { label: 'Contacts', href: '/crm/contacts' },
    { label: 'Companies', href: '/crm/companies' },
    { label: 'Activities', href: '/crm/activities' },
    { label: 'Campaigns', href: '/crm/campaigns' },
    { label: 'Reports', href: '/crm/reports' },
  ] },
  { label: 'Clients', icon: Users, children: [
    { label: 'All Clients', href: '/clients', icon: UsersRound },
    { label: 'Add Client', href: '/clients/add', icon: UserPlus },
    { label: 'Client Profile', href: '/clients/profile', icon: UserRound },
    { label: 'Client Groups', href: '/clients/groups', icon: UserRound },
    { label: 'Documents', href: '/clients/documents', icon: FileText },
  ] },
  { label: 'Visa Cases', icon: BriefcaseBusiness, children: [
    { label: 'All Cases', href: '/visa-cases' },
    { label: 'Case Pipeline', href: '/visa-cases/pipeline' },
    { label: 'Create Case', href: '/visa-cases/new' },
  ] },
  { label: 'Documents', icon: FileText, children: [
    { label: 'All Documents', href: '/documents' },
    { label: 'Document Checklists', href: '/documents/checklists' },
    { label: 'Document Requests', href: '/documents/requests' },
    { label: 'Review & Verification', href: '/documents/review' },
    { label: 'Templates', href: '/documents/templates' },
  ] },
  { label: 'Applications', icon: FileCheck2, children: [{ label: 'All Applications', href: '/applications' }, { label: 'Submitted Applications', href: '/applications/submitted' }, { label: 'Decisions', href: '/applications/decisions' }] },
  { label: 'Appointments', icon: CalendarDays, children: [{ label: 'Calendar', href: '/appointments/calendar' }, { label: 'Upcoming Appointments', href: '/appointments/upcoming' }, { label: 'Interview Preparation', href: '/appointments/interview-preparation' }] },
  { label: 'Services', icon: Layers3, children: [{ label: 'Service Packages', href: '/services/packages' }, { label: 'Service Rates', href: '/services/rates' }, { label: 'Add Service', href: '/services/add' }, { label: 'Categories' }] },
  { label: 'Billing', icon: WalletCards, children: [{ label: 'Invoices', href: '/billing/invoices' }, { label: 'Payments', href: '/billing/payments' }] },
  { label: 'Reports', icon: Activity, children: [{ label: 'Executive Dashboard', href: '/reports/executive-dashboard' }, { label: 'Performance Reports', href: '/reports/performance' }, { label: 'Financial Reports', href: '/reports/financial' }] },
  { label: 'Settings', icon: Settings, children: [{ label: 'General Settings', href: '/settings/general' }, { label: 'Team & Roles', href: '/settings/team-roles' }, { label: 'Integrations', href: '/settings/integrations' }] },
]

function SidebarArtwork() {
  return <div className="sidebar-art workspace-sidebar-art" aria-hidden="true">
    <svg viewBox="0 0 220 168" fill="none">
      <g stroke="currentColor" strokeWidth="1.1" opacity=".27">
        <path d="M12 43 23 34l11 3 6-7 12 4 8-8 12 4 6 8 15 3 8-5 15 4 8 10-10 5-7 9-17-1-5 8-13-3-7 6-12-5-8 3-10-10-12-3-5-8-9-5z" />
        <path d="m60 93 9 2 7 11 2 13-7 15-6-4-1-15-6-10zM108 87l9-4 16 4 8 10-3 15-12 9-14-2-8-14zM148 95l12-5 16 7 3 12-10 10-16-2-8-9zM183 115l10-4 10 5-3 8-12-1z" />
      </g>
      <path d="M-5 154c39-27 90-29 133-21 34 6 62 12 99-2" stroke="#dc1723" strokeWidth="2" opacity=".7" />
      <path d="m167 121 32-13-10 12 11 3-19 1-7 8-1-8-6-3z" fill="#f3f4f6" />
      <g fill="#e9b9bd" opacity=".34">
        <path d="M7 162h37v-31h-5v-10H29v8h-4v-18H11v18H7zM48 162h37v-44H70v-19H58v19h-7zM91 162h25v-37H91zM120 162h37v-30h-5v-15h-9v15h-5v-23h-9v23h-9zM161 162h43v-42h-12v-15h-9v15h-5v-9h-10v9h-7z" />
      </g>
    </svg>
  </div>
}

export function WorkspaceSidebar({ active = 'Dashboard', open = false, onClose, onNavigate, showDesignSystem = false }: { active?: string; open?: boolean; onClose?: () => void; onNavigate?: (item: string) => void; showDesignSystem?: boolean }) {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const caseRoute = path === '/visa-cases' || path === '/visa-cases/new' || path === '/visa-cases/pipeline'
  const crmRoute = path === '/crm' || path.startsWith('/crm/')
  const clientRoute = path === '/clients' || path === '/clients/add' || path === '/clients/profile' || path === '/clients/groups' || path === '/clients/documents'
  const documentRoute = path === '/documents' || path.startsWith('/documents/')
  const appointmentRoute = path === '/appointments/calendar' || path === '/appointments/upcoming' || path === '/appointments/interview-preparation'
  const applicationRoute = path === '/applications'
  const submittedApplicationsRoute = path === '/applications/submitted'
  const decisionsRoute = path === '/applications/decisions'
  const invoiceRoute = path === '/billing/invoices'
  const paymentsRoute = path === '/billing/payments'
  const servicesRoute = path === '/services/packages' || path === '/services/rates' || path === '/services/add'
  const executiveDashboardRoute = path === '/reports/executive-dashboard'
  const performanceReportRoute = path === '/reports/performance'
  const financialReportRoute = path === '/reports/financial'
  const generalSettingsRoute = path === '/settings/general'
  const teamRolesRoute = path === '/settings/team-roles'
  const integrationsRoute = path === '/settings/integrations'
  const crmChildren = items.find(item => item.label === 'CRM')?.children ?? []
  const clientChildren = items.find(item => item.label === 'Clients')?.children ?? []
  const documentChildren = items.find(item => item.label === 'Documents')?.children ?? []
  const routeActive = caseRoute ? 'Visa Cases' : crmRoute ? 'CRM' : clientRoute ? 'Clients' : documentRoute ? 'Documents' : applicationRoute || submittedApplicationsRoute || decisionsRoute ? 'Applications' : appointmentRoute ? 'Appointments' : servicesRoute ? 'Services' : invoiceRoute || paymentsRoute ? 'Billing' : executiveDashboardRoute || performanceReportRoute || financialReportRoute ? 'Reports' : generalSettingsRoute || teamRolesRoute || integrationsRoute ? 'Settings' : active
  const routeChild = clientRoute
    ? path === '/clients/add' ? 'Add Client' : clientChildren.find(child => child.href === path)?.label ?? ''
    : caseRoute
    ? path === '/visa-cases' ? 'All Cases' : path === '/visa-cases/pipeline' ? 'Case Pipeline' : 'Create Case'
    : crmRoute
      ? crmChildren.find(child => child.href === path)?.label ?? ''
      : documentRoute
        ? documentChildren.find(child => child.href === path)?.label ?? ''
      : appointmentRoute
        ? path === '/appointments/upcoming' ? 'Upcoming Appointments' : path === '/appointments/interview-preparation' ? 'Interview Preparation' : 'Calendar'
        : applicationRoute
          ? 'All Applications'
        : submittedApplicationsRoute
          ? 'Submitted Applications'
          : decisionsRoute
            ? 'Decisions'
            : invoiceRoute
              ? 'Invoices'
              : paymentsRoute
                ? 'Payments'
                  : servicesRoute
                    ? path === '/services/rates' ? 'Service Rates' : path === '/services/add' ? 'Add Service' : 'Service Packages'
                    : executiveDashboardRoute
                      ? 'Executive Dashboard'
                      : performanceReportRoute
                        ? 'Performance Reports'
                        : financialReportRoute
                          ? 'Financial Reports'
      : generalSettingsRoute
        ? 'General Settings'
      : teamRolesRoute
        ? 'Team & Roles'
      : integrationsRoute
        ? 'Integrations'
      : ''
  const [activeParent, setActiveParent] = useState(routeActive)
  const [expandedModule, setExpandedModule] = useState<string | null>(caseRoute || crmRoute || clientRoute || documentRoute || appointmentRoute || applicationRoute || submittedApplicationsRoute || decisionsRoute || invoiceRoute || paymentsRoute || servicesRoute || executiveDashboardRoute || performanceReportRoute || financialReportRoute || generalSettingsRoute || teamRolesRoute || integrationsRoute ? routeActive : null)
  const [activeChild, setActiveChild] = useState(routeChild)

  const selectChild = (parent: string, child: MenuItem) => {
    setActiveParent(parent)
    setActiveChild(child.label)
    if (child.href) window.location.href = child.href
    onClose?.()
  }

  return <Sidebar className={`workspace-sidebar${open ? ' workspace-sidebar-open' : ''}`} footer={<SidebarArtwork />}>
    {onClose && <button className="workspace-sidebar-close" aria-label="Close menu" onClick={onClose}><X size={17} /></button>}
    <div className="workspace-sidebar-nav">
      {items.map(({ label, icon, href, children }) => {
        const expandable = Boolean(children?.length)
        const expanded = expandedModule === label
        return <div className="sidebar-module" key={label}>
          <SidebarItem
            icon={icon}
            active={activeParent === label}
            expandable={expandable}
            expanded={expanded}
            onClick={() => {
              if (!expandable) {
                if (href && href !== window.location.pathname) window.location.href = href
                onNavigate?.(label)
                return
              }
              const changingModule = activeParent !== label
              setActiveParent(label)
              if (expandedModule === label) setExpandedModule(null)
              else {
                if (changingModule) setActiveChild('')
                setExpandedModule(label)
              }
            }}
          >{label}</SidebarItem>
          {expandable && <div className={`sidebar-submenu${expanded ? ' is-expanded' : ''}`} aria-hidden={!expanded} inert={!expanded}>
            <div className="sidebar-submenu__items">
              {children?.map(child => <button
                type="button"
                key={child.label}
                className={`sidebar-subitem${activeParent === label && activeChild === child.label ? ' is-active' : ''}`}
                aria-current={activeParent === label && activeChild === child.label ? 'page' : undefined}
                onClick={() => selectChild(label, child)}
              >{child.icon && <child.icon size={14} aria-hidden="true" />}<span>{child.label}</span></button>)}
            </div>
          </div>}
        </div>
      })}
      {showDesignSystem && <SidebarItem icon={Grid2X2} active={activeParent === 'Design System'} onClick={() => {
        if (window.location.pathname !== '/design-system') window.location.href = '/design-system'
        onClose?.()
      }}>Design System</SidebarItem>}
    </div>
  </Sidebar>
}

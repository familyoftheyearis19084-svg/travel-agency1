import { useState } from 'react'
import { Grid2X2, X } from 'lucide-react'
import { Sidebar, SidebarItem } from './ui'
import { workspaceNavigation, type MenuItem } from './navigation'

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
  const servicesRoute = path === '/services/packages' || path === '/services/rates' || path === '/services/add' || path === '/services/categories'
  const executiveDashboardRoute = path === '/reports/executive-dashboard'
  const performanceReportRoute = path === '/reports/performance'
  const financialReportRoute = path === '/reports/financial'
  const generalSettingsRoute = path === '/settings/general'
  const teamRolesRoute = path === '/settings/team-roles'
  const integrationsRoute = path === '/settings/integrations'
  const crmChildren = workspaceNavigation.find(item => item.label === 'CRM')?.children ?? []
  const clientChildren = workspaceNavigation.find(item => item.label === 'Clients')?.children ?? []
  const documentChildren = workspaceNavigation.find(item => item.label === 'Documents')?.children ?? []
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
                    ? path === '/services/rates' ? 'Service Rates' : path === '/services/add' ? 'Add Service' : path === '/services/categories' ? 'Categories' : 'Service Packages'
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

  return <Sidebar className={`workspace-sidebar${open ? ' workspace-sidebar-open' : ''}`}>
    {onClose && <button className="workspace-sidebar-close" aria-label="Close menu" onClick={onClose}><X size={17} /></button>}
    <div className="workspace-sidebar-nav">
      {workspaceNavigation.map(({ label, icon, href, children }) => {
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

import {
  Activity, BriefcaseBusiness, CalendarDays, FileCheck2, FileText, Grid2X2, Layers3,
  Settings, UserRound, UserPlus, Users, UsersRound, WalletCards, type LucideIcon,
} from 'lucide-react'

export type MenuItem = { label: string; href?: string; icon?: LucideIcon; quickLink?: boolean }
export type NavigationItem = { label: string; icon: LucideIcon; href?: string; children?: MenuItem[]; quickLinks?: MenuItem[] }

export const workspaceNavigation: NavigationItem[] = [
  { label: 'Dashboard', icon: Grid2X2, href: '/', quickLinks: [
    { label: 'All Clients', href: '/clients', icon: UsersRound },
    { label: 'All Cases', href: '/visa-cases', icon: BriefcaseBusiness },
    { label: 'Applications', href: '/applications', icon: FileCheck2 },
    { label: 'Calendar', href: '/appointments/calendar', icon: CalendarDays },
  ] },
  { label: 'CRM', icon: Users, children: [
    { label: 'Overview', href: '/crm', quickLink: true },
    { label: 'Leads', href: '/crm/leads', quickLink: true },
    { label: 'Deals', href: '/crm/deals', quickLink: true },
    { label: 'Contacts', href: '/crm/contacts', quickLink: true },
    { label: 'Companies', href: '/crm/companies' },
    { label: 'Activities', href: '/crm/activities' },
    { label: 'Campaigns', href: '/crm/campaigns' },
    { label: 'Reports', href: '/crm/reports' },
  ] },
  { label: 'Clients', icon: Users, children: [
    { label: 'All Clients', href: '/clients', icon: UsersRound, quickLink: true },
    { label: 'Add Client', href: '/clients/add', icon: UserPlus, quickLink: true },
    { label: 'Client Profile', href: '/clients/profile', icon: UserRound },
    { label: 'Client Groups', href: '/clients/groups', icon: UserRound, quickLink: true },
    { label: 'Documents', href: '/clients/documents', icon: FileText, quickLink: true },
  ] },
  { label: 'Visa Cases', icon: BriefcaseBusiness, children: [
    { label: 'All Cases', href: '/visa-cases', quickLink: true },
    { label: 'Case Pipeline', href: '/visa-cases/pipeline', quickLink: true },
    { label: 'Create Case', href: '/visa-cases/new', quickLink: true },
  ] },
  { label: 'Documents', icon: FileText, children: [
    { label: 'All Documents', href: '/documents', quickLink: true },
    { label: 'Document Checklists', href: '/documents/checklists' },
    { label: 'Document Requests', href: '/documents/requests', quickLink: true },
    { label: 'Review & Verification', href: '/documents/review', quickLink: true },
    { label: 'Templates', href: '/documents/templates' },
  ] },
  { label: 'Applications', icon: FileCheck2, children: [
    { label: 'All Applications', href: '/applications', quickLink: true },
    { label: 'Submitted Applications', href: '/applications/submitted', quickLink: true },
    { label: 'Decisions', href: '/applications/decisions', quickLink: true },
  ] },
  { label: 'Appointments', icon: CalendarDays, children: [
    { label: 'Calendar', href: '/appointments/calendar', quickLink: true },
    { label: 'Upcoming Appointments', href: '/appointments/upcoming', quickLink: true },
    { label: 'Interview Preparation', href: '/appointments/interview-preparation', quickLink: true },
  ] },
  { label: 'Services', icon: Layers3, children: [
    { label: 'Service Packages', href: '/services/packages', quickLink: true },
    { label: 'Service Rates', href: '/services/rates', quickLink: true },
    { label: 'Add Service', href: '/services/add', quickLink: true },
    { label: 'Categories', href: '/services/categories', quickLink: true },
  ] },
  { label: 'Billing', icon: WalletCards, children: [
    { label: 'Invoices', href: '/billing/invoices', quickLink: true },
    { label: 'Payments', href: '/billing/payments', quickLink: true },
  ] },
  { label: 'Reports', icon: Activity, children: [
    { label: 'Executive Dashboard', href: '/reports/executive-dashboard', quickLink: true },
    { label: 'Performance Reports', href: '/reports/performance', quickLink: true },
    { label: 'Financial Reports', href: '/reports/financial', quickLink: true },
  ] },
  { label: 'Settings', icon: Settings, children: [
    { label: 'General Settings', href: '/settings/general', quickLink: true },
    { label: 'Team & Roles', href: '/settings/team-roles', quickLink: true },
    { label: 'Integrations', href: '/settings/integrations', quickLink: true },
  ] },
]

import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownToLine, ArrowRight, BarChart3, Bell, BriefcaseBusiness, Building2, CalendarCheck, CalendarPlus,
  CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Coins, FileText,
  CircleX, Columns3, Filter, Handshake, Home, LayoutGrid, List, Mail, Menu,
  Eye,   Globe2, Layers3, MapPin, Megaphone, MoreHorizontal, Phone, Play, Plus, Rocket, Search, Settings2, Target, TrendingUp, Trophy, UserRound, Users,
} from 'lucide-react'
import { AppShell, Button, ConfirmationDialog, Modal, SearchCommandPalette, StatusBadge, TextField, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './CRMPage.css'

type CRMRecord = {
  id: string
  name: string
  detail: string
  email?: string
  program?: string
  countryInterest?: string
  contactType?: string
  company?: string
  phone?: string
  location?: string
  industry?: string
  primaryContact?: string
  activityType?: string
  relatedTo?: string
  priority?: string
  campaignObjective?: string
  campaignStartDate?: string
  campaignEndDate?: string
  campaignLeads?: string
  campaignConversions?: string
  campaignBudget?: string
  campaignROI?: string
  reportCategory?: string
  reportFormat?: string
  reportLastGenerated?: string
  source: string
  status: string
  value: string
  next: string
  owner: string
}

const crmTabs = [
  { label: 'Overview', path: '/crm' },
  { label: 'Leads', path: '/crm/leads' },
  { label: 'Deals', path: '/crm/deals' },
  { label: 'Contacts', path: '/crm/contacts' },
  { label: 'Companies', path: '/crm/companies' },
  { label: 'Activities', path: '/crm/activities' },
  { label: 'Campaigns', path: '/crm/campaigns' },
  { label: 'Reports', path: '/crm/reports' },
]

const leads: CRMRecord[] = [
  { id: 'L-4587', name: 'Emily Rogers', email: 'emily.rogers@email.com', detail: 'Student Visa – Canada', program: "Master's in Data Science", countryInterest: 'Canada', source: 'Website', status: 'New Lead', value: '$12,000', next: 'Dec 28, 2026', owner: 'Sarah Collins' },
  { id: 'L-4489', name: 'Daniel Ahmed', email: 'daniel.ahmed@email.com', detail: 'Work Visa – UK', program: 'Skilled Worker Visa', countryInterest: 'United Kingdom', source: 'Referral', status: 'Contacted', value: '$8,500', next: 'Dec 25, 2026', owner: 'Michael Lee' },
  { id: 'L-4552', name: 'Priya Sharma', email: 'priya.sharma@email.com', detail: 'Permanent Residency – Canada', program: 'Express Entry (FSW)', countryInterest: 'Canada', source: 'Social Media', status: 'Qualified', value: '$24,000', next: 'Jan 10, 2027', owner: 'Sarah Collins' },
  { id: 'L-4407', name: 'Michael Lee', email: 'michael.lee@email.com', detail: 'Business Visa – Australia', program: 'Business Innovation (Subclass 188)', countryInterest: 'Australia', source: 'Campaign', status: 'Proposal', value: '$15,000', next: 'Jan 05, 2027', owner: 'Daniel Ahmed' },
  { id: 'L-4391', name: 'Noah Bennett', email: 'noah.bennett@email.com', detail: 'Investor Visa – Canada', program: 'Start-up Visa', countryInterest: 'Canada', source: 'Website', status: 'Negotiation', value: '$28,000', next: 'Jan 12, 2027', owner: 'Sarah Collins' },
  { id: 'L-4360', name: 'Sophia Reed', email: 'sophia.reed@email.com', detail: 'Family Visa – UK', program: 'Spouse Visa', countryInterest: 'United Kingdom', source: 'Partner', status: 'Won', value: '$18,500', next: 'Completed', owner: 'Sarah Collins' },
  { id: 'L-4348', name: 'Ethan Brooks', email: 'ethan.brooks@email.com', detail: 'Study Visa – Australia', program: "Bachelor's in Business", countryInterest: 'Australia', source: 'Event', status: 'Lost', value: '$14,000', next: '—', owner: 'Michael Lee' },
  { id: 'L-4321', name: 'Ava Mitchell', email: 'ava.mitchell@email.com', detail: 'Work Visa – USA', program: 'H-1B Specialty Occupation', countryInterest: 'United States', source: 'Website', status: 'Qualified', value: '$32,000', next: 'Jan 18, 2027', owner: 'Sarah Collins' },
]

const contacts: CRMRecord[] = [
  { id: 'C-10458', name: 'Emily Rogers', email: 'emily@rogersedu.co.uk', contactType: 'Client', company: 'Rogers Education Ltd', phone: '+44 7712 345678', location: 'London, UK', detail: 'Study Visa – Canada', source: 'Website', status: 'Active', value: '$12,000', next: 'Dec 28, 2026', owner: 'Sarah Collins' },
  { id: 'C-10882', name: 'Daniel Ahmed', email: 'daniel@techsolutions.com', contactType: 'Prospect', company: 'Tech Solutions Ltd', phone: '+1 647 890 2211', location: 'Toronto, CA', detail: 'Work Visa – UK', source: 'Referral', status: 'Active', value: '$8,500', next: 'Dec 25, 2026', owner: 'Michael Lee' },
  { id: 'C-11024', name: 'Priya Sharma', email: 'priya@brightfuture.in', contactType: 'Client', company: 'Bright Future Group', phone: '+91 98123 45678', location: 'Delhi, IN', detail: 'Permanent Residency', source: 'Social Media', status: 'Active', value: '$24,000', next: 'Jan 10, 2027', owner: 'Sarah Collins' },
  { id: 'C-10682', name: 'Michael Lee', email: 'michael@leefamily.ca', contactType: 'Partner', company: 'Lee Family Holdings', phone: '+1 416 555 0198', location: 'Toronto, CA', detail: 'Family Visa – UK', source: 'Referral', status: 'Active', value: '$18,500', next: 'Jan 15, 2027', owner: 'Daniel Ahmed' },
  { id: 'C-11106', name: 'Noah Bennett', email: 'noah@bennettholdings.com', contactType: 'Client', company: 'Bennett Holdings', phone: '+61 412 345 678', location: 'Sydney, AU', detail: 'Investor Visa – Australia', source: 'Website', status: 'Active', value: '$28,000', next: 'Jan 12, 2027', owner: 'Sarah Collins' },
  { id: 'C-10318', name: 'Sarah Collins', email: 'sarah@collinseducation.co.uk', contactType: 'Client', company: 'Collins Education', phone: '+44 7911 223344', location: 'Manchester, UK', detail: 'Study Visa – Canada', source: 'Partner', status: 'Inactive', value: '$14,000', next: 'Completed', owner: 'James Carter' },
  { id: 'C-11208', name: 'Olivia Brown', email: 'olivia@brownfamily.ca', contactType: 'Prospect', company: 'Brown Family', phone: '+1 604 778 9012', location: 'Vancouver, CA', detail: 'Family Visa – Canada', source: 'Referral', status: 'Active', value: '$18,500', next: 'Dec 18, 2026', owner: 'Michael Lee' },
  { id: 'C-11412', name: 'Kevin Martin', email: 'kevin@martingroup.com', contactType: 'Client', company: 'Martin Group', phone: '+1 202 555 0177', location: 'Washington, US', detail: 'Study Visa – USA', source: 'Campaign', status: 'Active', value: '$20,000', next: 'Dec 21, 2026', owner: 'Sarah Collins' },
  { id: 'C-11526', name: 'William Scott', email: 'william@scottindustries.co.uk', contactType: 'Partner', company: 'Scott Industries', phone: '+44 7700 900123', location: 'Birmingham, UK', detail: 'Work Visa – UK', source: 'Website', status: 'Active', value: '$26,000', next: 'Dec 15, 2026', owner: 'Daniel Ahmed' },
  { id: 'C-11702', name: 'Ava Mitchell', email: 'ava@edunext.com.au', contactType: 'Client', company: 'EduNext', phone: '+61 489 123 456', location: 'Melbourne, AU', detail: 'Study Visa – Australia', source: 'Event', status: 'Active', value: '$32,000', next: 'Jan 18, 2027', owner: 'Sarah Collins' },
]

const companies: CRMRecord[] = [
  { id: 'CO-0214', name: 'Rogers Education Ltd', detail: 'Education Consulting', industry: 'Education Consulting', primaryContact: 'Emily Rogers', email: 'emily@rogersedu.co.uk', phone: '+44 7712 345678', location: 'London, UK', contactType: 'Client', source: 'Website', status: 'Active', value: '$12,000', next: 'Dec 28, 2026', owner: 'Sarah Collins' },
  { id: 'CO-0192', name: 'Bright Future Group', detail: 'Education & Immigration', industry: 'Education & Immigration', primaryContact: 'Priya Sharma', email: 'priya@brightfuture.in', phone: '+91 98323 45678', location: 'Delhi, IN', contactType: 'Partner', source: 'Referral', status: 'Active', value: '$24,000', next: 'Jan 10, 2027', owner: 'Sarah Collins' },
  { id: 'CO-0178', name: 'Collins Education', detail: 'Education Consulting', industry: 'Education Consulting', primaryContact: 'Sarah Collins', email: 'sarah@collinsedu.ca', phone: '+44 7911 223344', location: 'Manchester, UK', contactType: 'Client', source: 'Partner', status: 'Active', value: '$14,000', next: 'Completed', owner: 'James Carter' },
  { id: 'CO-0161', name: 'Maple Global Services', detail: 'Immigration Services', industry: 'Immigration Services', primaryContact: 'Michael Lee', email: 'michael@mapleglobal.ca', phone: '+1 416 555 0198', location: 'Toronto, CA', contactType: 'Client', source: 'Referral', status: 'Active', value: '$18,500', next: 'Jan 15, 2027', owner: 'Daniel Ahmed' },
  { id: 'CO-0154', name: 'Bennett Holdings', detail: 'Education Solutions', industry: 'Education Solutions', primaryContact: 'Noah Bennett', email: 'noah@bennettholdings.com', phone: '+61 412 345 678', location: 'Sydney, AU', contactType: 'Partner', source: 'Website', status: 'Active', value: '$28,000', next: 'Jan 12, 2027', owner: 'Sarah Collins' },
  { id: 'CO-0148', name: 'EduNext Partners', detail: 'Education & Training', industry: 'Education & Training', primaryContact: 'Ava Mitchell', email: 'ava@edunext.com.au', phone: '+61 480 123 456', location: 'Melbourne, AU', contactType: 'Client', source: 'Event', status: 'Inactive', value: '$32,000', next: 'Completed', owner: 'Sarah Collins' },
  { id: 'CO-0136', name: 'Turner Immigration Inc', detail: 'Immigration Consulting', industry: 'Immigration Consulting', primaryContact: 'Daniel Turner', email: 'daniel@turnerimmigration.ca', phone: '+1 604 778 9012', location: 'Vancouver, CA', contactType: 'Client', source: 'Campaign', status: 'Active', value: '$16,500', next: 'Dec 22, 2026', owner: 'Michael Lee' },
  { id: 'CO-0129', name: 'Brown Family Group', detail: 'Immigration & Settlement', industry: 'Immigration & Settlement', primaryContact: 'Olivia Brown', email: 'olivia@brownfamily.ca', phone: '+1 647 778 9012', location: 'Vancouver, CA', contactType: 'Prospect', source: 'Referral', status: 'Active', value: '$18,500', next: 'Dec 18, 2026', owner: 'Michael Lee' },
  { id: 'CO-0117', name: 'Carter Logistics', detail: 'Relocation & Settlement', industry: 'Relocation & Settlement', primaryContact: 'James Carter', email: 'james@carterlogistics.com', phone: '+1 289 555 0177', location: 'Brampton, CA', contactType: 'Vendor', source: 'Website', status: 'Active', value: '$20,000', next: 'Jan 05, 2027', owner: 'James Carter' },
  { id: 'CO-0108', name: 'Scott Industries', detail: 'Business Immigration', industry: 'Business Immigration', primaryContact: 'William Scott', email: 'william@scottindustries.co.uk', phone: '+44 7700 900123', location: 'Birmingham, UK', contactType: 'Partner', source: 'Website', status: 'Active', value: '$26,000', next: 'Dec 15, 2026', owner: 'Daniel Ahmed' },
]

const recordsByTab: Record<string, CRMRecord[]> = {
  Leads: leads,
  Deals: [
    { ...leads[0], id: 'D-1208', name: 'Rogers Family Study Visa', status: 'Proposal' },
    { ...leads[1], id: 'D-1203', name: 'Ahmed Work Permit', status: 'Negotiation' },
    { ...leads[2], id: 'D-1198', name: 'Sharma Permanent Residency', status: 'Qualified' },
    { ...leads[4], id: 'D-1186', name: 'Bennett Investor Visa', status: 'Won' },
  ],
  Contacts: contacts,
  Companies: companies,
  Activities: [
    { ...leads[0], id: 'ACT-1286', name: 'Client Consultation – Study Visa', detail: 'Emily Rogers · L-4587', relatedTo: 'Emily Rogers · L-4587', activityType: 'Consultation', status: 'Completed', priority: 'High', next: 'Today, 11:00 AM', owner: 'Sarah Collins' },
    { ...leads[1], id: 'ACT-1285', name: 'Follow-up on Documents', detail: 'Daniel Ahmed · L-4489', relatedTo: 'Daniel Ahmed · L-4489', activityType: 'Follow-up', status: 'In Progress', priority: 'Medium', next: 'Today, 02:00 PM', owner: 'Michael Lee' },
    { ...leads[2], id: 'ACT-1284', name: 'Call with Prospective Client', detail: 'Bright Future Group', relatedTo: 'Bright Future Group', activityType: 'Call', status: 'Scheduled', priority: 'High', next: 'Tomorrow, 10:30 AM', owner: 'James Carter' },
    { ...leads[3], id: 'ACT-1283', name: 'Document Review – PGWP', detail: 'Priya Sharma · L-4552', relatedTo: 'Priya Sharma · L-4552', activityType: 'Document Review', status: 'Pending', priority: 'Medium', next: 'Dec 19, 2026, 04:00 PM', owner: 'Ava Mitchell' },
    { ...leads[4], id: 'ACT-1282', name: 'Team Meeting – Case Pipeline', detail: 'Internal – CRM Team', relatedTo: 'Internal – CRM Team', activityType: 'Meeting', status: 'Scheduled', priority: 'Medium', next: 'Dec 19, 2026, 02:00 PM', owner: 'William Scott' },
    { ...leads[5], id: 'ACT-1281', name: 'Send Updated Offer Letter', detail: 'Michael Lee · L-4407', relatedTo: 'Michael Lee · L-4407', activityType: 'Email', status: 'Completed', priority: 'Low', next: 'Dec 18, 2026, 05:00 PM', owner: 'Sarah Collins' },
    { ...leads[6], id: 'ACT-1280', name: 'Follow-up – Employer Verification', detail: 'Collins Education', relatedTo: 'Collins Education', activityType: 'Follow-up', status: 'In Progress', priority: 'High', next: 'Dec 18, 2026, 11:30 AM', owner: 'Daniel Turner' },
    { ...leads[7], id: 'ACT-1279', name: 'Client Meeting – Work Visa', detail: 'Noah Bennett · L-4391', relatedTo: 'Noah Bennett · L-4391', activityType: 'Meeting', status: 'Completed', priority: 'Medium', next: 'Dec 17, 2026, 03:00 PM', owner: 'Olivia Brown' },
    { ...leads[0], id: 'ACT-1278', name: 'Email – Application Update', detail: 'Turner Immigration Inc', relatedTo: 'Turner Immigration Inc', activityType: 'Email', status: 'Completed', priority: 'Low', next: 'Dec 17, 2026, 10:00 AM', owner: 'James Carter' },
    { ...leads[2], id: 'ACT-1277', name: 'Initial Client Call – PR Pathway', detail: 'Rogers Education Ltd', relatedTo: 'Rogers Education Ltd', activityType: 'Call', status: 'Completed', priority: 'High', next: 'Dec 16, 2026, 04:30 PM', owner: 'Priya Sharma' },
  ],
  Campaigns: [
    { ...leads[0], id: 'CAM-042', name: 'Canada Study Visa – Fall Intake', detail: 'Generate Leads', campaignObjective: 'Generate Leads', source: 'Facebook', status: 'Active', next: 'Nov 01 – Nov 30', campaignStartDate: 'Nov 01', campaignEndDate: 'Nov 30', campaignLeads: '1,240', campaignConversions: '86', campaignBudget: 'CAD 2,000', campaignROI: '+320%', owner: 'Sarah Collins' },
    { ...leads[1], id: 'CAM-041', name: 'UK Work Visa Promotion', detail: 'Lead Generation', campaignObjective: 'Lead Generation', source: 'Google Ads', status: 'Active', next: 'Nov 05 – Dec 05', campaignStartDate: 'Nov 05', campaignEndDate: 'Dec 05', campaignLeads: '936', campaignConversions: '64', campaignBudget: 'CAD 1,500', campaignROI: '+280%', owner: 'Michael Lee' },
    { ...leads[2], id: 'CAM-040', name: 'Australia PR Awareness', detail: 'Build Awareness', campaignObjective: 'Build Awareness', source: 'Instagram', status: 'Scheduled', next: 'Nov 25 – Dec 25', campaignStartDate: 'Nov 25', campaignEndDate: 'Dec 25', campaignLeads: '—', campaignConversions: '—', campaignBudget: 'CAD 1,200', campaignROI: '—', owner: 'Priya Sharma' },
    { ...leads[3], id: 'CAM-039', name: 'Student Visa Webinar', detail: 'Drive Registrations', campaignObjective: 'Drive Registrations', source: 'LinkedIn', status: 'Completed', next: 'Oct 10 – Oct 20', campaignStartDate: 'Oct 10', campaignEndDate: 'Oct 20', campaignLeads: '512', campaignConversions: '47', campaignBudget: 'CAD 800', campaignROI: '+410%', owner: 'Daniel Ahmed' },
    { ...leads[4], id: 'CAM-038', name: 'Family Visa – UK', detail: 'Lead Generation', campaignObjective: 'Lead Generation', source: 'TikTok', status: 'Paused', next: 'Nov 01 – Nov 15', campaignStartDate: 'Nov 01', campaignEndDate: 'Nov 15', campaignLeads: '280', campaignConversions: '19', campaignBudget: 'CAD 600', campaignROI: '+160%', owner: 'Sarah Collins' },
    { ...leads[5], id: 'CAM-037', name: 'Permanent Residency 2027', detail: 'Lead Generation', campaignObjective: 'Generate Leads', source: 'Email', status: 'Draft', next: 'Not scheduled', campaignLeads: '—', campaignConversions: '—', campaignBudget: 'CAD 1,000', campaignROI: '—', owner: 'Marketing Team' },
  ],
  Reports: [
    { ...leads[0], id: 'RPT-014', name: 'Leads Summary Report', detail: 'Overview of total leads, sources, and conversion trends.', reportCategory: 'Lead Reports', reportFormat: 'PDF', reportLastGenerated: 'Nov 20, 2026 10:24 AM', source: 'Lead Reports', status: 'Ready', value: 'PDF', next: 'Nov 20, 2026 10:24 AM', owner: 'CRM Analytics' },
    { ...leads[1], id: 'RPT-013', name: 'Deals Pipeline Report', detail: 'Deal stages, values, and win/loss analysis.', reportCategory: 'Deal Reports', reportFormat: 'Excel', reportLastGenerated: 'Nov 19, 2026 04:30 PM', source: 'Deal Reports', status: 'Ready', value: 'Excel', next: 'Nov 19, 2026 04:30 PM', owner: 'CRM Analytics' },
    { ...leads[2], id: 'RPT-012', name: 'Client Activity Report', detail: 'Client interactions, meetings, and follow-ups.', reportCategory: 'Client Reports', reportFormat: 'PDF', reportLastGenerated: 'Nov 18, 2026 11:12 AM', source: 'Client Reports', status: 'Ready', value: 'PDF', next: 'Nov 18, 2026 11:12 AM', owner: 'CRM Analytics' },
    { ...leads[3], id: 'RPT-011', name: 'Campaign Performance Report', detail: 'Marketing campaign results and ROI.', reportCategory: 'Campaign Reports', reportFormat: 'Excel', reportLastGenerated: 'Nov 15, 2026 02:45 PM', source: 'Campaign Reports', status: 'Ready', value: 'Excel', next: 'Nov 15, 2026 02:45 PM', owner: 'CRM Analytics' },
    { ...leads[4], id: 'RPT-010', name: 'Revenue Report', detail: 'Revenue, fees, and financial performance summary.', reportCategory: 'Financial Reports', reportFormat: 'PDF', reportLastGenerated: 'Nov 10, 2026 09:20 AM', source: 'Financial Reports', status: 'Ready', value: 'PDF', next: 'Nov 10, 2026 09:20 AM', owner: 'CRM Analytics' },
  ],
}

const pipeline = [
  { name: 'New Lead', count: 489, tone: 'gray', cards: [{ visa: 'Student Visa – Canada', person: 'Emily Rogers', date: 'Dec 28, 2026', value: '$12,000' }, { visa: 'Work Visa – UK', person: 'Daniel Ahmed', date: 'Dec 30, 2026', value: '$8,500' }] },
  { name: 'Qualified', count: 236, tone: 'blue', cards: [{ visa: 'Permanent Residency', person: 'Priya Sharma', date: 'Jan 10, 2027', value: '$24,000' }, { visa: 'Business Visa', person: 'Michael Lee', date: 'Jan 05, 2027', value: '$15,000' }] },
  { name: 'Proposal', count: 160, tone: 'yellow', cards: [{ visa: 'Investor Visa – Australia', person: 'Noah Bennett', date: 'Jan 12, 2027', value: '$28,000' }, { visa: 'Family Visa – UK', person: 'Sophia Reed', date: 'Jan 15, 2027', value: '$18,500' }] },
  { name: 'Negotiation', count: 128, tone: 'purple', cards: [{ visa: 'Skilled Worker – Canada', person: 'Ethan Brooks', date: 'Jan 18, 2027', value: '$32,000' }, { visa: 'Study Visa – Australia', person: 'Ava Mitchell', date: 'Jan 20, 2027', value: '$14,000' }] },
  { name: 'Won', count: 214, tone: 'green', cards: [{ visa: 'Work Visa – USA', person: 'Liam Carter', date: 'Dec 21, 2026', value: '$36,000' }, { visa: 'Student Visa – UK', person: 'Sarah Collins', date: 'Dec 18, 2026', value: '$14,000' }] },
]

const interactions = [
  { type: 'email', title: 'Email sent to Emily Rogers', detail: 'Proposal for Canada Study Visa', time: '10:24 AM' },
  { type: 'call', title: 'Call with Daniel Ahmed', detail: 'Discussed document requirements', time: 'Yesterday' },
  { type: 'meeting', title: 'Meeting with Priya Sharma', detail: 'In-person consultation (Toronto)', time: 'Dec 15' },
  { type: 'note', title: 'Follow-up for Michael Lee', detail: 'Pending documents submission', time: 'Dec 14' },
]

const leadInteractions = [
  { type: 'email', title: 'Email sent to Emily Rogers', detail: 'Study Visa – Canada information pack', time: '10:24 AM' },
  { type: 'call', title: 'Call with Daniel Ahmed', detail: 'Discussed UK work visa eligibility', time: 'Yesterday' },
  { type: 'meeting', title: 'Meeting with Priya Sharma', detail: 'Initial consultation (Toronto)', time: 'Dec 15' },
  { type: 'note', title: 'Proposal sent to Michael Lee', detail: 'Business Visa – Australia (Subclass 188)', time: 'Dec 14' },
]

const leadActivities: Array<[string, string, string]> = [
  ['Follow-up Call – Emily Rogers', 'Today, 11:00 AM', 'red'],
  ['Document Review – Daniel Ahmed', 'Today, 02:00 PM', 'yellow'],
  ['Client Meeting – Priya Sharma', 'Tomorrow, 10:30 AM', 'blue'],
  ['Proposal Discussion – Michael Lee', 'Dec 19, 04:00 PM', 'purple'],
]

type DealCardData = { id: string; visa: string; person: string; company: string; date: string; value: string; stage: string }

const dealStages: { name: string; count: number; value: string; tone: string; cards: DealCardData[] }[] = [
  { name: 'New', count: 48, value: '$96,500', tone: 'gray', cards: [
    { id: 'D-1208', visa: 'Student Visa – Canada', person: 'Emily Rogers', company: 'Individual', date: 'Dec 28, 2026', value: '$12,000', stage: 'New' },
    { id: 'D-1205', visa: 'Work Visa – UK', person: 'Daniel Ahmed', company: 'Tech Solutions Ltd', date: 'Dec 30, 2026', value: '$8,500', stage: 'New' },
    { id: 'D-1201', visa: 'Business Visa – UAE', person: 'Ayesha Khan', company: 'Khan Exports', date: 'Jan 05, 2027', value: '$16,000', stage: 'New' },
  ] },
  { name: 'Qualified', count: 36, value: '$124,000', tone: 'blue', cards: [
    { id: 'D-1198', visa: 'Permanent Residency', person: 'Priya Sharma', company: 'Bright Future Group', date: 'Jan 10, 2027', value: '$24,000', stage: 'Qualified' },
    { id: 'D-1194', visa: 'Family Visa – UK', person: 'Michael Lee', company: 'Lee Family', date: 'Jan 15, 2027', value: '$18,500', stage: 'Qualified' },
    { id: 'D-1189', visa: 'Study Visa – Australia', person: 'Ava Mitchell', company: 'EduNext', date: 'Jan 18, 2027', value: '$32,000', stage: 'Qualified' },
  ] },
  { name: 'Proposal', count: 28, value: '$102,500', tone: 'yellow', cards: [
    { id: 'D-1185', visa: 'Investor Visa – Canada', person: 'Noah Bennett', company: 'Bennett Holdings', date: 'Jan 12, 2027', value: '$28,000', stage: 'Proposal' },
    { id: 'D-1182', visa: 'Skilled Worker – Germany', person: 'Ethan Brooks', company: 'Global Manpower', date: 'Jan 20, 2027', value: '$22,500', stage: 'Proposal' },
    { id: 'D-1179', visa: 'Business Visa – USA', person: 'Sophia Reed', company: 'Reed Enterprises', date: 'Jan 25, 2027', value: '$52,000', stage: 'Proposal' },
  ] },
  { name: 'Negotiation', count: 16, value: '$76,250', tone: 'purple', cards: [
    { id: 'D-1176', visa: 'Work Visa – Australia', person: 'Liam Carter', company: 'Carter Logistics', date: 'Jan 05, 2027', value: '$15,000', stage: 'Negotiation' },
    { id: 'D-1172', visa: 'Study Visa – Canada', person: 'Sarah Collins', company: 'Collins Education', date: 'Jan 08, 2027', value: '$14,000', stage: 'Negotiation' },
    { id: 'D-1168', visa: 'Express Entry – Canada', person: 'Priya Sharma', company: 'Sharma Holdings', date: 'Jan 12, 2027', value: '$47,250', stage: 'Negotiation' },
  ] },
  { name: 'Won', count: 214, value: '$428,750', tone: 'green', cards: [
    { id: 'D-1164', visa: 'Study Visa – USA', person: 'Kevin Martin', company: 'Martin Group', date: 'Dec 21, 2026', value: '$20,000', stage: 'Won' },
    { id: 'D-1160', visa: 'Family Visa – Canada', person: 'Olivia Brown', company: 'Brown Family', date: 'Dec 18, 2026', value: '$18,500', stage: 'Won' },
    { id: 'D-1157', visa: 'Work Visa – UK', person: 'William Scott', company: 'Scott Industries', date: 'Dec 15, 2026', value: '$26,000', stage: 'Won' },
  ] },
]

function CRMTopbar({ onMenuClick, onSearchClick, searchPlaceholder = 'Search leads, clients, deals, contacts...' }: { onMenuClick: () => void; onSearchClick: () => void; searchPlaceholder?: string }) {
  return <header className="crm-topbar">
    <button className="crm-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={19} /></button>
    <label className="crm-global-search"><Search size={16} /><input placeholder={searchPlaceholder} onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="crm-topbar-spacer" />
    <button className="crm-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="crm-top-select crm-branch-select"><span className="crm-pin">●</span><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="crm-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="crm-top-icon crm-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="crm-top-divider" />
    <button className="crm-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function Growth({ children }: { children: string }) {
  return <span className="crm-growth"><TrendingUp size={11} />{children}</span>
}

function KpiCard({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: typeof Users }) {
  return <article className="crm-kpi"><div className="crm-kpi-icon"><Icon size={20} /></div><div className="crm-kpi-copy"><span>{label}</span><strong>{value}</strong></div><Growth>{change}</Growth></article>
}

function PipelineBoard() {
  const [period, setPeriod] = useState('This Month')
  return <section className="crm-panel crm-pipeline-panel">
    <header className="crm-panel-header"><div><Users size={18} /><h2>Sales Pipeline</h2><CircleHelp size={13} className="crm-muted-icon" /></div><div className="crm-panel-tools"><select aria-label="Pipeline period" value={period} onChange={event => setPeriod(event.target.value)}><option>This Month</option><option>This Quarter</option><option>This Year</option></select><button aria-label="Filter pipeline"><Filter size={15} /></button></div></header>
    <div className="crm-pipeline-grid">{pipeline.map(stage => <div className="crm-pipeline-column" key={stage.name}>
      <header className={`crm-stage-heading ${stage.tone}`}><b>{stage.name}</b><span>({stage.count})</span></header>
      {stage.cards.map(card => <article className="crm-deal-card" key={card.person + card.visa}>
        <b>{card.visa}</b><span><UserRound size={12} />{card.person}</span><span><CalendarDays size={12} />{card.date}</span><strong>{card.value}</strong>
      </article>)}
      {stage.name === 'Won' && <Check className="crm-won-check" size={16} />}
    </div>)}</div>
  </section>
}

function RecentInteractions({ items = interactions }: { items?: typeof interactions }) {
  return <section className="crm-panel crm-interactions">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Recent Interactions</h2></div><button className="crm-text-action">View All <ArrowRight size={13} /></button></header>
    <ul>{items.map((item, index) => {
      const Icon = item.type === 'email' ? Mail : item.type === 'call' ? Phone : item.type === 'meeting' ? CalendarDays : FileText
      return <li key={item.title}><i className={`crm-timeline-dot dot-${index}`} /><span className="crm-interaction-icon"><Icon size={16} /></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></li>
    })}</ul>
  </section>
}

function QuickActions({ onAddLead, leadsPage = false }: { onAddLead: () => void; leadsPage?: boolean }) {
  const secondAction = leadsPage ? 'Assign Owner' : 'Add Client'
  const fourthAction = leadsPage ? 'Schedule Follow-up' : 'Schedule Activity'
  return <section className="crm-panel crm-quick-actions">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Quick Actions</h2></div></header>
    <div className="crm-quick-grid">
      <button onClick={onAddLead}><Users size={21} /><span>Add Lead</span></button>
      <a href="/crm/deals"><Handshake size={21} /><span>Create Deal</span></a>
      <a href={leadsPage ? '/crm/leads?owner=unassigned' : '/crm/contacts'}><UserRound size={21} /><span>{secondAction}</span></a>
      <a href="/crm/activities"><CalendarDays size={21} /><span>{fourthAction}</span></a>
    </div>
  </section>
}

function UpcomingActivities({ items }: { items?: Array<[string, string, string]> }) {
  const activities = [
    ['Client Consultation – Emily Rogers', 'Today, 11:00 AM', 'red'],
    ['Document Review – Daniel Ahmed', 'Today, 02:00 PM', 'yellow'],
    ['Follow-up Call – Priya Sharma', 'Tomorrow, 10:30 AM', 'blue'],
    ['Meeting – Michael Lee (Toronto)', 'Dec 19, 04:00 PM', 'purple'],
  ] as Array<[string, string, string]>
  return <section className="crm-panel crm-upcoming">
    <header className="crm-panel-header"><div><CalendarDays size={17} /><h2>Upcoming Activities</h2></div><a className="crm-text-action" href="/crm/activities">View Calendar <ArrowRight size={13} /></a></header>
    <ul>{(items ?? activities).map(([title, time, tone]) => <li key={title}><i className={tone} /><b>{title}</b><time>{time}</time></li>)}</ul>
  </section>
}

function LeadsTable({ rows = leads, variant = 'Leads' }: { rows?: CRMRecord[]; variant?: string }) {
  const labels = variant === 'Deals'
    ? ['Deal ID', 'Deal Name', 'Visa Type', 'Source', 'Stage', 'Deal Value', 'Expected Close', 'Owner']
    : variant === 'Contacts'
      ? ['Contact ID', 'Contact Name', 'Email Address', 'Source', 'Status', 'Lifetime Value', 'Next Activity', 'Owner']
      : variant === 'Companies'
        ? ['Company ID', 'Company Name', 'Industry / Location', 'Source', 'Status', 'Potential Value', 'Next Activity', 'Owner']
        : variant === 'Activities'
          ? ['Activity ID', 'Activity', 'Contact / Details', 'Type', 'Status', 'Duration', 'Date', 'Owner']
          : variant === 'Campaigns'
            ? ['Campaign ID', 'Campaign Name', 'Channel / Reach', 'Source', 'Status', 'Engagement', 'End Date', 'Owner']
            : variant === 'Reports'
              ? ['Report ID', 'Report Name', 'Description', 'Category', 'Status', 'Key Result', 'Last Updated', 'Owner']
              : ['Lead ID', 'Client Name', 'Visa Type', 'Source', 'Status', 'Expected Value', 'Next Activity', 'Owner']
  return <div className="crm-table-scroll"><table className="crm-table"><thead><tr><th><input type="checkbox" aria-label={`Select all ${variant.toLowerCase()}`} /></th>{labels.map(label => <th key={label}>{label}</th>)}<th aria-label="Actions" /></tr></thead><tbody>{rows.map(row => <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.name}`} /></td><td>{row.id}</td><td><b>{row.name}</b></td><td>{row.detail}</td><td><span className={`crm-source source-${row.source.toLowerCase().replace(/\s/g, '-')}`}>{row.source}</span></td><td><StatusBadge status={row.status} tone={row.status === 'Won' || row.status === 'Active' || row.status === 'Ready' || row.status === 'Completed' ? 'success' : row.status === 'Proposal' ? 'warning' : row.status === 'New Lead' ? 'neutral' : 'info'} /></td><td><b>{row.value}</b></td><td><span className="crm-date"><CalendarDays size={12} />{row.next}</span></td><td><span className="crm-owner"><UserAvatar name={row.owner} size="sm" />{row.owner}</span></td><td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div>
}

function RecentLeads({ rows, onViewAll }: { rows: CRMRecord[]; onViewAll: () => void }) {
  return <section className="crm-panel crm-leads-panel">
    <header className="crm-panel-header"><div><Users size={18} /><h2>Leads (Recent)</h2></div><button className="crm-text-action" onClick={onViewAll}>View All <ArrowRight size={13} /></button></header>
    <LeadsTable rows={rows} />
  </section>
}

function Overview({ onAddLead, onViewAll, leadsRows }: { onAddLead: () => void; onViewAll: () => void; leadsRows: CRMRecord[] }) {
  return <>
    <div className="crm-kpis">
      <KpiCard label="Total Leads" value="1,248" change="+12.6%" icon={Users} />
      <KpiCard label="Active Deals" value="321" change="+10.9%" icon={Handshake} />
      <KpiCard label="Won Deals" value="214" change="+15.8%" icon={Trophy} />
      <KpiCard label="Deal Value" value="$428,750" change="+18.4%" icon={Coins} />
      <KpiCard label="Clients" value="892" change="+8.3%" icon={Users} />
    </div>
    <div className="crm-overview-grid">
      <div className="crm-overview-main"><PipelineBoard /><RecentLeads rows={leadsRows.slice(0, 5)} onViewAll={onViewAll} /></div>
      <aside className="crm-overview-aside"><RecentInteractions /><QuickActions onAddLead={onAddLead} /><UpcomingActivities /></aside>
    </div>
  </>
}

function LeadStatus({ status }: { status: string }) {
  const tone = status === 'New Lead' ? 'new' : status === 'Contacted' ? 'contacted' : status === 'Qualified' ? 'qualified' : status === 'Proposal' ? 'proposal' : status === 'Negotiation' ? 'negotiation' : status === 'Won' ? 'won' : 'lost'
  return <span className={`crm-lead-status ${tone}`}>{status}</span>
}

function LeadsWorkspace({ rows, onAddLead }: { rows: CRMRecord[]; onAddLead: () => void }) {
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('')
  const [status, setStatus] = useState('')
  const [country, setCountry] = useState('')
  const [owner, setOwner] = useState('')
  const [dateRange, setDateRange] = useState('')
  const [pageSize, setPageSize] = useState(8)
  const filtered = useMemo(() => rows.filter(row => {
    const text = `${row.id} ${row.name} ${row.email ?? ''} ${row.detail} ${row.program ?? ''}`.toLowerCase()
    return text.includes(query.toLowerCase())
      && (!source || row.source === source)
      && (!status || row.status === status)
      && (!country || row.countryInterest === country)
      && (!owner || row.owner === owner)
  }), [rows, query, source, status, country, owner])
  const clearFilters = () => {
    setQuery('')
    setSource('')
    setStatus('')
    setCountry('')
    setOwner('')
    setDateRange('')
  }
  const visibleRows = filtered.slice(0, pageSize)

  return <>
    <div className="crm-kpis crm-lead-kpis">
      <KpiCard label="Total Leads" value="1,248" change="+12.6%" icon={Users} />
      <KpiCard label="Qualified Leads" value="236" change="+18.0%" icon={UserRound} />
      <KpiCard label="Converted Leads" value="214" change="+15.8%" icon={Trophy} />
      <KpiCard label="Pipeline Value" value="$428,750" change="+18.4%" icon={Coins} />
      <KpiCard label="Pending Follow-ups" value="87" change="+6.1%" icon={CalendarDays} />
    </div>
    <div className="crm-leads-workspace">
      <section className="crm-lead-list">
        <div className="crm-lead-filters">
          <label className="crm-lead-search"><Search size={15} /><input placeholder="Search leads by name, email, phone, or ID..." aria-label="Search leads by name, email, phone, or ID" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select aria-label="Filter by source" value={source} onChange={event => setSource(event.target.value)}><option value="">Source</option>{['Website', 'Referral', 'Social Media', 'Campaign', 'Partner', 'Event'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by status" value={status} onChange={event => setStatus(event.target.value)}><option value="">Status</option>{['New Lead', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by country interest" value={country} onChange={event => setCountry(event.target.value)}><option value="">Country Interest</option>{['Canada', 'United Kingdom', 'Australia', 'United States'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by owner" value={owner} onChange={event => setOwner(event.target.value)}><option value="">Owner</option>{['Sarah Collins', 'Michael Lee', 'Daniel Ahmed'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by date range" value={dateRange} onChange={event => setDateRange(event.target.value)}><option value="">Date Range</option><option>Last 7 Days</option><option>Last 30 Days</option><option>This Quarter</option></select>
          <button className="crm-filter-button" aria-label="More lead filters"><Filter size={15} /></button>
          <button className="crm-reset-filters" onClick={clearFilters}>Reset</button>
        </div>
        <section className="crm-panel crm-lead-table-panel">
          <header className="crm-panel-header"><div><Users size={18} /><h2>Leads (1,248)</h2></div></header>
          <div className="crm-table-scroll">
            <table className="crm-table crm-lead-table"><thead><tr><th><input type="checkbox" aria-label="Select all leads" /></th><th>Lead ID</th><th>Lead Name</th><th>Interested Program /<br />Visa Type</th><th>Source</th><th>Status</th><th>Expected Value</th><th>Next Activity</th><th>Owner</th><th>Actions</th></tr></thead>
              <tbody>{visibleRows.map(row => <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.name}`} /></td><td>{row.id}</td><td><span className="crm-lead-name"><b>{row.name}</b><small>{row.email ?? 'Email not provided'}</small></span></td><td><span className="crm-lead-program"><b>{row.detail}</b><small>{row.program ?? 'Program details pending'}</small></span></td><td><span className={`crm-source source-${row.source.toLowerCase().replace(/\s/g, '-')}`}>{row.source}</span></td><td><LeadStatus status={row.status} /></td><td><b>{row.value}</b></td><td>{row.next === 'Completed' ? <span className="crm-completed"><CheckCircle2 size={13} />Completed</span> : row.next === '—' ? '—' : <span className="crm-date"><CalendarDays size={12} />{row.next}</span>}</td><td><span className="crm-lead-owner"><UserAvatar name={row.owner} size="sm" /></span></td><td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={17} /></button></td></tr>)}
                {!visibleRows.length && <tr><td className="crm-lead-empty" colSpan={10}>No leads match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <footer className="crm-lead-pagination"><span>Showing <b>{visibleRows.length ? 1 : 0}–{visibleRows.length}</b> of <b>1,248</b> leads</span><div className="crm-page-controls"><label>Show <select value={pageSize} onChange={event => setPageSize(Number(event.target.value))}><option value={8}>8 per page</option><option value={10}>10 per page</option><option value={25}>25 per page</option></select></label><button aria-label="First page" disabled><ChevronLeft size={13} /><ChevronLeft size={13} /></button><button aria-label="Previous page" disabled><ChevronLeft size={14} /></button><button className="is-current">1</button><button disabled>2</button><button disabled>3</button><button disabled>4</button><button disabled>5</button><span>…</span><button disabled>156</button><button aria-label="Next page" disabled><ChevronRight size={14} /></button><button aria-label="Last page" disabled><ChevronRight size={13} /><ChevronRight size={13} /></button></div></footer>
        </section>
      </section>
      <aside className="crm-overview-aside crm-lead-aside"><RecentInteractions items={leadInteractions} /><QuickActions onAddLead={onAddLead} leadsPage /><UpcomingActivities items={leadActivities} /></aside>
    </div>
  </>
}

function DealCard({ deal }: { deal: DealCardData }) {
  return <article className="crm-kanban-card">
    <header><b>{deal.visa}</b><button aria-label={`More actions for ${deal.visa}`}><MoreHorizontal size={16} /></button></header>
    <span><UserRound size={13} />{deal.person}</span>
    <span><Building2 size={13} />{deal.company}</span>
    <span><CalendarDays size={13} />{deal.date}</span>
    <strong>{deal.value}</strong>
    {deal.stage === 'Won' && <CheckCircle2 className="crm-deal-won-mark" size={15} />}
  </article>
}

function DealBoard({ stages, onAddDeal }: { stages: typeof dealStages; onAddDeal: () => void }) {
  return <div className="crm-deal-board">{stages.map(stage => <section className="crm-deal-column" key={stage.name}>
    <header className={`crm-deal-column-heading ${stage.tone}`}><div><b>{stage.name} ({stage.count})</b><strong>{stage.value}</strong></div><button aria-label={`Add deal to ${stage.name}`} onClick={onAddDeal}><Plus size={16} /></button></header>
    <div className="crm-deal-column-cards">{stage.cards.map(deal => <DealCard deal={deal} key={deal.id} />)}</div>
  </section>)}</div>
}

function DealInsights() {
  const [period, setPeriod] = useState('This Month')
  const segments = [
    ['Won', '214 (66.7%)', 'won'],
    ['Negotiation', '16 (5.0%)', 'negotiation'],
    ['Proposal', '28 (8.7%)', 'proposal'],
    ['Qualified', '36 (11.2%)', 'qualified'],
    ['New', '48 (14.9%)', 'new'],
  ]
  return <section className="crm-panel crm-deal-insights">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Deal Insights</h2></div><select aria-label="Deal insight period" value={period} onChange={event => setPeriod(event.target.value)}><option>This Month</option><option>This Quarter</option><option>This Year</option></select></header>
    <div className="crm-deal-insight-content"><div className="crm-deal-donut"><div><b>321</b><span>Total Deals</span></div></div><ul>{segments.map(([label, value, tone]) => <li key={label}><i className={tone} /><span>{label}</span><b>{value}</b></li>)}</ul></div>
  </section>
}

function RecentDealActivities() {
  const items = [
    ['Deal moved to Negotiation', 'Study Visa – Canada (Emily Rogers)', '10:24 AM', 'stage'],
    ['Proposal sent to Daniel Ahmed', 'Work Visa – UK', 'Yesterday', 'proposal'],
    ['Deal won – Michael Lee', 'Business Visa – Australia ($15,000)', 'Dec 15', 'won'],
    ['Follow-up scheduled with Priya Sharma', 'Permanent Residency', 'Dec 14', 'followup'],
  ]
  return <section className="crm-panel crm-deal-activity">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Recent Deal Activities</h2></div><button className="crm-text-action">View All <ArrowRight size={13} /></button></header>
    <ul>{items.map(([title, detail, time, tone], index) => {
      const Icon = index === 1 ? FileText : index === 2 ? CheckCircle2 : index === 3 ? CalendarDays : Handshake
      return <li key={title}><i className="crm-deal-activity-dot" /><span className={`crm-deal-activity-icon ${tone}`}><Icon size={15} /></span><div><b>{title}</b><small>{detail}</small></div><time>{time}</time></li>
    })}</ul>
  </section>
}

function DealQuickActions({ onAddDeal }: { onAddDeal: () => void }) {
  return <section className="crm-panel crm-deal-quick">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Quick Actions</h2></div></header>
    <div className="crm-quick-grid">
      <button onClick={onAddDeal}><Plus size={21} /><span>Add Deal</span></button>
      <button onClick={onAddDeal}><FileText size={21} /><span>Create Proposal</span></button>
      <a href="/crm/deals?stage=New"><TrendingUp size={21} /><span>Update Stage</span></a>
      <a href="/crm/reports"><Target size={21} /><span>Deal Report</span></a>
    </div>
  </section>
}

function DealsWorkspace({ extraDeals, onAddDeal }: { extraDeals: DealCardData[]; onAddDeal: () => void }) {
  const [query, setQuery] = useState('')
  const [owner, setOwner] = useState('')
  const [stage, setStage] = useState('')
  const [created, setCreated] = useState('This Month')
  const [view, setView] = useState<'board' | 'grid' | 'list'>('board')
  const allDeals = useMemo(() => [...extraDeals, ...dealStages.flatMap(item => item.cards)], [extraDeals])
  const filteredDeals = useMemo(() => allDeals.filter(deal =>
    `${deal.id} ${deal.visa} ${deal.person} ${deal.company}`.toLowerCase().includes(query.toLowerCase())
    && (!stage || deal.stage === stage)
    && (!owner || deal.person === owner)
  ), [allDeals, query, stage, owner])
  const displayedStages = dealStages
    .filter(item => !stage || item.name === stage)
    .map(item => ({ ...item, cards: filteredDeals.filter(deal => deal.stage === item.name) }))
  const reset = () => { setQuery(''); setOwner(''); setStage(''); setCreated('This Month') }

  return <>
    <div className="crm-kpis crm-deal-kpis">
      <KpiCard label="Total Deals" value="321" change="+14.2%" icon={Handshake} />
      <KpiCard label="Open Deals" value="128" change="+9.6%" icon={Target} />
      <KpiCard label="Won Deals" value="214" change="+15.8%" icon={Trophy} />
      <article className="crm-kpi crm-kpi--negative"><div className="crm-kpi-icon"><CircleX size={20} /></div><div className="crm-kpi-copy"><span>Lost Deals</span><strong>29</strong></div><span className="crm-growth crm-growth--negative">↓ -3.1%</span></article>
      <KpiCard label="Deal Value" value="$428,750" change="+18.4%" icon={Coins} />
    </div>
    <div className="crm-deals-workspace">
      <section className="crm-deals-main">
        <div className="crm-deal-filters">
          <label><Search size={15} /><input placeholder="Search deals by name, client, or ID..." aria-label="Search deals by name, client, or ID" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select aria-label="Select pipeline" defaultValue="Sales Pipeline"><option>Sales Pipeline</option><option>Visa Cases</option><option>Corporate Clients</option></select>
          <select aria-label="Filter by owner" value={owner} onChange={event => setOwner(event.target.value)}><option value="">Owner: All Owners</option>{['Emily Rogers', 'Daniel Ahmed', 'Priya Sharma', 'Michael Lee'].map(person => <option key={person}>{person}</option>)}</select>
          <select aria-label="Filter by stage" value={stage} onChange={event => setStage(event.target.value)}><option value="">Stage: All Stages</option>{dealStages.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}</select>
          <select aria-label="Filter by creation date" value={created} onChange={event => setCreated(event.target.value)}><option>This Month</option><option>Last 30 Days</option><option>This Quarter</option></select>
          <button className="crm-filter-button" aria-label="More deal filters"><Filter size={15} /></button><button className="crm-reset-filters" onClick={reset}>Reset</button>
          <div className="crm-deal-view-switch" aria-label="Deal layout">
            <button className={view === 'board' ? 'is-active' : ''} aria-label="Board view" onClick={() => setView('board')}><LayoutGrid size={14} /></button>
            <button className={view === 'grid' ? 'is-active' : ''} aria-label="Grid view" onClick={() => setView('grid')}><Columns3 size={14} /></button>
            <button className={view === 'list' ? 'is-active' : ''} aria-label="List view" onClick={() => setView('list')}><List size={14} /></button>
          </div>
        </div>
        {view === 'list'
          ? <section className="crm-panel crm-deal-list-panel"><header className="crm-panel-header"><div><Handshake size={18} /><h2>Deals ({filteredDeals.length})</h2></div></header><div className="crm-table-scroll"><table className="crm-table"><thead><tr><th>Deal</th><th>Client</th><th>Company</th><th>Stage</th><th>Expected Value</th><th>Expected Close</th><th>Actions</th></tr></thead><tbody>{filteredDeals.map(deal => <tr key={deal.id}><td><b>{deal.visa}</b></td><td>{deal.person}</td><td>{deal.company}</td><td><LeadStatus status={deal.stage === 'New' ? 'New Lead' : deal.stage} /></td><td><b>{deal.value}</b></td><td>{deal.date}</td><td><button className="crm-row-menu" aria-label={`More actions for ${deal.visa}`}><MoreHorizontal size={16} /></button></td></tr>)}</tbody></table></div></section>
          : <div className={`crm-deal-board-wrap${view === 'grid' ? ' is-grid-view' : ''}`}><DealBoard stages={displayedStages} onAddDeal={onAddDeal} /></div>}
      </section>
      <aside className="crm-deal-aside"><DealInsights /><RecentDealActivities /><DealQuickActions onAddDeal={onAddDeal} /></aside>
    </div>
  </>
}

function ContactInsights() {
  const segments = [
    ['Client', '892 (59.6%)', 'client'],
    ['Prospect', '321 (21.5%)', 'prospect'],
    ['Partner', '189 (12.6%)', 'partner'],
    ['Other', '94 (6.3%)', 'other'],
  ]
  return <section className="crm-panel crm-contact-insights">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Contact Insights</h2></div></header>
    <div className="crm-contact-insight-content"><div className="crm-contact-donut"><div><b>1,496</b><span>Contacts</span></div></div><ul>{segments.map(([label, value, tone]) => <li key={label}><i className={tone} /><span>{label}</span><b>{value}</b></li>)}</ul></div>
  </section>
}

function RecentContactActivities() {
  const items = [
    { type: 'call', title: 'Call with Emily Rogers', detail: 'Discussed visa documentation', time: '10:24 AM' },
    { type: 'email', title: 'Email sent to Daniel Ahmed', detail: 'Proposal and service details shared', time: 'Yesterday' },
    { type: 'meeting', title: 'Meeting with Priya Sharma', detail: 'Initial consultation (Online)', time: 'Dec 15' },
    { type: 'followup', title: 'Follow-up with Michael Lee', detail: 'Sent updated document checklist', time: 'Dec 14' },
  ]
  return <section className="crm-panel crm-contact-activity">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Recent Contact Activities</h2></div><button className="crm-text-action">View All <ArrowRight size={13} /></button></header>
    <ul>{items.map(item => {
      const Icon = item.type === 'call' ? Phone : item.type === 'email' ? Mail : item.type === 'meeting' ? CalendarDays : FileText
      return <li key={item.title}><i className="crm-contact-activity-dot" /><span className="crm-contact-activity-icon"><Icon size={15} /></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></li>
    })}</ul>
  </section>
}

function ContactTags() {
  const tags = [
    ['Student Visa', '428', 'blue'],
    ['Work Visa', '312', 'yellow'],
    ['PR', '210', 'purple'],
    ['Investor', '166', 'pink'],
    ['Family', '142', 'purple'],
  ]
  return <section className="crm-panel crm-contact-tags">
    <header className="crm-panel-header"><div><Target size={17} /><h2>Contact Tags</h2></div><button className="crm-text-action">Manage Tags <ArrowRight size={13} /></button></header>
    <div className="crm-contact-tag-list">{tags.map(([label, count, tone]) => <button key={label} className={tone}>{label} ({count})</button>)}</div>
  </section>
}

function ContactQuickActions({ onAddContact, onImport, onExport, onMerge }: { onAddContact: () => void; onImport: () => void; onExport: () => void; onMerge: () => void }) {
  return <section className="crm-panel crm-contact-quick">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Quick Actions</h2></div></header>
    <div className="crm-contact-quick-grid">
      <button onClick={onAddContact}><Plus size={19} /><span>Add Contact</span></button>
      <button onClick={onImport}><ArrowDownToLine size={18} /><span>Import Contacts</span></button>
      <button onClick={onExport}><ArrowDownToLine size={18} /><span>Export List</span></button>
      <button onClick={onMerge}><Users size={18} /><span>Merge Contacts</span></button>
    </div>
  </section>
}

function ContactsWorkspace({ rows, onAddContact, onImport, onExport, onMerge }: { rows: CRMRecord[]; onAddContact: () => void; onImport: () => void; onExport: () => void; onMerge: (ids: string[]) => void }) {
  const [query, setQuery] = useState('')
  const [contactType, setContactType] = useState('')
  const [source, setSource] = useState('')
  const [owner, setOwner] = useState('')
  const [status, setStatus] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [mergeOpen, setMergeOpen] = useState(false)
  const [mergeNotice, setMergeNotice] = useState('')
  const filtered = useMemo(() => rows.filter(row => {
    const searchText = `${row.name} ${row.email ?? ''} ${row.phone ?? ''} ${row.company ?? ''} ${row.id}`.toLowerCase()
    return searchText.includes(query.toLowerCase())
      && (!contactType || row.contactType === contactType)
      && (!source || row.source === source)
      && (!owner || row.owner === owner)
      && (!status || row.status === status)
  }), [rows, query, contactType, source, owner, status])
  const clearFilters = () => {
    setQuery('')
    setContactType('')
    setSource('')
    setOwner('')
    setStatus('')
  }
  const startMerge = () => {
    if (selectedIds.length < 2) {
      setMergeNotice('Select at least two contacts to merge.')
      return
    }
    setMergeNotice('')
    setMergeOpen(true)
  }

  return <>
    <div className="crm-kpis crm-contact-kpis">
      <KpiCard label="Total Contacts" value="1,496" change="+12.6%" icon={Users} />
      <KpiCard label="Active Contacts" value="1,382" change="+11.9%" icon={UserRound} />
      <KpiCard label="Client Contacts" value="892" change="+8.3%" icon={Building2} />
      <KpiCard label="Business Contacts" value="604" change="+17.5%" icon={Handshake} />
      <KpiCard label="Email Reach" value="1,236" change="+10.4%" icon={Mail} />
    </div>
    <div className="crm-contacts-workspace">
      <section className="crm-contact-list">
        <div className="crm-contact-filters">
          <label><Search size={15} /><input placeholder="Search by name, email, phone or company..." aria-label="Search by name, email, phone or company" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select aria-label="Filter by contact type" value={contactType} onChange={event => setContactType(event.target.value)}><option value="">Contact Type: All Types</option>{['Client', 'Prospect', 'Partner', 'Other'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by source" value={source} onChange={event => setSource(event.target.value)}><option value="">Source: All Sources</option>{Array.from(new Set(rows.map(row => row.source))).map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by assigned user" value={owner} onChange={event => setOwner(event.target.value)}><option value="">Assigned To: All Users</option>{Array.from(new Set(rows.map(row => row.owner))).map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by contact status" value={status} onChange={event => setStatus(event.target.value)}><option value="">Status: All Statuses</option><option>Active</option><option>Inactive</option></select>
          <button className="crm-filter-button" aria-label="More contact filters"><Filter size={15} /></button><button className="crm-reset-filters" onClick={clearFilters}>Reset</button>
        </div>
        <section className="crm-panel crm-contact-table-panel">
          <header className="crm-panel-header"><div><Users size={18} /><h2>Contacts (1,496)</h2></div></header>
          <div className="crm-table-scroll"><table className="crm-table crm-contact-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all contacts" checked={filtered.length > 0 && filtered.every(row => selectedIds.includes(row.id))} onChange={event => setSelectedIds(event.target.checked ? filtered.map(row => row.id) : [])} /></th><th>Contact</th><th>Company / Organization</th><th>Contact Type</th><th>Phone</th><th>Email</th><th>Location</th><th>Status</th><th>Assigned To</th><th>Actions</th></tr></thead>
            <tbody>{filtered.map(row => <tr key={row.id}>
              <td><input type="checkbox" aria-label={`Select ${row.name}`} checked={selectedIds.includes(row.id)} onChange={event => setSelectedIds(current => event.target.checked ? [...current, row.id] : current.filter(id => id !== row.id))} /></td>
              <td><span className="crm-contact-person"><UserAvatar name={row.name} size="sm" /><span><b>{row.name}</b><small>{row.contactType}</small></span></span></td>
              <td><b>{row.company ?? 'Individual'}</b></td>
              <td><span className={`crm-contact-type ${row.contactType?.toLowerCase() ?? 'client'}`}>{row.contactType ?? 'Client'}</span></td>
              <td><span className="crm-contact-detail"><Phone size={12} />{row.phone ?? '—'}</span></td>
              <td><span className="crm-contact-detail"><Mail size={12} />{row.email ?? '—'}</span></td>
              <td><span className="crm-contact-detail"><MapPin size={12} />{row.location ?? '—'}</span></td>
              <td><span className={`crm-contact-status ${row.status.toLowerCase()}`}><i />{row.status}</span></td>
              <td><span className="crm-contact-assignee"><UserAvatar name={row.owner} size="sm" /></span></td>
              <td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={17} /></button></td>
            </tr>)}
              {!filtered.length && <tr><td className="crm-contact-empty" colSpan={10}>No contacts match these filters.</td></tr>}
            </tbody>
          </table></div>
          <footer className="crm-contact-pagination"><span>Showing <b>{filtered.length ? 1 : 0} to {filtered.length}</b> of <b>1,496</b> contacts</span><div className="crm-contact-pages"><button aria-label="Previous page" disabled><ChevronLeft size={14} /></button><button className="is-current">1</button><button disabled>2</button><button disabled>3</button><button disabled>4</button><button disabled>5</button><span>…</span><button disabled>150</button><button aria-label="Next page" disabled><ChevronRight size={14} /></button><label>Rows per page: <select defaultValue="10"><option>10</option><option>25</option><option>50</option></select></label></div></footer>
        </section>
      </section>
      <aside className="crm-contact-aside"><ContactInsights /><RecentContactActivities /><ContactTags /><ContactQuickActions onAddContact={onAddContact} onImport={onImport} onExport={onExport} onMerge={startMerge} />{mergeNotice && <p className="crm-contact-feedback" role="status">{mergeNotice}</p>}</aside>
    </div>
    <ConfirmationDialog open={mergeOpen} title="Merge selected contacts?" description="The first selected contact will be kept. The remaining selected contacts will be combined into it in this local workspace." onCancel={() => setMergeOpen(false)} onConfirm={() => { onMerge(selectedIds); setSelectedIds([]); setMergeOpen(false) }} />
  </>
}

type NewCampaignInput = { name: string; channel: string; startDate: string; endDate: string }

function CampaignPerformance() {
  return <section className="crm-panel crm-campaign-performance">
    <header className="crm-panel-header"><div><TrendingUp size={18} /><span><h2>Campaign Performance</h2><small>Overall results of your marketing campaigns</small></span></div></header>
    <div className="crm-campaign-performance-content">
      <div className="crm-campaign-chart">
        <div className="crm-campaign-chart-legend"><span><i className="leads" />Leads</span><span><i className="conversions" />Conversions</span></div>
        <svg viewBox="0 0 430 185" role="img" aria-label="Monthly campaign leads and conversions from June to November">
          <g className="crm-campaign-chart-grid">
            <path d="M42 20H420M42 51H420M42 82H420M42 113H420M42 144H420" />
            <path d="M42 20V144M118 20V144M194 20V144M270 20V144M346 20V144M420 20V144" />
          </g>
          <g className="crm-campaign-chart-axis"><text x="4" y="23">2,500</text><text x="8" y="54">2,000</text><text x="14" y="85">1,500</text><text x="14" y="116">1,000</text><text x="24" y="147">0</text><text x="42" y="167">Jun</text><text x="112" y="167">Jul</text><text x="188" y="167">Aug</text><text x="264" y="167">Sep</text><text x="340" y="167">Oct</text><text x="406" y="167">Nov</text></g>
          <path className="crm-campaign-chart-area" d="M42 127 C70 110 93 98 118 92 S170 79 194 74 S246 68 270 61 S322 55 346 49 S394 37 420 24 L420 144 L42 144 Z" />
          <path className="crm-campaign-chart-line leads" d="M42 127 C70 110 93 98 118 92 S170 79 194 74 S246 68 270 61 S322 55 346 49 S394 37 420 24" />
          <path className="crm-campaign-chart-line conversions" d="M42 135 C72 132 95 129 118 127 S170 124 194 121 S246 118 270 115 S322 112 346 108 S394 104 420 100" />
          <g className="crm-campaign-chart-points"><circle cx="42" cy="127" r="3" /><circle cx="118" cy="92" r="3" /><circle cx="194" cy="74" r="3" /><circle cx="270" cy="61" r="3" /><circle cx="346" cy="49" r="3" /><circle cx="420" cy="24" r="3" /></g>
        </svg>
      </div>
      <div className="crm-campaign-reach"><div className="crm-campaign-reach-donut"><div><span>Total Reach</span><b>286,420</b><small>People</small></div></div></div>
      <div className="crm-campaign-performance-stats">
        <article><span className="crm-campaign-stat-icon"><Users size={16} /></span><div><small>Total Leads</small><b>4,892</b></div><strong>↑ +22.7%</strong></article>
        <article><span className="crm-campaign-stat-icon"><Handshake size={16} /></span><div><small>Converted Deals</small><b>321</b></div><strong>↑ +15.8%</strong></article>
        <article><span className="crm-campaign-stat-icon"><Target size={16} /></span><div><small>Conversion Rate</small><b>6.6%</b></div><strong>↑ +1.9%</strong></article>
      </div>
    </div>
  </section>
}

function CampaignPlanning({ onCreate }: { onCreate: (campaign: NewCampaignInput) => void }) {
  const [name, setName] = useState('')
  const [channel, setChannel] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [message, setMessage] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !channel || !startDate || !endDate) return
    onCreate({ name: name.trim(), channel, startDate, endDate })
    setName('')
    setChannel('')
    setStartDate('')
    setEndDate('')
    setMessage('Campaign scheduled successfully.')
    window.setTimeout(() => setMessage(''), 3500)
  }
  return <section className="crm-panel crm-campaign-planner" id="crm-campaign-planning">
    <header className="crm-panel-header"><div><CalendarDays size={18} /><span><h2>Campaign Planning</h2><small>Plan your next marketing campaign</small></span></div></header>
    <form onSubmit={submit}>
      <label className="crm-campaign-field crm-campaign-name-field"><span>Campaign Name</span><input id="campaign-name" required placeholder="e.g., Canada Study Visa – Spring Intake" value={name} onChange={event => setName(event.target.value)} /></label>
      <div className="crm-campaign-form-row">
        <label className="crm-campaign-field"><span>Channel</span><select required value={channel} onChange={event => setChannel(event.target.value)}><option value="">Select Channel</option>{['Facebook', 'Google Ads', 'Instagram', 'LinkedIn', 'TikTok', 'Email'].map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="crm-campaign-field"><span>Start Date</span><input required type="date" value={startDate} onChange={event => setStartDate(event.target.value)} /></label>
      </div>
      <label className="crm-campaign-field crm-campaign-end-field"><span>End Date</span><input required type="date" value={endDate} onChange={event => setEndDate(event.target.value)} /></label>
      {message && <p className="crm-campaign-form-message" role="status">{message}</p>}
      <button className="crm-campaign-create-button" type="submit"><Rocket size={14} /> Create Campaign</button>
    </form>
  </section>
}

function TopPerformingCampaigns() {
  const campaigns = [
    { name: 'Canada Study Visa – Fall Intake', channel: 'Facebook', leads: '1,240 Leads', conversions: '86 Conversions', roi: '+320%', tone: 'canada' },
    { name: 'UK Work Visa Promotion', channel: 'Google Ads', leads: '936 Leads', conversions: '64 Conversions', roi: '+280%', tone: 'uk' },
    { name: 'Student Visa Webinar', channel: 'LinkedIn', leads: '512 Leads', conversions: '47 Conversions', roi: '+410%', tone: 'webinar' },
  ]
  return <section className="crm-panel crm-campaign-top-performers">
    <header className="crm-panel-header"><div><Trophy size={17} /><h2>Top Performing Campaigns</h2></div></header>
    <ul>{campaigns.map(campaign => <li key={campaign.name}><span className={`crm-campaign-performer-thumb ${campaign.tone}`}><Globe2 size={18} /></span><div><b>{campaign.name}</b><small>{campaign.leads} <i /> {campaign.conversions}</small></div><strong>{campaign.roi}</strong></li>)}</ul>
  </section>
}

function CampaignJourney() {
  const steps = [
    ['Plan', 'Oct 28', 'done'],
    ['Create', 'Nov 01', 'done'],
    ['Launch', 'Nov 01', 'done'],
    ['Optimize', 'Nov 10', 'current'],
    ['Review', 'Nov 30', ''],
  ]
  const metrics = [
    ['Reach', '68,240', Users],
    ['Leads', '1,240', Target],
    ['Conversions', '86', Handshake],
    ['ROI', '+320%', BarChart3],
  ] as const
  return <section className="crm-panel crm-campaign-journey">
    <header className="crm-panel-header"><div><Target size={18} /><h2>Campaign Journey – Canada Study Visa</h2></div></header>
    <div className="crm-campaign-journey-content">
      <ol>{steps.map(([label, date, state]) => <li key={label} className={state}><span className="crm-campaign-step-dot">{state === 'done' ? <Check size={13} /> : null}</span><b>{label}</b><small>{date}</small></li>)}</ol>
      <div className="crm-campaign-journey-metrics">{metrics.map(([label, value, Icon]) => <article key={label}><Icon size={19} /><small>{label}</small><b className={label === 'ROI' ? 'positive' : ''}>{value}</b></article>)}</div>
    </div>
  </section>
}

function CampaignsWorkspace({ rows, onCreate, onExport }: { rows: CRMRecord[]; onCreate: (campaign: NewCampaignInput) => void; onExport: () => void }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Campaigns')
  const [channel, setChannel] = useState('')
  const [period, setPeriod] = useState('This Month')
  const [view, setView] = useState<'list' | 'grid'>('list')
  const statusTabs = [
    ['All Campaigns', '48', 'Campaigns'],
    ['Active', '12', 'Running'],
    ['Scheduled', '8', 'Upcoming'],
    ['Completed', '24', 'Finished'],
    ['Draft', '4', 'Draft'],
  ]
  const filtered = useMemo(() => rows.filter(row =>
    `${row.name} ${row.source} ${row.campaignObjective ?? row.detail} ${row.id}`.toLowerCase().includes(query.toLowerCase())
    && (statusFilter === 'All Campaigns' || row.status === statusFilter)
    && (!channel || row.source === channel)
  ), [rows, query, statusFilter, channel])
  const reset = () => {
    setQuery('')
    setStatusFilter('All Campaigns')
    setChannel('')
    setPeriod('This Month')
  }

  return <>
    <div className="crm-campaign-status-cards">{statusTabs.map(([label, count, detail], index) => {
      const Icon = index === 0 ? Megaphone : index === 1 ? Play : index === 2 ? CalendarDays : index === 3 ? CheckCircle2 : FileText
      return <button key={label} className={`crm-campaign-status-card${statusFilter === label ? ' is-active' : ''}`} onClick={() => setStatusFilter(label)}><span><Icon size={20} /></span><span><b>{label === 'Draft' ? 'Drafts' : label}</b><strong>{count}</strong><small>{detail}</small></span></button>
    })}</div>
    <div className="crm-campaign-layout">
      <div className="crm-campaign-main">
        <CampaignPerformance />
        <section className="crm-panel crm-campaigns-list-panel">
          <header className="crm-panel-header"><div><Layers3 size={18} /><h2>Campaigns List</h2></div><div className="crm-campaign-list-tools">
            <select aria-label="Filter campaigns by status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>{statusTabs.map(([label]) => <option key={label}>{label}</option>)}</select>
            <select aria-label="Filter campaigns by channel" value={channel} onChange={event => setChannel(event.target.value)}><option value="">All Channels</option>{Array.from(new Set(rows.map(row => row.source))).map(item => <option key={item}>{item}</option>)}</select>
            <select aria-label="Filter campaigns by period" value={period} onChange={event => setPeriod(event.target.value)}><option>This Month</option><option>Last 30 Days</option><option>This Quarter</option></select>
            <button className={view === 'list' ? 'is-active' : ''} aria-label="List view" onClick={() => setView('list')}><List size={14} /></button><button className={view === 'grid' ? 'is-active' : ''} aria-label="Grid view" onClick={() => setView('grid')}><LayoutGrid size={14} /></button>
          </div></header>
          <div className="crm-campaign-list-toolbar">
            <label><Search size={14} /><input placeholder="Search campaigns..." aria-label="Search campaigns" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <button className="crm-filter-button" aria-label="More campaign filters"><Filter size={14} /></button><button className="crm-reset-filters" onClick={reset}>Reset</button><button className="crm-campaign-export" onClick={onExport}><ArrowDownToLine size={13} /> Export</button>
          </div>
          {view === 'list'
            ? <div className="crm-table-scroll"><table className="crm-table crm-campaign-table"><thead><tr><th><input type="checkbox" aria-label="Select all campaigns" /></th><th>Campaign Name</th><th>Channel</th><th>Objective</th><th>Status</th><th>Period</th><th>Leads</th><th>Conversions</th><th>Budget</th><th>ROI</th><th>Actions</th></tr></thead><tbody>{filtered.map(row => {
              const ChannelIcon = row.source === 'Email' ? Mail : row.source === 'Google Ads' ? Search : Globe2
              return <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.name}`} /></td><td><span className="crm-campaign-name"><b>{row.name}</b><small>{row.campaignObjective ?? row.detail}</small></span></td><td><span className={`crm-campaign-channel ${row.source.toLowerCase().replace(/\s+/g, '-')}`}><ChannelIcon size={13} />{row.source}</span></td><td>{row.campaignObjective ?? row.detail}</td><td><span className={`crm-campaign-status ${row.status.toLowerCase()}`}><i />{row.status}</span></td><td>{row.next}</td><td>{row.campaignLeads ?? '—'}</td><td>{row.campaignConversions ?? '—'}</td><td>{row.campaignBudget ?? row.value}</td><td className={row.campaignROI?.startsWith('+') ? 'crm-campaign-roi' : ''}>{row.campaignROI ?? '—'}</td><td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={16} /></button></td></tr>
            })}{!filtered.length && <tr><td className="crm-campaign-empty" colSpan={11}>No campaigns match these filters.</td></tr>}</tbody></table></div>
            : <div className="crm-campaign-card-grid">{filtered.map(row => <article key={row.id}><header><span className={`crm-campaign-status ${row.status.toLowerCase()}`}><i />{row.status}</span><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={16} /></button></header><h3>{row.name}</h3><span><Globe2 size={13} />{row.source}</span><p>{row.campaignObjective ?? row.detail}</p><footer><span>{row.campaignLeads ?? '—'} Leads</span><b>{row.campaignROI ?? '—'}</b></footer></article>)}</div>}
          <footer className="crm-campaign-pagination"><span>Showing <b>{filtered.length ? 1 : 0} to {filtered.length}</b> of <b>48</b> campaigns</span><div><button disabled><ChevronLeft size={13} /></button><button className="is-current">1</button><button disabled>2</button><button disabled>3</button><span>…</span><button disabled>10</button><button disabled><ChevronRight size={13} /></button><label>Rows per page: <select defaultValue="5"><option>5</option><option>10</option><option>25</option></select></label></div></footer>
        </section>
      </div>
      <aside className="crm-campaign-aside"><CampaignPlanning onCreate={onCreate} /><TopPerformingCampaigns /></aside>
    </div>
    <CampaignJourney />
  </>
}

type GeneratedReportInput = { type: string; dateRange: string; groupBy: string }

function LeadConversionsChart() {
  return <section className="crm-panel crm-report-trend">
    <header className="crm-panel-header"><div><BarChart3 size={17} /><h2>Leads &amp; Conversions Trend</h2></div></header>
    <div className="crm-report-chart-legend"><span><i className="leads" />Leads</span><span><i className="conversions" />Conversions</span></div>
    <svg viewBox="0 0 430 185" role="img" aria-label="Monthly leads and conversions from June to November">
      <g className="crm-report-chart-grid"><path d="M42 20H420M42 51H420M42 82H420M42 113H420M42 144H420" /></g>
      <g className="crm-report-chart-axis"><text x="4" y="23">2,500</text><text x="8" y="54">2,000</text><text x="14" y="85">1,500</text><text x="14" y="116">1,000</text><text x="24" y="147">0</text><text x="42" y="166">Jun</text><text x="112" y="166">Jul</text><text x="188" y="166">Aug</text><text x="264" y="166">Sep</text><text x="340" y="166">Oct</text><text x="406" y="166">Nov</text></g>
      <path className="crm-report-chart-area" d="M42 127 C70 110 93 98 118 92 S170 79 194 74 S246 68 270 61 S322 55 346 49 S394 37 420 24 L420 144 L42 144 Z" />
      <path className="crm-report-chart-line leads" d="M42 127 C70 110 93 98 118 92 S170 79 194 74 S246 68 270 61 S322 55 346 49 S394 37 420 24" />
      <path className="crm-report-chart-line conversions" d="M42 135 C72 132 95 129 118 127 S170 124 194 121 S246 118 270 115 S322 112 346 108 S394 104 420 100" />
      <g className="crm-report-chart-points"><circle cx="42" cy="127" r="3" /><circle cx="118" cy="92" r="3" /><circle cx="194" cy="74" r="3" /><circle cx="270" cy="61" r="3" /><circle cx="346" cy="49" r="3" /><circle cx="420" cy="24" r="3" /></g>
    </svg>
  </section>
}

function DealsByStage() {
  const stages = [
    ['Won', '214 (66.7%)', 'won'],
    ['Negotiation', '42 (13.1%)', 'negotiation'],
    ['Proposal', '28 (8.7%)', 'proposal'],
    ['Qualified', '24 (7.5%)', 'qualified'],
    ['Lost', '13 (4.0%)', 'lost'],
  ]
  return <section className="crm-panel crm-report-deal-stages">
    <header className="crm-panel-header"><div><Handshake size={17} /><h2>Deals by Stage</h2></div></header>
    <div className="crm-report-stage-content"><div className="crm-report-stage-donut"><div><b>321</b><span>Total Deals</span></div></div><ul>{stages.map(([label, count, tone]) => <li key={label}><i className={tone} /><span>{label}</span><b>{count}</b></li>)}</ul></div>
  </section>
}

function ReportCategories({ selected, onSelect }: { selected: string; onSelect: (category: string) => void }) {
  const categories = [
    ['All Reports', LayoutGrid],
    ['Lead Reports', Users],
    ['Deal Reports', Handshake],
    ['Client Reports', UserRound],
    ['Campaign Reports', Megaphone],
    ['Activity Reports', CalendarCheck],
    ['Financial Reports', Coins],
    ['Performance Reports', BarChart3],
    ['Custom Reports', Target],
  ] as const
  return <section className="crm-panel crm-report-categories">
    <header className="crm-panel-header"><div><FileText size={17} /><h2>Report Categories</h2></div></header>
    <ul>{categories.map(([label, Icon]) => <li key={label}><button className={selected === label ? 'is-active' : ''} onClick={() => onSelect(label)}><Icon size={15} /><span>{label}</span><ChevronRight size={13} /></button></li>)}</ul>
  </section>
}

function CustomReport({ onGenerate }: { onGenerate: (report: GeneratedReportInput) => void }) {
  const [type, setType] = useState('Deals Performance')
  const [dateRange, setDateRange] = useState('This Month')
  const [groupBy, setGroupBy] = useState('Visa Type')
  const [message, setMessage] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onGenerate({ type, dateRange, groupBy })
    setMessage('Report generated and added to your list.')
    window.setTimeout(() => setMessage(''), 3500)
  }
  return <section className="crm-panel crm-custom-report">
    <header className="crm-panel-header"><div><Filter size={17} /><h2>Custom Report</h2></div></header>
    <form onSubmit={submit}>
      <label><span>Report Type</span><select value={type} onChange={event => setType(event.target.value)}>{['Leads Performance', 'Deals Performance', 'Client Activities', 'Campaign Performance', 'Financial Summary'].map(option => <option key={option}>{option}</option>)}</select></label>
      <label><span>Date Range</span><select value={dateRange} onChange={event => setDateRange(event.target.value)}><option>This Month</option><option>Last 30 Days</option><option>This Quarter</option><option>This Year</option></select></label>
      <label><span>Group By</span><select value={groupBy} onChange={event => setGroupBy(event.target.value)}><option>Visa Type</option><option>Branch</option><option>Source</option><option>Owner</option></select></label>
      {message && <p className="crm-report-generated-message" role="status">{message}</p>}
      <button type="submit"><BarChart3 size={14} /> Generate Report</button>
    </form>
  </section>
}

function ScheduledReports() {
  const [schedules, setSchedules] = useState([true, true, false])
  const [message, setMessage] = useState('')
  const items = [
    ['Weekly Sales Summary', 'Every Monday, 9:00 AM', FileText],
    ['Monthly Lead Report', '1st of every month', CalendarDays],
    ['Campaign Performance', 'Every Friday, 5:00 PM', Megaphone],
  ] as const
  return <section className="crm-panel crm-scheduled-reports">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Scheduled Reports</h2></div></header>
    <ul>{items.map(([name, frequency, Icon], index) => <li key={name}><Icon size={16} /><div><b>{name}</b><small>{frequency}</small></div><button className={`crm-report-toggle${schedules[index] ? ' is-on' : ''}`} role="switch" aria-checked={schedules[index]} aria-label={`${schedules[index] ? 'Disable' : 'Enable'} ${name}`} onClick={() => setSchedules(current => current.map((enabled, itemIndex) => itemIndex === index ? !enabled : enabled))}><i /></button></li>)}</ul>
    {message && <p className="crm-report-generated-message" role="status">{message}</p>}
    <button className="crm-schedule-manage" onClick={() => setMessage('Schedule settings are saved in this workspace.')}> <Settings2 size={14} /> Manage Schedule</button>
  </section>
}

function ReportsTable({ rows, category }: { rows: CRMRecord[]; category: string }) {
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState<CRMRecord | null>(null)
  const filtered = useMemo(() => rows.filter(row =>
    (category === 'All Reports' || category === 'Custom Reports' || category === 'Performance Reports' || row.reportCategory === category)
    && `${row.name} ${row.detail} ${row.reportCategory ?? ''}`.toLowerCase().includes(query.toLowerCase())
  ), [rows, category, query])
  const downloadReport = (row: CRMRecord) => {
    const csv = ['Report Name,Description,Last Generated,Format', `"${row.name}","${row.detail}","${row.reportLastGenerated ?? row.next}","${row.reportFormat ?? row.value}"`].join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${row.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }
  return <>
    <section className="crm-panel crm-reports-table-panel">
      <header className="crm-panel-header"><div><Layers3 size={17} /><h2>Reports &amp; Analytics</h2></div><label className="crm-report-search"><Search size={13} /><input placeholder="Search reports..." aria-label="Search reports" value={query} onChange={event => setQuery(event.target.value)} /></label></header>
      <div className="crm-table-scroll"><table className="crm-table crm-reports-table">
        <thead><tr><th><input type="checkbox" aria-label="Select all reports" /></th><th>Report Name</th><th>Description</th><th>Last Generated</th><th>Format</th><th>Actions</th></tr></thead>
        <tbody>{filtered.map(row => <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.name}`} /></td><td><b>{row.name}</b></td><td>{row.detail}</td><td>{row.reportLastGenerated ?? row.next}</td><td><span className={`crm-report-format ${row.reportFormat?.toLowerCase() ?? 'pdf'}`}><FileText size={11} />{row.reportFormat ?? row.value}</span></td><td><span className="crm-report-row-actions"><button aria-label={`Preview ${row.name}`} onClick={() => setPreview(row)}><Eye size={14} /></button><button aria-label={`Download ${row.name}`} onClick={() => downloadReport(row)}><ArrowDownToLine size={14} /></button><button aria-label={`More actions for ${row.name}`}><MoreHorizontal size={15} /></button></span></td></tr>)}
          {!filtered.length && <tr><td className="crm-report-empty" colSpan={6}>No reports match this category or search.</td></tr>}
        </tbody>
      </table></div>
      <footer className="crm-report-table-footer"><span>Showing <b>{filtered.length ? 1 : 0} to {filtered.length}</b> of <b>{rows.length}</b> reports</span><div><button disabled>Previous</button><b>1</b><button disabled>Next</button></div></footer>
    </section>
    <Modal open={preview !== null} title={preview?.name ?? 'Report preview'} onClose={() => setPreview(null)} footer={<Button onClick={() => setPreview(null)}>Close</Button>}>
      {preview && <div className="crm-report-preview"><span className={`crm-report-format ${preview.reportFormat?.toLowerCase() ?? 'pdf'}`}><FileText size={12} />{preview.reportFormat ?? preview.value}</span><p>{preview.detail}</p><small>Last generated: {preview.reportLastGenerated ?? preview.next}</small></div>}
    </Modal>
  </>
}

function ReportsWorkspace({ rows, onGenerate }: { rows: CRMRecord[]; onGenerate: (report: GeneratedReportInput) => void }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const [category, setCategory] = useState('All Reports')
  const tabs = ['Overview', 'Lead Reports', 'Deal Reports', 'Client Reports', 'Campaign Reports', 'Activity Reports', 'Custom Reports']
  const selectCategory = (nextCategory: string) => {
    setCategory(nextCategory)
    setActiveTab(nextCategory === 'All Reports' ? 'Overview' : nextCategory)
  }
  const selectTab = (nextTab: string) => {
    setActiveTab(nextTab)
    setCategory(nextTab === 'Overview' ? 'All Reports' : nextTab)
  }
  return <>
    <nav className="crm-report-tabs" aria-label="Report views">{tabs.map(tab => <button key={tab} className={activeTab === tab ? 'is-active' : ''} onClick={() => selectTab(tab)}>{tab}</button>)}</nav>
    <div className="crm-kpis crm-report-kpis">
      <KpiCard label="Total Leads" value="4,892" change="+22.7%" icon={Users} />
      <KpiCard label="Total Deals" value="321" change="+15.8%" icon={Handshake} />
      <KpiCard label="Conversion Rate" value="6.6%" change="+1.9%" icon={Trophy} />
      <KpiCard label="Total Revenue" value="CAD 428,750" change="+18.4%" icon={Coins} />
    </div>
    <div className="crm-reports-layout">
      <ReportCategories selected={category} onSelect={selectCategory} />
      <main className="crm-report-main">
        <div className="crm-report-visuals"><LeadConversionsChart /><DealsByStage /></div>
        <ReportsTable rows={rows} category={category} />
      </main>
      <aside className="crm-report-aside"><CustomReport onGenerate={onGenerate} /><ScheduledReports /></aside>
    </div>
  </>
}

function ActivityInsights() {
  const segments = [
    ['Completed', '863 (67.1%)', 'completed'],
    ['In Progress', '172 (13.4%)', 'progress'],
    ['Scheduled', '118 (9.2%)', 'scheduled'],
    ['Pending', '105 (8.2%)', 'pending'],
    ['Overdue', '28 (2.2%)', 'overdue'],
  ]
  return <section className="crm-panel crm-activity-insights">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Activity Insights</h2></div></header>
    <div className="crm-activity-insight-content"><div className="crm-activity-donut"><div><b>1,286</b><span>Activities</span></div></div><ul>{segments.map(([label, value, tone]) => <li key={label}><i className={tone} /><span>{label}</span><b>{value}</b></li>)}</ul></div>
  </section>
}

function RecentActivityTimeline() {
  const items = [
    { type: 'complete', title: 'Client Consultation Completed', detail: 'Emily Rogers – Study Visa', time: '10:24 AM' },
    { type: 'call', title: 'Call Logged', detail: 'Daniel Ahmed – Discussed document updates', time: 'Yesterday' },
    { type: 'email', title: 'Email Sent', detail: 'Priya Sharma – Application status update', time: 'Dec 15' },
    { type: 'meeting', title: 'Meeting Scheduled', detail: 'Noah Bennett – Work Visa discussion', time: 'Dec 15' },
    { type: 'document', title: 'Document Review Started', detail: 'Michael Lee – PGWP documents', time: 'Dec 14' },
  ]
  return <section className="crm-panel crm-activity-timeline">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Recent Activity Timeline</h2></div><button className="crm-text-action">View All <ArrowRight size={13} /></button></header>
    <ul>{items.map(item => {
      const Icon = item.type === 'complete' ? CheckCircle2 : item.type === 'call' ? Phone : item.type === 'email' ? Mail : item.type === 'meeting' ? CalendarDays : FileText
      return <li key={item.title}><i className={`crm-activity-timeline-dot ${item.type}`} /><span className={`crm-activity-timeline-icon ${item.type}`}><Icon size={15} /></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></li>
    })}</ul>
  </section>
}

function ActivityQuickActions({ onCreate }: { onCreate: (type: string) => void }) {
  return <section className="crm-panel crm-activity-quick">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Quick Actions</h2></div></header>
    <div className="crm-activity-quick-grid">
      <button onClick={() => onCreate('Follow-up')}><CalendarPlus size={19} /><span>Add Activity</span></button>
      <button onClick={() => onCreate('Meeting')}><CalendarDays size={19} /><span>Schedule Meeting</span></button>
      <button onClick={() => onCreate('Call')}><Phone size={19} /><span>Log Call</span></button>
      <button onClick={() => onCreate('Email')}><Mail size={19} /><span>Send Email</span></button>
    </div>
  </section>
}

function ActivitiesWorkspace({ rows, onCreate }: { rows: CRMRecord[]; onCreate: (type: string) => void }) {
  const [query, setQuery] = useState('')
  const [activityType, setActivityType] = useState('')
  const [owner, setOwner] = useState('')
  const [status, setStatus] = useState('')
  const [dateRange, setDateRange] = useState('This Month')
  const filtered = useMemo(() => rows.filter(row =>
    `${row.id} ${row.name} ${row.relatedTo ?? row.detail} ${row.owner}`.toLowerCase().includes(query.toLowerCase())
    && (!activityType || row.activityType === activityType)
    && (!owner || row.owner === owner)
    && (!status || row.status === status)
  ), [rows, query, activityType, owner, status])
  const reset = () => {
    setQuery('')
    setActivityType('')
    setOwner('')
    setStatus('')
    setDateRange('This Month')
  }

  return <>
    <div className="crm-kpis crm-activity-kpis">
      <KpiCard label="Total Activities" value="1,286" change="+14.7%" icon={CalendarCheck} />
      <KpiCard label="Due Today" value="47" change="+6.8%" icon={CalendarDays} />
      <KpiCard label="Completed" value="863" change="+16.9%" icon={CheckCircle2} />
      <article className="crm-kpi crm-kpi--negative"><div className="crm-kpi-icon"><CircleX size={20} /></div><div className="crm-kpi-copy"><span>Overdue</span><strong>28</strong></div><span className="crm-growth crm-growth--negative">↓ -22.2%</span></article>
      <KpiCard label="Meetings Scheduled" value="118" change="+12.4%" icon={Handshake} />
    </div>
    <div className="crm-activities-workspace">
      <section className="crm-activity-list">
        <div className="crm-activity-filters">
          <label><Search size={15} /><input placeholder="Search activities by title, client, or related item..." aria-label="Search activities by title, client, or related item" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select aria-label="Filter by activity type" value={activityType} onChange={event => setActivityType(event.target.value)}><option value="">Activity Type: All Types</option>{['Consultation', 'Follow-up', 'Call', 'Document Review', 'Meeting', 'Email'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter activities by assignee" value={owner} onChange={event => setOwner(event.target.value)}><option value="">Assigned To: All Users</option>{Array.from(new Set(rows.map(row => row.owner))).map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter activities by status" value={status} onChange={event => setStatus(event.target.value)}><option value="">Status: All Statuses</option>{['Completed', 'In Progress', 'Scheduled', 'Pending', 'Overdue'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter activities by date range" value={dateRange} onChange={event => setDateRange(event.target.value)}><option>This Month</option><option>Last 30 Days</option><option>This Quarter</option><option>This Year</option></select>
          <button className="crm-filter-button" aria-label="More activity filters"><Filter size={15} /></button><button className="crm-reset-filters" onClick={reset}>Reset</button>
        </div>
        <section className="crm-panel crm-activity-table-panel">
          <header className="crm-panel-header"><div><CalendarCheck size={18} /><h2>Activities (1,286)</h2></div></header>
          <div className="crm-table-scroll"><table className="crm-table crm-activity-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all activities" /></th><th>Activity ID</th><th>Activity Title</th><th>Related To</th><th>Type</th><th>Assigned To</th><th>Due Date</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{filtered.map(row => {
              const ActivityIcon = row.activityType === 'Call' ? Phone : row.activityType === 'Email' ? Mail : row.activityType === 'Meeting' ? CalendarDays : row.activityType === 'Document Review' ? FileText : row.activityType === 'Consultation' ? UserRound : Check
              return <tr key={row.id}>
                <td><input type="checkbox" aria-label={`Select ${row.name}`} /></td>
                <td><b className="crm-activity-id">{row.id}</b></td>
                <td><b className="crm-activity-title">{row.name}</b></td>
                <td><span className="crm-activity-related"><UserRound size={12} />{row.relatedTo ?? row.detail}</span></td>
                <td><span className={`crm-activity-type ${row.activityType?.toLowerCase().replace(/\s+/g, '-') ?? 'follow-up'}`}><ActivityIcon size={12} />{row.activityType ?? 'Follow-up'}</span></td>
                <td><span className="crm-activity-assignee"><UserAvatar name={row.owner} size="sm" />{row.owner}</span></td>
                <td><span className="crm-activity-due"><CalendarDays size={12} />{row.next}</span></td>
                <td><span className={`crm-activity-priority ${(row.priority ?? 'Medium').toLowerCase()}`}>{row.priority ?? 'Medium'}</span></td>
                <td><span className={`crm-activity-status ${row.status.toLowerCase().replace(/\s+/g, '-')}`}><i />{row.status}</span></td>
                <td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={17} /></button></td>
              </tr>
            })}
              {!filtered.length && <tr><td className="crm-activity-empty" colSpan={10}>No activities match these filters.</td></tr>}
            </tbody>
          </table></div>
          <footer className="crm-activity-pagination"><span>Showing <b>{filtered.length ? 1 : 0} to {filtered.length}</b> of <b>1,286</b> activities</span><div className="crm-activity-pages"><button aria-label="Previous page" disabled><ChevronLeft size={14} /></button><button className="is-current">1</button><button disabled>2</button><button disabled>3</button><button disabled>4</button><button disabled>5</button><span>…</span><button disabled>129</button><button aria-label="Next page" disabled><ChevronRight size={14} /></button><label>Rows per page: <select defaultValue="10"><option>10</option><option>25</option><option>50</option></select></label></div></footer>
        </section>
      </section>
      <aside className="crm-activity-aside"><ActivityInsights /><RecentActivityTimeline /><ActivityQuickActions onCreate={onCreate} /></aside>
    </div>
  </>
}

function CompanyInsights() {
  const segments = [
    ['Client', '428 (49.5%)', 'client'],
    ['Prospect', '122 (14.1%)', 'prospect'],
    ['Partner', '216 (25.0%)', 'partner'],
    ['Vendor', '98 (11.3%)', 'vendor'],
  ]
  return <section className="crm-panel crm-company-insights">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Company Insights</h2></div></header>
    <div className="crm-company-insight-content"><div className="crm-company-donut"><div><b>864</b><span>Companies</span></div></div><ul>{segments.map(([label, value, tone]) => <li key={label}><i className={tone} /><span>{label}</span><b>{value}</b></li>)}</ul></div>
  </section>
}

function RecentCompanyActivities() {
  const items = [
    { type: 'call', title: 'Call with Rogers Education Ltd', detail: 'Discussed new student intake for Fall 2026', time: '10:24 AM' },
    { type: 'email', title: 'Email sent to Maple Global Services', detail: 'Partnership renewal proposal shared', time: 'Yesterday' },
    { type: 'meeting', title: 'Meeting with Turner Immigration Inc', detail: 'Explored new business immigration program', time: 'Dec 15' },
    { type: 'proposal', title: 'Proposal sent to Collins Education', detail: 'Education consultancy collaboration', time: 'Dec 14' },
  ]
  return <section className="crm-panel crm-company-activity">
    <header className="crm-panel-header"><div><CalendarCheck size={17} /><h2>Recent Company Activities</h2></div><button className="crm-text-action">View All <ArrowRight size={13} /></button></header>
    <ul>{items.map(item => {
      const Icon = item.type === 'call' ? Phone : item.type === 'email' ? Mail : item.type === 'meeting' ? CalendarDays : FileText
      return <li key={item.title}><i className="crm-company-activity-dot" /><span className="crm-company-activity-icon"><Icon size={15} /></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></li>
    })}</ul>
  </section>
}

function CompanyTags() {
  const tags = [
    ['Student Visa', '428', 'blue'],
    ['Work Visa', '312', 'yellow'],
    ['PR', '210', 'purple'],
    ['Investor', '166', 'pink'],
    ['Family', '142', 'purple'],
  ]
  return <section className="crm-panel crm-company-tags">
    <header className="crm-panel-header"><div><Target size={17} /><h2>Company Tags</h2></div><button className="crm-text-action">Manage Tags <ArrowRight size={13} /></button></header>
    <div className="crm-company-tag-list">{tags.map(([label, count, tone]) => <button key={label} className={tone}>{label} ({count})</button>)}</div>
  </section>
}

function CompanyQuickActions({ onAdd, onImport, onExport, onMerge }: { onAdd: () => void; onImport: () => void; onExport: () => void; onMerge: () => void }) {
  return <section className="crm-panel crm-company-quick">
    <header className="crm-panel-header"><div><TrendingUp size={17} /><h2>Quick Actions</h2></div></header>
    <div className="crm-company-quick-grid">
      <button onClick={onAdd}><Plus size={18} /><span>Add Company</span></button>
      <button onClick={onImport}><ArrowDownToLine size={17} /><span>Import Companies</span></button>
      <button onClick={onExport}><ArrowDownToLine size={17} /><span>Export List</span></button>
      <button onClick={onMerge}><Handshake size={17} /><span>Merge Companies</span></button>
    </div>
  </section>
}

function CompaniesWorkspace({ rows, onAdd, onImport, onExport, onMerge }: { rows: CRMRecord[]; onAdd: () => void; onImport: () => void; onExport: () => void; onMerge: (ids: string[]) => void }) {
  const [query, setQuery] = useState('')
  const [companyType, setCompanyType] = useState('')
  const [source, setSource] = useState('')
  const [owner, setOwner] = useState('')
  const [status, setStatus] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [mergeOpen, setMergeOpen] = useState(false)
  const [mergeNotice, setMergeNotice] = useState('')
  const filtered = useMemo(() => rows.filter(row => {
    const searchText = `${row.name} ${row.primaryContact ?? ''} ${row.email ?? ''} ${row.industry ?? row.detail} ${row.phone ?? ''} ${row.id}`.toLowerCase()
    return searchText.includes(query.toLowerCase())
      && (!companyType || row.contactType === companyType)
      && (!source || row.source === source)
      && (!owner || row.owner === owner)
      && (!status || row.status === status)
  }), [rows, query, companyType, source, owner, status])
  const clearFilters = () => {
    setQuery('')
    setCompanyType('')
    setSource('')
    setOwner('')
    setStatus('')
  }
  const startMerge = () => {
    if (selectedIds.length < 2) {
      setMergeNotice('Select at least two companies to merge.')
      return
    }
    setMergeNotice('')
    setMergeOpen(true)
  }

  return <>
    <div className="crm-kpis crm-company-kpis">
      <KpiCard label="Total Companies" value="864" change="+12.6%" icon={Building2} />
      <KpiCard label="Active Companies" value="792" change="+11.9%" icon={UserRound} />
      <KpiCard label="Client Companies" value="428" change="+15.4%" icon={BriefcaseBusiness} />
      <KpiCard label="Partner Companies" value="216" change="+10.8%" icon={Handshake} />
      <KpiCard label="Open Opportunities" value="342" change="+18.2%" icon={Target} />
    </div>
    <div className="crm-companies-workspace">
      <section className="crm-company-list">
        <div className="crm-company-filters">
          <label><Search size={15} /><input placeholder="Search companies by name, contact, email or industry..." aria-label="Search companies by name, contact, email or industry" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select aria-label="Filter by company type" value={companyType} onChange={event => setCompanyType(event.target.value)}><option value="">Company Type: All Types</option>{['Client', 'Prospect', 'Partner', 'Vendor'].map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter companies by source" value={source} onChange={event => setSource(event.target.value)}><option value="">Source: All Sources</option>{Array.from(new Set(rows.map(row => row.source))).map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter companies by assigned user" value={owner} onChange={event => setOwner(event.target.value)}><option value="">Assigned To: All Users</option>{Array.from(new Set(rows.map(row => row.owner))).map(item => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter companies by status" value={status} onChange={event => setStatus(event.target.value)}><option value="">Status: All Statuses</option><option>Active</option><option>Inactive</option></select>
          <button className="crm-filter-button" aria-label="More company filters"><Filter size={15} /></button><button className="crm-reset-filters" onClick={clearFilters}>Reset</button>
        </div>
        <section className="crm-panel crm-company-table-panel">
          <header className="crm-panel-header"><div><Building2 size={18} /><h2>Companies (864)</h2></div></header>
          <div className="crm-table-scroll"><table className="crm-table crm-company-table">
            <thead><tr><th><input type="checkbox" aria-label="Select all companies" checked={filtered.length > 0 && filtered.every(row => selectedIds.includes(row.id))} onChange={event => setSelectedIds(event.target.checked ? filtered.map(row => row.id) : [])} /></th><th>Company</th><th>Industry</th><th>Primary Contact</th><th>Email</th><th>Phone</th><th>Location</th><th>Company Type</th><th>Status</th><th>Assigned To</th><th>Actions</th></tr></thead>
            <tbody>{filtered.map(row => <tr key={row.id}>
              <td><input type="checkbox" aria-label={`Select ${row.name}`} checked={selectedIds.includes(row.id)} onChange={event => setSelectedIds(current => event.target.checked ? [...current, row.id] : current.filter(id => id !== row.id))} /></td>
              <td><span className="crm-company-name"><UserAvatar name={row.name} size="sm" /><b>{row.name}</b></span></td>
              <td>{row.industry ?? row.detail}</td>
              <td>{row.primaryContact ?? '—'}</td>
              <td><span className="crm-company-detail"><Mail size={12} />{row.email ?? '—'}</span></td>
              <td><span className="crm-company-detail"><Phone size={12} />{row.phone ?? '—'}</span></td>
              <td><span className="crm-company-detail"><MapPin size={12} />{row.location ?? '—'}</span></td>
              <td><span className={`crm-company-type ${row.contactType?.toLowerCase() ?? 'client'}`}>{row.contactType ?? 'Client'}</span></td>
              <td><span className={`crm-company-status ${row.status.toLowerCase()}`}><i />{row.status}</span></td>
              <td><span className="crm-company-assignee"><UserAvatar name={row.owner} size="sm" /></span></td>
              <td><button className="crm-row-menu" aria-label={`Actions for ${row.name}`}><MoreHorizontal size={17} /></button></td>
            </tr>)}
              {!filtered.length && <tr><td className="crm-company-empty" colSpan={11}>No companies match these filters.</td></tr>}
            </tbody>
          </table></div>
          <footer className="crm-company-pagination"><span>Showing <b>{filtered.length ? 1 : 0} to {filtered.length}</b> of <b>864</b> companies</span><div className="crm-company-pages"><button aria-label="Previous page" disabled><ChevronLeft size={14} /></button><button className="is-current">1</button><button disabled>2</button><button disabled>3</button><button disabled>4</button><button disabled>5</button><span>…</span><button disabled>87</button><button aria-label="Next page" disabled><ChevronRight size={14} /></button><label>Rows per page: <select defaultValue="10"><option>10</option><option>25</option><option>50</option></select></label></div></footer>
        </section>
      </section>
      <aside className="crm-company-aside"><CompanyInsights /><RecentCompanyActivities /><CompanyTags /><CompanyQuickActions onAdd={onAdd} onImport={onImport} onExport={onExport} onMerge={startMerge} />{mergeNotice && <p className="crm-company-feedback" role="status">{mergeNotice}</p>}</aside>
    </div>
    <ConfirmationDialog open={mergeOpen} title="Merge selected companies?" description="The first selected company will be kept. The remaining selected companies will be combined into it in this local workspace." onCancel={() => setMergeOpen(false)} onConfirm={() => { onMerge(selectedIds); setSelectedIds([]); setMergeOpen(false) }} />
  </>
}

function CRMListPage({ tab, onCreate, rows }: { tab: string; onCreate: () => void; rows: CRMRecord[] }) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => rows.filter(row => Object.values(row).some(value => value.toLowerCase().includes(query.toLowerCase()))), [query, rows])
  const singular = tab === 'Activities' ? 'Activity' : tab === 'Companies' ? 'Company' : tab === 'Reports' ? 'Report' : tab.slice(0, -1)
  const descriptions: Record<string, string> = {
    Leads: 'Track new prospects and move each lead through your sales process.',
    Deals: 'Manage opportunities, deal values, owners and close dates.',
    Contacts: 'Keep client profiles and communication details organized.',
    Companies: 'Manage organizations and their associated client relationships.',
    Activities: 'Review calls, meetings, tasks and upcoming follow-ups.',
    Campaigns: 'Manage outreach campaigns and measure engagement.',
    Reports: 'Review CRM performance and sales conversion trends.',
  }
  return <section className="crm-list-page">
    <div className="crm-list-summary">
      <article><span>Total {tab}</span><b>{tab === 'Leads' ? '1,248' : tab === 'Deals' ? '321' : String(rows.length).padStart(2, '0')}</b><small>Across all branches</small></article>
      <article><span>Active</span><b>{tab === 'Deals' ? '321' : tab === 'Campaigns' ? '2' : rows.length}</b><small>Currently in progress</small></article>
      <article><span>Updated this month</span><b>+12.6%</b><small>Compared with last month</small></article>
    </div>
    <section className="crm-panel crm-records-panel">
      <header className="crm-records-heading"><div><h2>{tab}</h2><p>{descriptions[tab]}</p></div><Button onClick={onCreate}><Plus size={14} /> Add {singular}</Button></header>
      <div className="crm-record-toolbar"><label><Search size={15} /><input aria-label={`Search ${tab}`} placeholder={`Search ${tab.toLowerCase()}...`} value={query} onChange={event => setQuery(event.target.value)} /></label><button><Filter size={14} /> Filters</button><button><ArrowDownToLine size={14} /> Export</button></div>
      <LeadsTable rows={filtered} variant={tab} />
      <footer className="crm-record-footer"><span>Showing <b>{filtered.length ? 1 : 0}–{filtered.length}</b> of <b>{rows.length}</b> results</span><div><button disabled>Previous</button><b>1</b><button disabled>Next</button></div></footer>
    </section>
  </section>
}

function CRMPage() {
  const path = window.location.pathname.replace(/\/$/, '') || '/crm'
  const tab = crmTabs.find(item => item.path === path)?.label ?? 'Overview'
  const isOverview = tab === 'Overview'
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [addLeadOpen, setAddLeadOpen] = useState(false)
  const [activityModalOpen, setActivityModalOpen] = useState(false)
  const [activitySaved, setActivitySaved] = useState(false)
  const [activityTitle, setActivityTitle] = useState('')
  const [activityType, setActivityType] = useState('Follow-up')
  const [activityRelatedTo, setActivityRelatedTo] = useState('')
  const [activityOwner, setActivityOwner] = useState('James Carter')
  const [activityDueDate, setActivityDueDate] = useState('')
  const [activityPriority, setActivityPriority] = useState('Medium')
  const [activityNotes, setActivityNotes] = useState('')
  const [activityError, setActivityError] = useState('')
  const [leadSaved, setLeadSaved] = useState(false)
  const [recordName, setRecordName] = useState('')
  const [recordEmail, setRecordEmail] = useState('')
  const [recordDetails, setRecordDetails] = useState('')
  const [saveError, setSaveError] = useState('')
  const [crmRecords, setCrmRecords] = useState(recordsByTab)
  const [extraDeals, setExtraDeals] = useState<DealCardData[]>([])
  const importRef = useRef<HTMLInputElement>(null)
  const [importedFile, setImportedFile] = useState('')
  const [reportPeriod, setReportPeriod] = useState('Nov 01, 2026 – Nov 30, 2026')
  const recordLabel = isOverview || tab === 'Leads' ? 'lead' : tab === 'Deals' ? 'deal' : tab === 'Contacts' ? 'contact' : tab === 'Companies' ? 'company' : tab === 'Activities' ? 'activity' : tab === 'Campaigns' ? 'campaign' : 'report'
  const showLeadTools = isOverview || tab === 'Leads' || tab === 'Deals' || tab === 'Contacts' || tab === 'Companies' || tab === 'Activities' || tab === 'Campaigns'

  const closeRecordModal = () => {
    setAddLeadOpen(false)
    setLeadSaved(false)
    setRecordName('')
    setRecordEmail('')
    setRecordDetails('')
    setSaveError('')
  }

  const saveRecord = () => {
    if (!recordName.trim()) {
      setSaveError('Enter a name before saving.')
      return
    }
    const targetTab = isOverview ? 'Leads' : tab
    const newRecord: CRMRecord = {
      id: `${targetTab.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-5)}`,
      name: recordName.trim(),
      detail: recordDetails.trim() || recordEmail.trim() || `New ${recordLabel}`,
      email: recordEmail.trim(),
      ...(targetTab === 'Contacts' ? { contactType: 'Client', company: recordDetails.trim() || 'Individual', phone: '—', location: '—' } : {}),
      ...(targetTab === 'Companies' ? { contactType: 'Client', industry: recordDetails.trim() || 'Other', primaryContact: '—', phone: '—', location: '—' } : {}),
      source: 'Website',
      status: targetTab === 'Leads' ? 'New Lead' : 'Active',
      value: '$0',
      next: 'Not scheduled',
      owner: 'James Carter',
    }
    setCrmRecords(current => ({ ...current, [targetTab]: [newRecord, ...(current[targetTab] ?? [])] }))
    if (targetTab === 'Deals') setExtraDeals(current => [{ id: newRecord.id, visa: recordDetails.trim() || 'New opportunity', person: recordName.trim(), company: recordEmail.trim() || 'Individual', date: 'Not scheduled', value: '$0', stage: 'New' }, ...current])
    setSaveError('')
    setLeadSaved(true)
  }

  const openNewRecord = () => {
    setAddLeadOpen(true)
  }

  const openActivityModal = (type = 'Follow-up') => {
    setActivityTitle('')
    setActivityType(type)
    setActivityRelatedTo('')
    setActivityOwner('James Carter')
    setActivityDueDate('')
    setActivityPriority('Medium')
    setActivityNotes('')
    setActivityError('')
    setActivitySaved(false)
    setActivityModalOpen(true)
  }

  const closeActivityModal = () => {
    setActivityModalOpen(false)
    setActivitySaved(false)
    setActivityError('')
  }

  const saveActivity = () => {
    if (!activityTitle.trim()) {
      setActivityError('Enter an activity title before saving.')
      return
    }
    const dueDate = activityDueDate
      ? new Date(activityDueDate).toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      : 'Not scheduled'
    const newActivity: CRMRecord = {
      id: `ACT-${Date.now().toString().slice(-5)}`,
      name: activityTitle.trim(),
      detail: activityRelatedTo.trim() || activityNotes.trim() || activityType,
      relatedTo: activityRelatedTo.trim() || '—',
      activityType,
      priority: activityPriority,
      source: 'Manual',
      status: ['Meeting', 'Call', 'Consultation'].includes(activityType) ? 'Scheduled' : 'Pending',
      value: '',
      next: dueDate,
      owner: activityOwner,
    }
    setCrmRecords(current => ({ ...current, Activities: [newActivity, ...current.Activities] }))
    setActivityError('')
    setActivitySaved(true)
  }

  const exportActivities = () => {
    const header = ['Activity ID', 'Title', 'Related To', 'Type', 'Assigned To', 'Due Date', 'Priority', 'Status']
    const csvRows = [header, ...crmRecords.Activities.map(activity => [
      activity.id, activity.name, activity.relatedTo ?? activity.detail, activity.activityType ?? '',
      activity.owner, activity.next, activity.priority ?? '', activity.status,
    ])]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-activities.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const createCampaign = (campaign: NewCampaignInput) => {
    const formatDate = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
    const startDate = formatDate(campaign.startDate)
    const endDate = formatDate(campaign.endDate)
    const newCampaign: CRMRecord = {
      id: `CAM-${Date.now().toString().slice(-5)}`,
      name: campaign.name,
      detail: 'Generate Leads',
      campaignObjective: 'Generate Leads',
      campaignStartDate: campaign.startDate,
      campaignEndDate: campaign.endDate,
      campaignLeads: '—',
      campaignConversions: '—',
      campaignBudget: 'CAD 0',
      campaignROI: '—',
      source: campaign.channel,
      status: 'Scheduled',
      value: 'CAD 0',
      next: `${startDate} – ${endDate}`,
      owner: 'Marketing Team',
    }
    setCrmRecords(current => ({ ...current, Campaigns: [newCampaign, ...current.Campaigns] }))
  }

  const exportCampaigns = () => {
    const header = ['Campaign', 'Channel', 'Objective', 'Status', 'Start Date', 'End Date', 'Leads', 'Conversions', 'Budget', 'ROI']
    const csvRows = [header, ...crmRecords.Campaigns.map(campaign => [
      campaign.name, campaign.source, campaign.campaignObjective ?? campaign.detail, campaign.status,
      campaign.campaignStartDate ?? '', campaign.campaignEndDate ?? '',
      campaign.campaignLeads ?? '', campaign.campaignConversions ?? '',
      campaign.campaignBudget ?? campaign.value, campaign.campaignROI ?? '',
    ])]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-campaigns.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const generateCustomReport = ({ type, dateRange, groupBy }: GeneratedReportInput) => {
    const category = type.startsWith('Leads') ? 'Lead Reports'
      : type.startsWith('Deals') ? 'Deal Reports'
        : type.startsWith('Client') ? 'Client Reports'
          : type.startsWith('Campaign') ? 'Campaign Reports'
            : 'Financial Reports'
    const report: CRMRecord = {
      id: `RPT-${Date.now().toString().slice(-5)}`,
      name: `${type} Report`,
      detail: `${dateRange} · grouped by ${groupBy}.`,
      reportCategory: category,
      reportFormat: 'PDF',
      reportLastGenerated: 'Just now',
      source: category,
      status: 'Ready',
      value: 'PDF',
      next: 'Just now',
      owner: 'CRM Analytics',
    }
    setCrmRecords(current => ({ ...current, Reports: [report, ...current.Reports] }))
  }

  const exportReports = () => {
    const header = ['Report Name', 'Description', 'Category', 'Last Generated', 'Format']
    const csvRows = [header, ...crmRecords.Reports.map(report => [
      report.name, report.detail, report.reportCategory ?? report.source,
      report.reportLastGenerated ?? report.next, report.reportFormat ?? report.value,
    ])]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-reports.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportContacts = () => {
    const header = ['Name', 'Company', 'Type', 'Phone', 'Email', 'Location', 'Status', 'Assigned To']
    const csvRows = [header, ...crmRecords.Contacts.map(contact => [
      contact.name, contact.company ?? '', contact.contactType ?? '', contact.phone ?? '',
      contact.email ?? '', contact.location ?? '', contact.status, contact.owner,
    ])]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-contacts.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportCompanies = () => {
    const header = ['Company', 'Industry', 'Primary Contact', 'Email', 'Phone', 'Location', 'Company Type', 'Status', 'Assigned To']
    const csvRows = [header, ...crmRecords.Companies.map(company => [
      company.name, company.industry ?? company.detail, company.primaryContact ?? '',
      company.email ?? '', company.phone ?? '', company.location ?? '',
      company.contactType ?? '', company.status, company.owner,
    ])]
    const csv = csvRows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'visaerp-companies.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const mergeContacts = (ids: string[]) => {
    if (ids.length < 2) return
    const primaryId = ids[0]
    const selected = crmRecords.Contacts.filter(contact => ids.includes(contact.id))
    const primary = selected.find(contact => contact.id === primaryId)
    if (!primary) return
    const merged = selected.slice(1).reduce((result, contact) => ({
      ...result,
      email: result.email || contact.email,
      company: result.company || contact.company,
      phone: result.phone && result.phone !== '—' ? result.phone : contact.phone,
      location: result.location && result.location !== '—' ? result.location : contact.location,
      detail: result.detail || contact.detail,
    }), primary)
    setCrmRecords(current => ({
      ...current,
      Contacts: current.Contacts.filter(contact => !ids.slice(1).includes(contact.id)).map(contact => contact.id === primaryId ? merged : contact),
    }))
  }

  const mergeCompanies = (ids: string[]) => {
    if (ids.length < 2) return
    const primaryId = ids[0]
    const selected = crmRecords.Companies.filter(company => ids.includes(company.id))
    const primary = selected.find(company => company.id === primaryId)
    if (!primary) return
    const merged = selected.slice(1).reduce((result, company) => ({
      ...result,
      email: result.email || company.email,
      phone: result.phone && result.phone !== '—' ? result.phone : company.phone,
      location: result.location && result.location !== '—' ? result.location : company.location,
      primaryContact: result.primaryContact && result.primaryContact !== '—' ? result.primaryContact : company.primaryContact,
      industry: result.industry || company.industry,
    }), primary)
    setCrmRecords(current => ({
      ...current,
      Companies: current.Companies.filter(company => !ids.slice(1).includes(company.id)).map(company => company.id === primaryId ? merged : company),
    }))
  }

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

  return <AppShell
    sidebar={<WorkspaceSidebar active="CRM" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<CRMTopbar onMenuClick={() => setMenuOpen(open => !open)} onSearchClick={() => setCommandOpen(true)} searchPlaceholder={tab === 'Contacts' ? 'Search contacts, name, email, phone...' : tab === 'Companies' ? 'Search companies, contacts, email, industry...' : tab === 'Activities' ? 'Search activities, clients, deals, companies...' : tab === 'Campaigns' ? 'Search campaigns, audience, or keywords...' : tab === 'Reports' ? 'Search reports, data, or metrics...' : undefined} />}
  >
    <div className="crm-page">
      <div className="crm-breadcrumb"><Home size={13} /><ChevronRight size={12} /><a href="/">Dashboard</a><ChevronRight size={12} /><b>CRM</b><ChevronRight size={12} /><span>{tab}</span></div>
      <header className="crm-page-heading">
        <div className="crm-heading-title">{tab === 'Companies' ? <Building2 size={27} /> : tab === 'Activities' ? <CalendarCheck size={27} /> : tab === 'Campaigns' ? <Megaphone size={27} /> : tab === 'Reports' ? <BarChart3 size={27} /> : <Users size={27} />}<div><h1>{isOverview ? 'CRM – Customer Relationship Management' : tab === 'Campaigns' ? 'CRM Campaigns' : `CRM – ${tab}`}</h1><p>{isOverview ? 'Track leads, manage deals, nurture clients, and grow your business.' : tab === 'Leads' ? 'Manage all incoming leads, track progress, assign owners, and convert prospects into clients.' : tab === 'Deals' ? 'Track and manage your sales opportunities, from new prospects to closed deals.' : tab === 'Contacts' ? 'Manage your contact database, communication history, and client relationships.' : tab === 'Companies' ? 'Manage organization profiles, partnerships, and business relationships in your immigration CRM.' : tab === 'Activities' ? 'Manage all client activities, follow-ups, meetings, calls, and task completions in your immigration CRM.' : tab === 'Campaigns' ? 'Create, manage, and track marketing campaigns to generate quality leads and grow visa business.' : tab === 'Reports' ? 'Get detailed insights and performance reports for leads, deals, campaigns, and client activities.' : `Manage your ${tab.toLowerCase()} and keep every customer relationship moving forward.`}</p></div></div>
        <div className="crm-heading-actions">
          {tab === 'Reports'
            ? <><label className="crm-report-period"><CalendarDays size={14} /><select aria-label="Report date range" value={reportPeriod} onChange={event => setReportPeriod(event.target.value)}><option>Nov 01, 2026 – Nov 30, 2026</option><option>Oct 01, 2026 – Oct 31, 2026</option><option>Last 30 Days</option><option>This Quarter</option></select><ChevronDown size={13} /></label><button className="crm-report-export-button" onClick={exportReports}><ArrowDownToLine size={14} /> Export Reports</button></>
            : <><Button onClick={() => tab === 'Activities' ? openActivityModal() : tab === 'Campaigns' ? document.getElementById('campaign-name')?.focus() : openNewRecord()}><Plus size={15} />{isOverview ? 'Add Lead' : tab === 'Campaigns' ? 'Create Campaign' : `Add ${tab === 'Leads' ? 'Lead' : tab === 'Deals' ? 'Deal' : tab === 'Contacts' ? 'Contact' : tab === 'Companies' ? 'Company' : tab === 'Activities' ? 'Activity' : tab.slice(0, -1)}`}</Button>
              {showLeadTools && <><button className="crm-secondary-button" onClick={() => importRef.current?.click()}><ArrowDownToLine size={15} /> Import</button><details className="crm-more-menu"><summary>More Actions <ChevronDown size={14} /></summary><div><button onClick={() => window.print()}>{tab === 'Deals' ? 'Print deals' : tab === 'Contacts' ? 'Print contacts' : tab === 'Companies' ? 'Print companies' : tab === 'Activities' ? 'Print activities' : tab === 'Campaigns' ? 'Print campaigns' : 'Print leads'}</button>{tab === 'Activities' && <button onClick={exportActivities}>Export activities</button>}{tab === 'Campaigns' && <button onClick={exportCampaigns}>Export campaigns</button>}<button onClick={() => setCommandOpen(true)}>Quick search</button></div></details><input ref={importRef} className="crm-hidden-input" type="file" accept=".csv,.xlsx" onChange={event => setImportedFile(event.target.files?.[0]?.name ?? '')} /></>}
            </>}
        </div>
      </header>
      {tab !== 'Reports' && <nav className="crm-tabs" aria-label="CRM sections">{crmTabs.map(item => <a key={item.path} href={item.path} className={item.label === tab ? 'is-active' : ''} aria-current={item.label === tab ? 'page' : undefined}>{item.label}</a>)}</nav>}
      {importedFile && <div className="crm-import-note">Selected for import: {importedFile}</div>}
      {isOverview
        ? <Overview leadsRows={crmRecords.Leads} onAddLead={() => setAddLeadOpen(true)} onViewAll={() => { window.location.href = '/crm/leads' }} />
        : tab === 'Leads'
          ? <LeadsWorkspace rows={crmRecords.Leads} onAddLead={() => setAddLeadOpen(true)} />
          : tab === 'Deals'
            ? <DealsWorkspace extraDeals={extraDeals} onAddDeal={() => setAddLeadOpen(true)} />
            : tab === 'Contacts'
              ? <ContactsWorkspace rows={crmRecords.Contacts} onAddContact={openNewRecord} onImport={() => importRef.current?.click()} onExport={exportContacts} onMerge={mergeContacts} />
                : tab === 'Companies'
                  ? <CompaniesWorkspace rows={crmRecords.Companies} onAdd={openNewRecord} onImport={() => importRef.current?.click()} onExport={exportCompanies} onMerge={mergeCompanies} />
                  : tab === 'Activities'
                    ? <ActivitiesWorkspace rows={crmRecords.Activities} onCreate={openActivityModal} />
                    : tab === 'Campaigns'
                      ? <CampaignsWorkspace rows={crmRecords.Campaigns} onCreate={createCampaign} onExport={exportCampaigns} />
                      : tab === 'Reports'
                        ? <ReportsWorkspace rows={crmRecords.Reports} onGenerate={generateCustomReport} />
                        : <CRMListPage tab={tab} rows={crmRecords[tab] ?? leads} onCreate={openNewRecord} />}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Create new visa case') window.location.href = '/visa-cases/new'
      else if (command.toLowerCase().includes('lead')) window.location.href = '/crm/leads'
    }} />
    <Modal open={addLeadOpen} title={leadSaved ? `${recordLabel[0].toUpperCase()}${recordLabel.slice(1)} created` : `Add a new ${recordLabel}`} onClose={closeRecordModal} footer={<><Button variant="outline" onClick={closeRecordModal}>Cancel</Button><Button onClick={() => leadSaved ? closeRecordModal() : saveRecord()}>{leadSaved ? 'Done' : `Save ${recordLabel[0].toUpperCase()}${recordLabel.slice(1)}`}</Button></>}>
      {leadSaved ? <p className="crm-modal-success">The {recordLabel} is now in this CRM view.</p> : <div className="crm-modal-fields"><TextField label="Name" placeholder={`Enter ${recordLabel} name`} required value={recordName} onChange={event => setRecordName(event.target.value)} /><TextField label="Email address" placeholder="name@example.com" type="email" value={recordEmail} onChange={event => setRecordEmail(event.target.value)} /><TextField label="Details" placeholder="Add relevant details" value={recordDetails} onChange={event => setRecordDetails(event.target.value)} />{saveError && <p className="crm-modal-error" role="alert">{saveError}</p>}</div>}
    </Modal>
    <Modal open={activityModalOpen} title={activitySaved ? 'Activity created' : 'Add a new activity'} onClose={closeActivityModal} footer={<><Button variant="outline" onClick={closeActivityModal}>{activitySaved ? 'Close' : 'Cancel'}</Button>{!activitySaved && <Button onClick={saveActivity}>Save Activity</Button>}</>}>
      {activitySaved
        ? <p className="crm-modal-success">The activity is now in this CRM view.</p>
        : <div className="crm-modal-fields crm-activity-modal-fields">
          <TextField label="Activity title" placeholder="Enter an activity title" required value={activityTitle} onChange={event => setActivityTitle(event.target.value)} />
          <label className="crm-activity-form-field"><span>Activity type</span><select value={activityType} onChange={event => setActivityType(event.target.value)}>{['Follow-up', 'Meeting', 'Call', 'Email', 'Consultation', 'Document Review'].map(type => <option key={type}>{type}</option>)}</select></label>
          <TextField label="Related to" placeholder="Client, deal, or company" value={activityRelatedTo} onChange={event => setActivityRelatedTo(event.target.value)} />
          <label className="crm-activity-form-field"><span>Assigned to</span><select value={activityOwner} onChange={event => setActivityOwner(event.target.value)}>{['James Carter', 'Sarah Collins', 'Michael Lee', 'Daniel Ahmed', 'Ava Mitchell', 'William Scott', 'Daniel Turner', 'Olivia Brown', 'Priya Sharma'].map(owner => <option key={owner}>{owner}</option>)}</select></label>
          <label className="crm-activity-form-field"><span>Due date</span><input type="datetime-local" value={activityDueDate} onChange={event => setActivityDueDate(event.target.value)} /></label>
          <label className="crm-activity-form-field"><span>Priority</span><select value={activityPriority} onChange={event => setActivityPriority(event.target.value)}><option>High</option><option>Medium</option><option>Low</option></select></label>
          <label className="crm-activity-form-field crm-activity-notes"><span>Notes</span><textarea rows={3} placeholder="Add activity notes" value={activityNotes} onChange={event => setActivityNotes(event.target.value)} /></label>
          {activityError && <p className="crm-modal-error" role="alert">{activityError}</p>}
        </div>}
    </Modal>
  </AppShell>
}

export default CRMPage

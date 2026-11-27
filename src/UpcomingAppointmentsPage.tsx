import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, CircleX, Clock3, FileText, Filter, Home,
  MapPin, Menu, MoreHorizontal, Plane, Plus, Search, Users, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './UpcomingAppointmentsPage.css'

type UpcomingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'Rescheduled'
type AppointmentRecord = {
  id: string
  title: string
  client: string
  staff: string
  reference: string
  date: string
  time: string
  type: string
  status: UpcomingStatus
  color: string
}

const initialAppointments: AppointmentRecord[] = [
  { id: 'APT-401', title: 'Visa Consultation', client: 'Ali Raza', staff: 'Aisha Khan', reference: 'VC-1045', date: '2026-11-12', time: '09:00 AM', type: 'Visit Visa – USA', status: 'Confirmed', color: 'blue' },
  { id: 'APT-402', title: 'Umrah Package Briefing', client: 'Sara Khan', staff: 'Hamza Ali', reference: 'UM-2093', date: '2026-11-12', time: '10:00 AM', type: 'Umrah Package', status: 'Confirmed', color: 'red' },
  { id: 'APT-403', title: 'Document Review', client: 'Hamza Ali', staff: 'Aisha Khan', reference: 'DR-3321', date: '2026-11-12', time: '11:00 AM', type: 'Document Review', status: 'Pending', color: 'purple' },
  { id: 'APT-404', title: 'Travel Consultation', client: 'Maryam Fatima', staff: 'Usman Baig', reference: 'TC-7789', date: '2026-11-12', time: '02:00 PM', type: 'Schengen Visa', status: 'Confirmed', color: 'blue' },
  { id: 'APT-405', title: 'Group Tour Briefing', client: 'Zain Abbas', staff: 'Aisha Khan', reference: 'GT-4451', date: '2026-11-12', time: '03:00 PM', type: 'Europe Group Tour', status: 'Confirmed', color: 'red' },
  { id: 'APT-406', title: 'Visa Interview Prep', client: 'Nadia Aslam', staff: 'Hamza Ali', reference: 'VI-6680', date: '2026-11-12', time: '03:00 PM', type: 'UK Visit Visa', status: 'Pending', color: 'purple' },
  { id: 'APT-407', title: 'Ticket Booking', client: 'Bilal Khan', staff: 'Usman Baig', reference: 'TB-9902', date: '2026-11-12', time: '04:00 PM', type: 'Flight Booking', status: 'Confirmed', color: 'blue' },
  { id: 'APT-408', title: 'Client Follow-up', client: 'Usman Baig', staff: 'Aisha Khan', reference: 'CF-1130', date: '2026-11-12', time: '05:00 PM', type: 'Consultation', status: 'Confirmed', color: 'red' },
  { id: 'APT-409', title: 'Travel Consultation', client: 'Bilal Ahmed', staff: 'Aisha Khan', reference: 'TC-7790', date: '2026-11-14', time: '03:00 PM', type: 'Schengen Visa', status: 'Confirmed', color: 'blue' },
  { id: 'APT-410', title: 'Group Tour Briefing', client: 'Zain Abbas', staff: 'Usman Baig', reference: 'GT-4452', date: '2026-11-15', time: '11:30 AM', type: 'Europe Group Tour', status: 'Confirmed', color: 'red' },
  { id: 'APT-411', title: 'Visa Interview Prep', client: 'Nadia Aslam', staff: 'Hamza Ali', reference: 'VI-6681', date: '2026-11-16', time: '01:00 PM', type: 'UK Visit Visa', status: 'Pending', color: 'purple' },
  { id: 'APT-412', title: 'Umrah Package Briefing', client: 'Ayesha Khan', staff: 'Aisha Khan', reference: 'UM-2094', date: '2026-11-18', time: '02:00 PM', type: 'Umrah Package', status: 'Confirmed', color: 'red' },
]

const appointmentTabs = [
  { label: 'Calendar', href: '/appointments/calendar', icon: CalendarDays },
  { label: 'Upcoming Appointments', href: '/appointments/upcoming', icon: Clock3 },
  { label: 'All Appointments', href: '/appointments/upcoming', icon: FileText },
  { label: 'Completed', href: '/appointments/upcoming', icon: CheckCircle2 },
  { label: 'Cancelled', href: '/appointments/upcoming', icon: CircleX },
  { label: 'Rescheduled', href: '/appointments/upcoming', icon: CalendarDays },
  { label: 'Appointment Types', href: '/appointments/upcoming', icon: Users },
]

const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const monthLabel = (date: Date) => date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

function UpcomingTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar upcoming-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, documents..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><MapPin size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function UpcomingAppointmentsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [appointments, setAppointments] = useState(initialAppointments)
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 10, 12))
  const [displayMonth, setDisplayMonth] = useState(new Date(2026, 10, 1))
  const [activeStatus, setActiveStatus] = useState('Upcoming Appointments')
  const [typeDraft, setTypeDraft] = useState('')
  const [staffDraft, setStaffDraft] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [staffFilter, setStaffFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRecord | null>(null)
  const [message, setMessage] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newClient, setNewClient] = useState('')
  const [newTime, setNewTime] = useState('10:00')
  const [newType, setNewType] = useState('Consultation')
  const [newStaff, setNewStaff] = useState('Aisha Khan')

  const filteredAppointments = useMemo(() => appointments.filter(item =>
    (!typeFilter || item.type === typeFilter)
    && (!staffFilter || item.staff === staffFilter)
    && (activeStatus === 'Upcoming Appointments'
      ? !['Completed', 'Cancelled'].includes(item.status)
      : activeStatus === 'All Appointments' || item.status === activeStatus),
  ), [appointments, typeFilter, staffFilter, activeStatus])
  const dayAppointments = filteredAppointments.filter(item => item.date === dateKey(selectedDate))
  const upcomingAppointments = filteredAppointments.filter(item => item.date >= dateKey(selectedDate)).slice(0, 5)

  const calendarStart = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1)
  const daysInMonth = new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 0).getDate()
  const cellsInMonth = daysInMonth + calendarStart.getDay()
  const calendarCells = Array.from({ length: Math.ceil(cellsInMonth / 7) * 7 }, (_, index) =>
    new Date(displayMonth.getFullYear(), displayMonth.getMonth(), index - calendarStart.getDay() + 1),
  )

  const changeMonth = (amount: number) => setDisplayMonth(current => new Date(current.getFullYear(), current.getMonth() + amount, 1))
  const clearFilters = () => {
    setTypeDraft('')
    setStaffDraft('')
    setTypeFilter('')
    setStaffFilter('')
  }
  const applyFilters = () => {
    setTypeFilter(typeDraft)
    setStaffFilter(staffDraft)
  }
  const openNewAppointment = () => {
    setNewTitle('')
    setNewClient('')
    setNewTime('10:00')
    setNewType('Consultation')
    setNewStaff('Aisha Khan')
    setModalOpen(true)
  }
  const saveAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const [hour, minute] = newTime.split(':').map(Number)
    const appointment: AppointmentRecord = {
      id: `APT-${Date.now()}`,
      title: newTitle.trim(),
      client: newClient.trim(),
      staff: newStaff,
      reference: 'New appointment',
      date: dateKey(selectedDate),
      time: `${String(hour % 12 || 12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`,
      type: newType,
      status: 'Confirmed',
      color: newType === 'Document Review' ? 'purple' : newType === 'Consultation' ? 'blue' : 'red',
    }
    setAppointments(current => [...current, appointment])
    setModalOpen(false)
    setMessage(`Appointment scheduled for ${appointment.client}.`)
  }
  const statusClass = (status: UpcomingStatus) => status.toLowerCase()

  return <AppShell
    sidebar={<WorkspaceSidebar active="Appointments" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<UpcomingTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="upcoming-appointments-page">
      <nav className="upcoming-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Appointments</span><ChevronRight size={13} /><b>Upcoming Appointments</b></nav>

      <header className="upcoming-heading"><div className="upcoming-heading-title"><CalendarDays size={34} /><div><h1>Upcoming Appointments</h1><p>View and manage all scheduled appointments with clients, including visa consultations, document submissions, and travel planning meetings.</p></div></div><button className="client-primary-button" onClick={openNewAppointment}><Plus size={16} />New Appointment</button></header>

      <nav className="upcoming-tabs" aria-label="Appointment sections">{appointmentTabs.map(({ label, href, icon: Icon }) => <button key={label} className={(label === 'Upcoming Appointments' ? activeStatus === label : ['All Appointments', 'Completed', 'Cancelled', 'Rescheduled'].includes(label) && activeStatus === label) ? 'is-active' : ''} onClick={() => label === 'Calendar' ? window.location.href = href : ['Upcoming Appointments', 'All Appointments', 'Completed', 'Cancelled', 'Rescheduled'].includes(label) ? setActiveStatus(label) : setMessage(`${label} is coming soon.`)}><Icon size={15} />{label}</button>)}<button className="upcoming-new-tab" onClick={openNewAppointment}><Plus size={15} />New Appointment</button></nav>

      <section className="upcoming-metrics" aria-label="Appointment metrics"><article><span className="upcoming-metric-icon metric-red"><CalendarDays size={21} /></span><div><b>18</b><small>Upcoming</small></div></article><article><span className="upcoming-metric-icon metric-green"><CheckCircle2 size={22} /></span><div><b>42</b><small>Completed</small></div></article><article><span className="upcoming-metric-icon metric-amber"><Clock3 size={22} /></span><div><b>6</b><small>Today</small></div></article><article><span className="upcoming-metric-icon metric-blue"><Users size={21} /></span><div><b>24</b><small>This Week</small></div></article></section>

      <div className="upcoming-workspace">
        <aside className="upcoming-filter-column">
          <section className="upcoming-date-card"><header><CalendarDays size={16} /><h2>Select Date</h2></header><div className="upcoming-mini-month"><button aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={16} /></button><b>{monthLabel(displayMonth)}</b><button aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={16} /></button></div><div className="upcoming-mini-grid">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <b key={day}>{day}</b>)}{calendarCells.map((date, index) => <button key={`${dateKey(date)}-${index}`} className={`${date.getMonth() === displayMonth.getMonth() ? '' : 'is-outside'}${dateKey(date) === dateKey(selectedDate) ? ' is-selected' : ''}`} onClick={() => { setSelectedDate(date); if (date.getMonth() !== displayMonth.getMonth()) setDisplayMonth(new Date(date.getFullYear(), date.getMonth(), 1)) }}>{date.getDate()}</button>)}</div></section>
          <section className="upcoming-filter-card"><header><Filter size={15} /><h2>Appointment Type</h2></header><label><span className="sr-only">Appointment type</span><select aria-label="Appointment type filter" value={typeDraft} onChange={event => setTypeDraft(event.target.value)}><option value="">All Types</option>{Array.from(new Set(appointments.map(item => item.type))).map(type => <option key={type}>{type}</option>)}</select><ChevronDown size={13} /></label><header><Users size={15} /><h2>Staff / Consultant</h2></header><label><span className="sr-only">Staff or consultant</span><select aria-label="Staff filter" value={staffDraft} onChange={event => setStaffDraft(event.target.value)}><option value="">All Staff</option>{Array.from(new Set(appointments.map(item => item.staff))).map(staff => <option key={staff}>{staff}</option>)}</select><ChevronDown size={13} /></label><div className="upcoming-filter-actions"><button className="client-primary-button" onClick={applyFilters}><Filter size={14} />Apply Filter</button><button className="client-secondary-button" onClick={clearFilters}>Clear</button></div></section>
        </aside>

        <section className="selected-day-card"><header><div><CalendarDays size={17} /><h2>Appointments – {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</h2></div><b>{selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}</b></header><div className="selected-day-list">{dayAppointments.map(item => <article key={item.id}><time>{item.time}</time><button className={`selected-day-event event-${item.color}`} onClick={() => setSelectedAppointment(item)}><span className="selected-event-icon">{item.color === 'blue' ? <Plane size={16} /> : item.color === 'purple' ? <FileText size={16} /> : <Users size={16} />}</span><span className="selected-event-copy"><b>{item.title}</b><small><Users size={11} />{item.client}<i /> <FileText size={11} />{item.reference}</small></span><em className={`upcoming-status status-${statusClass(item.status)}`}>{item.status}</em><MoreHorizontal size={15} aria-hidden="true" /></button></article>)}{dayAppointments.length === 0 && <p className="upcoming-empty">No appointments scheduled for this date.</p>}</div></section>

        <aside className="next-seven-card"><header><div><CalendarDays size={17} /><h2>Upcoming Appointments (Next 7 Days)</h2></div><button onClick={() => setActiveStatus('All Appointments')}>View All</button></header><div className="next-seven-list">{upcomingAppointments.slice(0, 5).map(item => <article key={item.id}><button className="next-seven-date" onClick={() => setSelectedDate(new Date(`${item.date}T12:00:00`))}><b>{new Date(`${item.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' })}</b><span>{new Date(`${item.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span></button><button className="next-seven-info" onClick={() => setSelectedAppointment(item)}><b>{item.title}</b><span><Users size={11} />{item.client}</span><small><Plane size={11} />{item.type}</small></button><div className="next-seven-status"><span><Clock3 size={12} />{item.time}</span><em className={`upcoming-status status-${statusClass(item.status)}`}>{item.status}</em><details><summary aria-label={`More actions for ${item.title}`}><MoreHorizontal size={15} /></summary><div><button onClick={() => setMessage(`Reminder sent to ${item.client}.`)}><Bell size={12} />Send Reminder</button><button onClick={() => setSelectedAppointment(item)}><FileText size={12} />View Details</button></div></details></div></article>)}{upcomingAppointments.length === 0 && <p className="upcoming-empty">No upcoming appointments.</p>}</div></aside>
      </div>

      {message && <div className="upcoming-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {selectedAppointment && <div className="upcoming-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedAppointment(null) }}><section className="upcoming-modal" role="dialog" aria-modal="true" aria-labelledby="upcoming-detail-title"><header><div><CalendarDays size={18} /><h2 id="upcoming-detail-title">{selectedAppointment.title}</h2></div><button aria-label="Close appointment details" onClick={() => setSelectedAppointment(null)}><X size={17} /></button></header><dl><div><dt>Client</dt><dd>{selectedAppointment.client}</dd></div><div><dt>Date</dt><dd>{new Date(`${selectedAppointment.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</dd></div><div><dt>Time</dt><dd>{selectedAppointment.time}</dd></div><div><dt>Staff / Consultant</dt><dd>{selectedAppointment.staff}</dd></div><div><dt>Reference</dt><dd>{selectedAppointment.reference}</dd></div><div><dt>Status</dt><dd>{selectedAppointment.status}</dd></div></dl><footer><button className="client-secondary-button" onClick={() => setSelectedAppointment(null)}>Close</button><button className="client-primary-button" onClick={() => { setMessage(`Reminder sent to ${selectedAppointment.client}.`); setSelectedAppointment(null) }}><Bell size={14} />Send Reminder</button></footer></section></div>}
      {modalOpen && <div className="upcoming-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModalOpen(false) }}><section className="upcoming-modal" role="dialog" aria-modal="true" aria-labelledby="upcoming-new-title"><header><div><CalendarDays size={18} /><h2 id="upcoming-new-title">New Appointment</h2></div><button aria-label="Close appointment form" onClick={() => setModalOpen(false)}><X size={17} /></button></header><form onSubmit={saveAppointment}><label>Appointment title<input required value={newTitle} onChange={event => setNewTitle(event.target.value)} placeholder="e.g. Visa Consultation" /></label><label>Client name<input required value={newClient} onChange={event => setNewClient(event.target.value)} placeholder="Enter client name" /></label><label>Date<input type="date" value={dateKey(selectedDate)} onChange={event => { const [year, month, day] = event.target.value.split('-').map(Number); setSelectedDate(new Date(year, month - 1, day)); setDisplayMonth(new Date(year, month - 1, 1)) }} /></label><div className="upcoming-form-row"><label>Time<input type="time" value={newTime} onChange={event => setNewTime(event.target.value)} /></label><label>Type<select value={newType} onChange={event => setNewType(event.target.value)}>{Array.from(new Set(appointments.map(item => item.type))).map(type => <option key={type}>{type}</option>)}</select></label></div><label>Staff / Consultant<select value={newStaff} onChange={event => setNewStaff(event.target.value)}>{Array.from(new Set(appointments.map(item => item.staff))).map(staff => <option key={staff}>{staff}</option>)}</select></label><footer><button type="button" className="client-secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="client-primary-button"><Plus size={14} />Schedule Appointment</button></footer></form></section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Open appointments') setCommandOpen(false)
    }} />
  </AppShell>
}

export default UpcomingAppointmentsPage

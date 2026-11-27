import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, CircleX, Clock3, Home, MapPin, Menu, Plus,
  Filter, FileText, Layers3, Search, UserRound, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './AppointmentCalendarPage.css'

type CalendarView = 'Day' | 'Week' | 'Month'
type Appointment = {
  id: string
  title: string
  client: string
  staff: string
  date: string
  time: string
  type: string
  status: 'Confirmed' | 'Pending' | 'Cancelled'
  branch: string
  color: string
}

const initialAppointments: Appointment[] = [
  { id: 'APT-301', title: 'Visa Consultation', client: 'Ali Raza', staff: 'Aisha Khan', date: '2026-11-03', time: '11:00 AM', type: 'Consultation', status: 'Confirmed', branch: 'Main Branch', color: 'blue' },
  { id: 'APT-302', title: 'Umrah Briefing', client: 'Ayesha Khan', staff: 'Usman Baig', date: '2026-11-05', time: '02:00 PM', type: 'Travel Briefing', status: 'Confirmed', branch: 'Main Branch', color: 'red' },
  { id: 'APT-303', title: 'Document Review', client: 'Michael Lee', staff: 'Usman Baig', date: '2026-11-10', time: '04:30 PM', type: 'Document Review', status: 'Pending', branch: 'Downtown', color: 'purple' },
  { id: 'APT-304', title: 'Ticket Booking', client: 'Sarah Collins', staff: 'Aisha Khan', date: '2026-11-12', time: '11:00 AM', type: 'Booking', status: 'Confirmed', branch: 'Main Branch', color: 'green' },
  { id: 'APT-305', title: 'Travel Consultation', client: 'Bilal Ahmed', staff: 'Aisha Khan', date: '2026-11-14', time: '03:00 PM', type: 'Consultation', status: 'Confirmed', branch: 'Downtown', color: 'blue' },
  { id: 'APT-306', title: 'Visa Interview Prep', client: 'Sara Noor', staff: 'Usman Baig', date: '2026-11-18', time: '01:00 PM', type: 'Interview Prep', status: 'Pending', branch: 'Main Branch', color: 'pink' },
  { id: 'APT-307', title: 'Group Tour Briefing', client: 'Imran Khalid', staff: 'Aisha Khan', date: '2026-11-20', time: '02:00 PM', type: 'Travel Briefing', status: 'Confirmed', branch: 'Main Branch', color: 'blue' },
  { id: 'APT-308', title: 'Insurance Meeting', client: 'Maya Patel', staff: 'Usman Baig', date: '2026-11-24', time: '11:30 AM', type: 'Consultation', status: 'Confirmed', branch: 'Downtown', color: 'green' },
  { id: 'APT-309', title: 'Umrah Follow-up', client: 'Hassan Ali', staff: 'Aisha Khan', date: '2026-11-26', time: '04:00 PM', type: 'Follow-up', status: 'Pending', branch: 'Main Branch', color: 'blue' },
  { id: 'APT-310', title: 'Client Meeting', client: 'Rania Iqbal', staff: 'Usman Baig', date: '2026-11-28', time: '03:00 PM', type: 'Consultation', status: 'Confirmed', branch: 'Main Branch', color: 'pink' },
]

const appointmentSections = [
  { label: 'Calendar', href: '/appointments/calendar' },
  { label: 'All Appointments' },
  { label: 'New Appointment' },
  { label: 'Appointment Types' },
  { label: 'Reminders' },
  { label: 'Sync Calendar' },
]

const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const sameDate = (left: Date, right: Date) => dateKey(left) === dateKey(right)
const monthLabel = (date: Date) => date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
const dayLabel = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const weekStart = (date: Date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  start.setDate(start.getDate() - start.getDay())
  return start
}

function AppointmentTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar appointment-topbar">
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

function AppointmentCalendarPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [appointments, setAppointments] = useState(initialAppointments)
  const [view, setView] = useState<CalendarView>('Month')
  const [displayMonth, setDisplayMonth] = useState(new Date(2026, 10, 1))
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 10, 12))
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [staffFilter, setStaffFilter] = useState('')
  const [branchFilter, setBranchFilter] = useState('')
  const [eventDetail, setEventDetail] = useState<Appointment | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newClient, setNewClient] = useState('')
  const [newTime, setNewTime] = useState('10:00')
  const [newType, setNewType] = useState('Consultation')

  const visibleAppointments = useMemo(() => appointments.filter(item =>
    (!typeFilter || item.type === typeFilter)
    && (!statusFilter || item.status === statusFilter)
    && (!staffFilter || item.staff === staffFilter)
    && (!branchFilter || item.branch === branchFilter),
  ), [appointments, typeFilter, statusFilter, staffFilter, branchFilter])
  const selectedDayAppointments = visibleAppointments.filter(item => item.date === dateKey(selectedDate))
  const nextAppointments = visibleAppointments.filter(item => item.date > dateKey(selectedDate)).slice(0, 5)

  const changeMonth = (amount: number) => setDisplayMonth(current => new Date(current.getFullYear(), current.getMonth() + amount, 1))
  const resetFilters = () => {
    setTypeFilter('')
    setStatusFilter('')
    setStaffFilter('')
    setBranchFilter('')
  }
  const openNewAppointment = () => {
    setNewTitle('')
    setNewClient('')
    setNewTime('10:00')
    setNewType('Consultation')
    setModalOpen(true)
  }
  const saveAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const appointmentDate = dateKey(selectedDate)
    const [hour, minute] = newTime.split(':').map(Number)
    const suffix = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    const appointment: Appointment = {
      id: `APT-${Date.now()}`,
      title: newTitle.trim(),
      client: newClient.trim(),
      staff: 'Aisha Khan',
      date: appointmentDate,
      time: `${String(displayHour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${suffix}`,
      type: newType,
      status: 'Confirmed',
      branch: 'Main Branch',
      color: newType === 'Document Review' ? 'purple' : newType === 'Travel Briefing' ? 'red' : 'blue',
    }
    setAppointments(current => [...current, appointment])
    setDisplayMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))
    setModalOpen(false)
    setMessage(`Appointment scheduled with ${appointment.client}.`)
  }

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
    if (date.getMonth() !== displayMonth.getMonth() || date.getFullYear() !== displayMonth.getFullYear()) {
      setDisplayMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    }
  }

  const monthCells = Array.from({ length: 42 }, (_, index) => {
    const first = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1)
    const date = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1 - first.getDay() + index)
    return date
  })
  const quickCalendarDays = new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 0).getDate() + new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1).getDay()
  const quickCalendarCells = monthCells.slice(0, Math.ceil(quickCalendarDays / 7) * 7)
  const weekCells = Array.from({ length: 7 }, (_, index) => {
    const date = weekStart(selectedDate)
    date.setDate(date.getDate() + index)
    return date
  })
  const currentCells = view === 'Month' ? monthCells : view === 'Week' ? weekCells : [selectedDate]

  return <AppShell
    sidebar={<WorkspaceSidebar active="Appointments" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<AppointmentTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="appointment-calendar-page">
      <nav className="appointment-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Appointments</span><ChevronRight size={13} /><b>Calendar</b></nav>

      <header className="appointment-heading">
        <div className="appointment-heading-title"><CalendarDays size={34} /><div><h1>Appointments</h1><p>Schedule and manage client appointments, consultations, and travel visa meetings.</p></div></div>
        <button className="client-primary-button" onClick={openNewAppointment}><Plus size={16} />New Appointment</button>
      </header>

      <nav className="appointment-tabs" aria-label="Appointment sections">
        {appointmentSections.map(({ label, href }) => <button key={label} className={label === 'Calendar' ? 'is-active' : ''} onClick={() => href ? window.location.href = href : label === 'New Appointment' ? openNewAppointment() : setMessage(`${label} is coming soon.`)}>{label === 'Calendar' ? <CalendarDays size={15} /> : label === 'Appointment Types' ? <Layers3 size={15} /> : label === 'Reminders' ? <Bell size={15} /> : label === 'Sync Calendar' ? <CheckCircle2 size={15} /> : label === 'New Appointment' ? <Plus size={15} /> : <FileText size={15} />}{label}</button>)}
      </nav>

      <div className="appointment-dashboard">
        <aside className="appointment-left-column">
          <section className="appointment-summary-card"><header><CalendarDays size={16} /><div><h2>Appointment Summary</h2><span>This Month</span></div></header><div className="appointment-summary-grid">
            <article><span className="summary-icon summary-total"><CalendarDays size={17} /></span><div><b>32</b><small>Total</small></div></article>
            <article><span className="summary-icon summary-completed"><CheckCircle2 size={19} /></span><div><b>24</b><small>Completed</small></div></article>
            <article><span className="summary-icon summary-upcoming"><Clock3 size={19} /></span><div><b>5</b><small>Upcoming</small></div></article>
            <article><span className="summary-icon summary-cancelled"><CircleX size={19} /></span><div><b>3</b><small>Cancelled</small></div></article>
          </div></section>
          <section className="today-appointments-card"><header><div><CalendarDays size={16} /><h2>{sameDate(selectedDate, new Date(2026, 10, 12)) ? "Today's Appointments" : `${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}'s Appointments`} ({selectedDayAppointments.length})</h2></div><button onClick={() => setMessage('Showing appointments for the selected date.')}>View All</button></header>
            <div className="today-appointment-list">{selectedDayAppointments.map(item => <button key={item.id} className={`today-appointment ${item.status === 'Pending' ? 'is-pending' : ''}`} onClick={() => setEventDetail(item)}><time>{item.time}</time><span><b>{item.title}</b><small><UserRound size={12} />{item.staff}</small></span><em className={`appointment-status status-${item.status.toLowerCase()}`}>{item.status}</em></button>)}{selectedDayAppointments.length === 0 && <p className="appointment-empty">No appointments scheduled for this date.</p>}</div>
          </section>
        </aside>

        <section className="appointment-calendar-card">
          <header className="appointment-calendar-header"><div><CalendarDays size={17} /><h2>Appointment Calendar</h2></div><div className="calendar-view-switch">{(['Day', 'Week', 'Month'] as CalendarView[]).map(item => <button key={item} className={view === item ? 'is-active' : ''} onClick={() => setView(item)}>{item}</button>)}</div></header>
          <div className="calendar-month-navigation"><div><button aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={16} /></button><button className="calendar-today-button" onClick={() => { const today = new Date(2026, 10, 12); handleDateClick(today); setView('Month') }}>Today</button><button aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={16} /></button></div><h3>{view === 'Day' ? dayLabel(selectedDate) : view === 'Week' ? `${weekCells[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${weekCells[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : monthLabel(displayMonth)}</h3></div>
          <div className={`calendar-grid calendar-grid--${view.toLowerCase()}`}>
            <div className="calendar-weekdays">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <span key={day}>{day}</span>)}</div>
            <div className="calendar-days" style={{ gridTemplateColumns: `repeat(${view === 'Day' ? 1 : 7}, minmax(0, 1fr))` }}>
              {currentCells.map((date, index) => {
                const events = visibleAppointments.filter(item => item.date === dateKey(date))
                const inDisplayedMonth = date.getMonth() === displayMonth.getMonth()
                return <article key={`${dateKey(date)}-${index}`} className={`calendar-day${!inDisplayedMonth && view === 'Month' ? ' is-outside' : ''}${sameDate(date, selectedDate) ? ' is-selected' : ''}${sameDate(date, new Date(2026, 10, 12)) ? ' is-today' : ''}`} onClick={() => handleDateClick(date)}>
                  <button className="calendar-day-number" onClick={event => { event.stopPropagation(); handleDateClick(date) }}>{date.getDate()}</button>
                  <div className="calendar-day-events">{events.slice(0, view === 'Month' ? 2 : 8).map(item => <button key={item.id} className={`calendar-event event-${item.color}`} onClick={event => { event.stopPropagation(); setEventDetail(item) }}><i /><b>{item.title}</b><span>{item.time}</span></button>)}{events.length > 2 && view === 'Month' && <small>+{events.length - 2} more</small>}</div>
                </article>
              })}
            </div>
          </div>
        </section>

        <aside className="appointment-right-column">
          <section className="quick-calendar-card"><header><CalendarDays size={15} /><h2>Quick Calendar</h2></header><div className="quick-calendar-title"><button aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={15} /></button><b>{monthLabel(displayMonth)}</b><button aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={15} /></button></div><div className="quick-calendar-grid">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <b key={`${day}-${index}`}>{day}</b>)}{quickCalendarCells.map((date, index) => <button key={`quick-${dateKey(date)}-${index}`} className={`${date.getMonth() === displayMonth.getMonth() ? '' : 'is-outside'}${sameDate(date, selectedDate) ? ' is-selected' : ''}${sameDate(date, new Date(2026, 10, 12)) ? ' is-today' : ''}`} onClick={() => handleDateClick(date)}>{date.getDate()}</button>)}</div></section>

          <section className="appointment-filters-card"><header><Filter size={15} /><h2>Filters</h2><button onClick={resetFilters}>Clear</button></header><label><span className="sr-only">Appointment type</span><select aria-label="Appointment type filter" value={typeFilter} onChange={event => setTypeFilter(event.target.value)}><option value="">All Appointment Types</option>{Array.from(new Set(appointments.map(item => item.type))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label><label><span className="sr-only">Appointment status</span><select aria-label="Appointment status filter" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="">All Status</option>{['Confirmed', 'Pending', 'Cancelled'].map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label><label><span className="sr-only">Staff member</span><select aria-label="Staff filter" value={staffFilter} onChange={event => setStaffFilter(event.target.value)}><option value="">All Staff</option>{Array.from(new Set(appointments.map(item => item.staff))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label><label><span className="sr-only">Branch</span><select aria-label="Branch filter" value={branchFilter} onChange={event => setBranchFilter(event.target.value)}><option value="">All Branches</option>{Array.from(new Set(appointments.map(item => item.branch))).map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label></section>

          <section className="upcoming-appointments-card"><header><div><Clock3 size={15} /><h2>Upcoming Appointments ({nextAppointments.length})</h2></div><button onClick={() => setMessage('Upcoming appointments list opened.')}>View All</button></header><div>{nextAppointments.slice(0, 3).map(item => <button key={item.id} onClick={() => setEventDetail(item)}><CalendarDays size={14} /><span><b>{new Date(`${item.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} | {item.time}</b><small>{item.title} – {item.client}</small></span></button>)}{nextAppointments.length === 0 && <p className="appointment-empty">No upcoming appointments.</p>}</div></section>
        </aside>
      </div>

      {message && <div className="appointment-toast" role="status"><Check size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {eventDetail && <div className="appointment-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setEventDetail(null) }}><section className="appointment-modal" role="dialog" aria-modal="true" aria-labelledby="appointment-detail-title"><header><div><CalendarDays size={18} /><h2 id="appointment-detail-title">{eventDetail.title}</h2></div><button aria-label="Close appointment details" onClick={() => setEventDetail(null)}><X size={17} /></button></header><dl><div><dt>Client</dt><dd>{eventDetail.client}</dd></div><div><dt>Date</dt><dd>{new Date(`${eventDetail.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</dd></div><div><dt>Time</dt><dd>{eventDetail.time}</dd></div><div><dt>Assigned staff</dt><dd>{eventDetail.staff}</dd></div><div><dt>Type</dt><dd>{eventDetail.type}</dd></div><div><dt>Status</dt><dd>{eventDetail.status}</dd></div></dl><footer><button className="client-secondary-button" onClick={() => setEventDetail(null)}>Close</button><button className="client-primary-button" onClick={() => { setEventDetail(null); setMessage('Appointment details are ready to edit.') }}><Check size={14} />Done</button></footer></section></div>}
      {modalOpen && <div className="appointment-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModalOpen(false) }}><section className="appointment-modal" role="dialog" aria-modal="true" aria-labelledby="new-appointment-title"><header><div><CalendarDays size={18} /><h2 id="new-appointment-title">New Appointment</h2></div><button aria-label="Close appointment form" onClick={() => setModalOpen(false)}><X size={17} /></button></header><form onSubmit={saveAppointment}><label>Appointment title<input required value={newTitle} onChange={event => setNewTitle(event.target.value)} placeholder="e.g. Visa Consultation" /></label><label>Client name<input required value={newClient} onChange={event => setNewClient(event.target.value)} placeholder="Enter client name" /></label><label>Date<input type="date" value={dateKey(selectedDate)} onChange={event => { const [year, month, day] = event.target.value.split('-').map(Number); handleDateClick(new Date(year, month - 1, day)) }} /></label><div className="appointment-form-row"><label>Time<input type="time" value={newTime} onChange={event => setNewTime(event.target.value)} /></label><label>Type<select value={newType} onChange={event => setNewType(event.target.value)}>{['Consultation', 'Document Review', 'Travel Briefing', 'Booking', 'Interview Prep', 'Follow-up'].map(type => <option key={type}>{type}</option>)}</select></label></div><footer><button type="button" className="client-secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="client-primary-button"><Plus size={14} />Schedule Appointment</button></footer></form></section></div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Open appointments') setCommandOpen(false)
    }} />
  </AppShell>
}

export default AppointmentCalendarPage

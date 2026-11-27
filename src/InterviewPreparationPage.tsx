import { useMemo, useState, type FormEvent } from 'react'
import {
  Bell, BookOpen, BriefcaseBusiness, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, Clock3, FileCheck2, FileText,
  Home, MapPin, Menu, MessageSquareText, Pencil, Play, Plus, Search,
  ShieldCheck, Star, Users, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './InterviewPreparationPage.css'

type PreparationStatus = 'In Preparation' | 'Ready' | 'Scheduled'
type Applicant = { name: string; caseNo: string; visa: string; status: PreparationStatus }
type ChecklistItem = { label: string; icon: typeof FileText; complete: boolean }

const initialApplicants: Applicant[] = [
  { name: 'Ali Raza', caseNo: 'VC-1045', visa: 'Visit Visa – USA', status: 'In Preparation' },
  { name: 'Sara Khan', caseNo: 'UM-2093', visa: 'Umrah Visa', status: 'Ready' },
  { name: 'Hamza Ali', caseNo: 'DR-3321', visa: 'Study Visa – UK', status: 'In Preparation' },
  { name: 'Maryam Fatima', caseNo: 'TC-7789', visa: 'Tourist Visa – Turkey', status: 'Scheduled' },
  { name: 'Zain Abbas', caseNo: 'GT-4451', visa: 'Visit Visa – Schengen', status: 'Ready' },
  { name: 'Nadia Aslam', caseNo: 'VI-6680', visa: 'Visit Visa – Canada', status: 'In Preparation' },
  { name: 'Bilal Ahmed', caseNo: 'VC-1046', visa: 'Visit Visa – Australia', status: 'Scheduled' },
  { name: 'Ayesha Khan', caseNo: 'ST-2351', visa: 'Study Visa – Canada', status: 'Ready' },
  { name: 'Usman Baig', caseNo: 'VC-1050', visa: 'Visit Visa – UK', status: 'In Preparation' },
  { name: 'Maham Tariq', caseNo: 'SP-9421', visa: 'Student Visa – USA', status: 'Scheduled' },
  { name: 'Omar Farooq', caseNo: 'VC-1058', visa: 'Visit Visa – UAE', status: 'Ready' },
  { name: 'Hira Shah', caseNo: 'TR-6702', visa: 'Tourist Visa – Japan', status: 'In Preparation' },
]

const initialChecklist: ChecklistItem[] = [
  { label: 'Review Application & Travel Purpose', icon: Users, complete: true },
  { label: 'Verify All Required Documents', icon: FileText, complete: true },
  { label: 'Prepare Travel Itinerary & Plan', icon: BriefcaseBusiness, complete: true },
  { label: 'Practice Common Interview Questions', icon: Star, complete: true },
  { label: 'Conduct Mock Interview', icon: MessageSquareText, complete: true },
  { label: 'Discuss Do’s and Don’ts (Interview Etiquette)', icon: CircleHelp, complete: false },
  { label: 'Prepare Financial & Ties to Home Country', icon: BriefcaseBusiness, complete: false },
  { label: 'Final Review & Readiness Confirmation', icon: CheckCircle2, complete: false },
]

const prepTabs = [
  { label: 'Interview Preparation', icon: Users },
  { label: 'Question Bank', icon: CircleHelp },
  { label: 'Mock Interviews', icon: Play },
  { label: 'Preparation Materials', icon: BookOpen },
  { label: 'Interview Results', icon: BarChartIcon },
]

const practiceQuestions = [
  { question: 'What is the purpose of your visit?', answer: 'Clearly explain your travel plans and the main purpose of your trip.' },
  { question: 'How long do you plan to stay?', answer: 'Share the dates from your itinerary and explain your return plans.' },
  { question: 'Who is funding your trip?', answer: 'Describe your funding source and refer to your supporting financial documents.' },
  { question: 'What ties do you have to your home country?', answer: 'Explain your work, family, studies, and other commitments at home.' },
]

function BarChartIcon({ size = 16 }: { size?: number }) {
  return <span className="prep-bars-icon" style={{ width: size, height: size }} aria-hidden="true"><i /><i /><i /></span>
}

function InterviewTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar interview-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, documents..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function InterviewPreparationPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [applicants, setApplicants] = useState(initialApplicants)
  const [selectedCase, setSelectedCase] = useState(initialApplicants[0].caseNo)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [activeTab, setActiveTab] = useState('Interview Preparation')
  const [activeSection, setActiveSection] = useState('Preparation Checklist')
  const [checklist, setChecklist] = useState(initialChecklist)
  const [documents, setDocuments] = useState([true, true, true, true, true])
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const [mockStarted, setMockStarted] = useState(false)
  const [notes, setNotes] = useState('')
  const [toast, setToast] = useState('')
  const [dialog, setDialog] = useState<'new' | 'edit' | null>(null)
  const [newName, setNewName] = useState('')
  const [newCaseNo, setNewCaseNo] = useState('')
  const [newVisa, setNewVisa] = useState('')
  const [interviewDate, setInterviewDate] = useState('2026-11-18')
  const [interviewTime, setInterviewTime] = useState('10:30')
  const [interviewLocation, setInterviewLocation] = useState('U.S. Embassy, Islamabad')
  const [interviewType, setInterviewType] = useState('Visa Interview (B1/B2)')
  const selectedApplicant = applicants.find(applicant => applicant.caseNo === selectedCase) ?? applicants[0]
  const filteredApplicants = useMemo(() => applicants.filter(applicant =>
    `${applicant.name} ${applicant.caseNo} ${applicant.visa}`.toLowerCase().includes(search.toLowerCase()),
  ), [applicants, search])
  const checklistComplete = checklist.filter(item => item.complete).length
  const initials = selectedApplicant.name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()
  const visibleApplicants = filteredApplicants.slice(page * 6, page * 6 + 6)

  const createPreparation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const applicant = { name: newName.trim(), caseNo: newCaseNo.trim(), visa: newVisa.trim(), status: 'In Preparation' as const }
    setApplicants(current => [applicant, ...current])
    setSelectedCase(applicant.caseNo)
    setPage(0)
    setDialog(null)
    setNewName('')
    setNewCaseNo('')
    setNewVisa('')
    setToast(`Interview preparation created for ${applicant.name}.`)
  }

  const saveInterviewDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDialog(null)
    setToast('Interview details updated.')
  }

  const updateChecklist = (index: number) => setChecklist(current => current.map((item, itemIndex) =>
    itemIndex === index ? { ...item, complete: !item.complete } : item,
  ))

  const switchTab = (tab: string) => {
    setActiveTab(tab)
    setActiveSection('Preparation Checklist')
    setOpenQuestion(null)
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Appointments" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<InterviewTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="interview-page">
      <nav className="interview-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Appointments</span><ChevronRight size={13} /><b>Interview Preparation</b></nav>
      <header className="interview-heading"><div className="interview-heading-title"><CalendarDays size={34} /><div><h1>Interview Preparation</h1><p>Prepare clients for visa interviews with question sets, documents, guidance, and mock interview tracking.</p></div></div><button className="client-primary-button" onClick={() => setDialog('new')}><Plus size={16} />New Preparation</button></header>

      <nav className="interview-main-tabs" aria-label="Interview preparation sections">{prepTabs.map(({ label, icon: Icon }) => <button key={label} className={activeTab === label ? 'is-active' : ''} onClick={() => switchTab(label)}><Icon size={15} />{label}</button>)}</nav>

      <div className="interview-workspace">
        <section className="interview-applicants panel">
          <header className="interview-panel-heading"><h2><Users size={16} />Select Case / Applicant ({filteredApplicants.length})</h2><button aria-label="Add interview preparation" onClick={() => setDialog('new')}><Plus size={15} /></button></header>
          <label className="interview-search"><Search size={15} /><input aria-label="Search applicants" placeholder="Search by name, case no. or visa type..." value={search} onChange={event => { setSearch(event.target.value); setPage(0) }} /></label>
          <div className="interview-applicant-list">{visibleApplicants.map(applicant => <button key={applicant.caseNo} className={`interview-applicant${selectedCase === applicant.caseNo ? ' is-selected' : ''}`} onClick={() => setSelectedCase(applicant.caseNo)}><span className="interview-avatar">{applicant.name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()}</span><span className="interview-applicant-copy"><b>{applicant.name}</b><small><span>{applicant.caseNo}</span><i />{applicant.visa}</small></span><em className={`prep-status status-${applicant.status.toLowerCase().replaceAll(' ', '-')}`}>{applicant.status}</em></button>)}
            {visibleApplicants.length === 0 && <p className="interview-no-results">No applicants match your search.</p>}</div>
          <footer className="interview-pagination"><span>Showing {filteredApplicants.length ? page * 6 + 1 : 0}–{Math.min(page * 6 + 6, filteredApplicants.length)} of {filteredApplicants.length}</span><div><button aria-label="Previous page" disabled={page === 0} onClick={() => setPage(current => Math.max(0, current - 1))}>‹</button><b>{page + 1}</b><button aria-label="Next page" disabled={(page + 1) * 6 >= filteredApplicants.length} onClick={() => setPage(current => current + 1)}>›</button></div></footer>
        </section>

        <section className="interview-main panel">
          <header className="interview-applicant-summary"><span className="interview-avatar interview-avatar-large">{initials}</span><div><h2>{selectedApplicant.name}</h2><p>Case No: <b>{selectedApplicant.caseNo}</b><i />Visa Type: <b>{selectedApplicant.visa}</b></p></div><em className={`prep-status status-${selectedApplicant.status.toLowerCase().replaceAll(' ', '-')}`}>{selectedApplicant.status}</em></header>
          <nav className="interview-subtabs" aria-label="Applicant preparation tools">{['Preparation Checklist', 'Practice Questions', 'Mock Interview', 'Notes & Guidance'].map((section, index) => {
            const Icon = [FileCheck2, CircleHelp, Play, FileText][index]
            return <button key={section} className={activeSection === section ? 'is-active' : ''} onClick={() => { setActiveTab('Interview Preparation'); setActiveSection(section) }}><Icon size={14} />{section}</button>
          })}</nav>
          {activeTab === 'Interview Preparation' && activeSection === 'Preparation Checklist' && <section className="interview-checklist"><header><div><h3><CalendarDays size={17} />Interview Preparation Checklist</h3><p>Complete each step to help the applicant feel prepared.</p></div><div className="interview-progress"><b>{checklistComplete} of {checklist.length} Completed</b><span><i style={{ width: `${checklistComplete / checklist.length * 100}%` }} /></span><small>{Math.round(checklistComplete / checklist.length * 100)}%</small></div></header><div className="interview-checklist-list">{checklist.map((item, index) => <button key={item.label} className={`interview-checklist-item${item.complete ? ' is-complete' : ''}`} onClick={() => updateChecklist(index)}><span className="interview-check-icon">{item.complete && <Check size={14} />}</span><item.icon size={16} /><b>{item.label}</b><em>{item.complete ? 'Completed' : 'Pending'}</em></button>)}</div></section>}
          {activeTab === 'Interview Preparation' && activeSection === 'Practice Questions' && <section className="interview-questions"><header><div><h3><CircleHelp size={17} />Practice Questions</h3><p>Review common questions and guidance with {selectedApplicant.name}.</p></div><span className="interview-count-pill">{practiceQuestions.length} questions</span></header>{practiceQuestions.map(({ question, answer }, index) => <article key={question} className="interview-question"><button onClick={() => setOpenQuestion(openQuestion === index ? null : index)}><span>{String(index + 1).padStart(2, '0')}</span><b>{question}</b><ChevronDown size={15} /></button>{openQuestion === index && <p>{answer}</p>}</article>)}</section>}
          {activeTab === 'Interview Preparation' && activeSection === 'Mock Interview' && <section className="interview-mock"><span className="interview-mock-icon"><Play size={22} /></span><h3>{mockStarted ? 'Mock Interview in Progress' : 'Practice in a realistic interview setting'}</h3><p>{mockStarted ? 'Use the practice questions and record notes for feedback after the session.' : `Run a guided mock interview with ${selectedApplicant.name} to build confidence before the appointment.`}</p>{mockStarted && <div className="interview-session-timer"><Clock3 size={15} />Session started · 00:00</div>}<button className="client-primary-button" onClick={() => { setMockStarted(value => !value); setToast(mockStarted ? 'Mock interview ended. Add feedback in Interview Results.' : 'Mock interview started.') }}><Play size={14} />{mockStarted ? 'End Mock Interview' : 'Start Mock Interview'}</button></section>}
          {activeTab === 'Interview Preparation' && activeSection === 'Notes & Guidance' && <section className="interview-notes"><header><div><h3><FileText size={17} />Notes &amp; Guidance</h3><p>Keep preparation notes for this applicant.</p></div><ShieldCheck size={19} /></header><label><span>Preparation notes</span><textarea value={notes} onChange={event => setNotes(event.target.value)} placeholder="Add important guidance, reminders, or follow-up notes..." /></label><div className="interview-note-footer"><span>{notes.length} characters</span><button className="client-primary-button" onClick={() => setToast('Preparation notes saved.')}><Check size={14} />Save Notes</button></div></section>}
          {activeTab === 'Question Bank' && <section className="interview-questions interview-question-bank"><header><div><h3><CircleHelp size={17} />Visa Interview Question Bank</h3><p>Practice common questions tailored to {selectedApplicant.visa}.</p></div><span className="interview-count-pill">{practiceQuestions.length} questions</span></header>{practiceQuestions.map(({ question, answer }, index) => <article key={question} className="interview-question"><button onClick={() => setOpenQuestion(openQuestion === index ? null : index)}><span>{String(index + 1).padStart(2, '0')}</span><b>{question}</b><ChevronDown size={15} /></button>{openQuestion === index && <p>{answer}</p>}</article>)}</section>}
          {activeTab === 'Mock Interviews' && <section className="interview-mock"><span className="interview-mock-icon"><Play size={22} /></span><h3>{mockStarted ? 'Mock Interview in Progress' : 'Mock Interviews'}</h3><p>{mockStarted ? 'Your guided practice session is active.' : `Schedule and track practice sessions for ${selectedApplicant.name}.`}</p><div className="interview-mock-details"><span><CalendarDays size={14} />{interviewDate ? new Date(`${interviewDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date not set'}</span><span><Clock3 size={14} />{interviewTime}</span></div><button className="client-primary-button" onClick={() => { setMockStarted(value => !value); setToast(mockStarted ? 'Mock interview ended.' : 'Mock interview started.') }}><Play size={14} />{mockStarted ? 'End Mock Interview' : 'Start Mock Interview'}</button></section>}
          {activeTab === 'Preparation Materials' && <section className="interview-materials"><header><div><h3><BookOpen size={17} />Preparation Materials</h3><p>Helpful resources for the {selectedApplicant.visa} interview.</p></div></header><div className="interview-material-grid">{[{ title: 'Interview Tips', detail: 'Practical guidance for interview day', icon: Play }, { title: 'Sample Questions', detail: 'Common questions and answer guidance', icon: FileText }, { title: 'Interview Guidelines', detail: 'Embassy interview guidelines', icon: BookOpen }].map(({ title, detail, icon: Icon }) => <button key={title} onClick={() => setToast(`${title} opened.`)}><Icon size={21} /><b>{title}</b><span>{detail}</span></button>)}</div></section>}
          {activeTab === 'Interview Results' && <section className="interview-results"><header><div><h3><BarChartIcon size={17} />Interview Results</h3><p>Readiness and feedback for completed interviews.</p></div></header><div className="interview-result-card"><span className="interview-result-score">—</span><div><b>No interview result recorded</b><p>Once the interview is complete, add the outcome and counsellor feedback here.</p></div></div><label>Feedback<textarea placeholder="Add interview outcome or feedback..." /></label><button className="client-primary-button" onClick={() => setToast('Interview feedback saved.')}><Check size={14} />Save Feedback</button></section>}
        </section>

        <aside className="interview-right-column">
          <section className="interview-details panel"><header><h2><CalendarDays size={16} />Interview Details</h2><button aria-label="Edit interview details" onClick={() => setDialog('edit')}><Pencil size={14} />Edit</button></header><dl><div><dt><CalendarDays size={14} />Interview Date</dt><dd>{new Date(`${interviewDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</dd></div><div><dt><Clock3 size={14} />Interview Time</dt><dd>{new Date(`2000-01-01T${interviewTime}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</dd></div><div><dt><MapPin size={14} />Location</dt><dd>{interviewLocation}</dd></div><div><dt><Users size={14} />Interview Type</dt><dd>{interviewType}</dd></div></dl></section>
          <section className="interview-documents panel"><header><h2><FileCheck2 size={16} />Required Documents</h2><em>{documents.filter(Boolean).length}/{documents.length}</em></header>{['Passport (Valid)', 'DS-160 Confirmation', 'Appointment Confirmation', 'Financial Proof (Bank Statement)', 'Travel Itinerary'].map((document, index) => <button key={document} className={`interview-document${documents[index] ? ' is-ready' : ''}`} onClick={() => setDocuments(current => current.map((ready, itemIndex) => itemIndex === index ? !ready : ready))}><FileText size={14} /><span>{document}</span>{documents[index] ? <CheckCircle2 size={15} /> : <span className="interview-doc-pending">Pending</span>}</button>)}</section>
          <section className="interview-resources panel"><header><h2><BookOpen size={16} />Preparation Resources</h2></header><div>{[{ label: 'Interview Tips', icon: Play }, { label: 'Sample Questions', icon: FileText }, { label: 'Guidelines (PDF)', icon: BookOpen }].map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActiveTab(label === 'Sample Questions' ? 'Question Bank' : 'Preparation Materials'); setToast(`${label} selected.`) }}><Icon size={20} /><span>{label}</span></button>)}</div></section>
        </aside>
      </div>

      {toast && <div className="interview-toast" role="status"><Check size={15} /><span>{toast}</span><button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={14} /></button></div>}
      {dialog && <div className="interview-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDialog(null) }}><section className="interview-dialog" role="dialog" aria-modal="true" aria-labelledby="interview-dialog-title"><header><h2 id="interview-dialog-title">{dialog === 'new' ? 'New Interview Preparation' : 'Edit Interview Details'}</h2><button aria-label="Close dialog" onClick={() => setDialog(null)}><X size={17} /></button></header>{dialog === 'new' ? <form onSubmit={createPreparation}><label>Applicant name<input required value={newName} onChange={event => setNewName(event.target.value)} placeholder="Enter applicant name" /></label><label>Case number<input required value={newCaseNo} onChange={event => setNewCaseNo(event.target.value)} placeholder="e.g. VC-1080" /></label><label>Visa type<input required value={newVisa} onChange={event => setNewVisa(event.target.value)} placeholder="e.g. Visit Visa – USA" /></label><footer><button type="button" className="client-secondary-button" onClick={() => setDialog(null)}>Cancel</button><button type="submit" className="client-primary-button"><Plus size={14} />Create Preparation</button></footer></form> : <form onSubmit={saveInterviewDetails}><label>Interview date<input type="date" value={interviewDate} onChange={event => setInterviewDate(event.target.value)} /></label><label>Interview time<input type="time" value={interviewTime} onChange={event => setInterviewTime(event.target.value)} /></label><label>Location<input value={interviewLocation} onChange={event => setInterviewLocation(event.target.value)} /></label><label>Interview type<input value={interviewType} onChange={event => setInterviewType(event.target.value)} /></label><footer><button type="button" className="client-secondary-button" onClick={() => setDialog(null)}>Cancel</button><button type="submit" className="client-primary-button"><Check size={14} />Save Changes</button></footer></form>}</section></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default InterviewPreparationPage

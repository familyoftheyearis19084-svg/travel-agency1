import { useEffect, useMemo, useState } from 'react'
import {
  Activity, Award, Bell, Building2, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, Clock3, FileCheck2, FileText,
  Home, Layers3, MapPin, Menu, MoreHorizontal, Plus, Search, Send, UserRound, X,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './CasePipelinePage.css'

type PipelineStageId = 'intake' | 'documents' | 'submitted' | 'review' | 'decision'
type PipelineCase = {
  caseNo: string
  client: string
  clientId: string
  visaType: string
  date: string
  stage: PipelineStageId
  outcome?: 'Approved' | 'Rejected'
}

const stages: { id: PipelineStageId; name: string; icon: LucideIcon; tone: string }[] = [
  { id: 'intake', name: 'Intake', icon: UserRound, tone: 'red' },
  { id: 'documents', name: 'Documents', icon: FileText, tone: 'blue' },
  { id: 'submitted', name: 'Submitted', icon: Send, tone: 'amber' },
  { id: 'review', name: 'Under Review', icon: Search, tone: 'purple' },
  { id: 'decision', name: 'Decision', icon: Award, tone: 'green' },
]

const initialCases: PipelineCase[] = [
  { caseNo: 'VS-1134', client: 'Emily Rogers', clientId: 'CL-2839', visaType: 'Student Visa', date: 'Aug 12, 2027', stage: 'intake' },
  { caseNo: 'VS-1132', client: 'Michael Lee', clientId: 'CL-2835', visaType: 'Family Visa', date: 'Aug 11, 2027', stage: 'intake' },
  { caseNo: 'VS-1129', client: 'Ava Mitchell', clientId: 'CL-2829', visaType: 'Work Visa', date: 'Aug 10, 2027', stage: 'intake' },
  { caseNo: 'VS-1128', client: 'Noah Bennett', clientId: 'CL-2834', visaType: 'Student Visa', date: 'Aug 09, 2027', stage: 'documents' },
  { caseNo: 'VS-1127', client: 'Sarah Collins', clientId: 'CL-2833', visaType: 'Work Visa', date: 'Aug 08, 2027', stage: 'documents' },
  { caseNo: 'VS-1126', client: 'Olivia Brown', clientId: 'CL-2832', visaType: 'Business Visa', date: 'Aug 07, 2027', stage: 'documents' },
  { caseNo: 'VS-1125', client: 'Daniel Ahmed', clientId: 'CL-2837', visaType: 'Work Visa', date: 'Aug 06, 2027', stage: 'submitted' },
  { caseNo: 'VS-1124', client: 'Priya Sharma', clientId: 'CL-2836', visaType: 'Visitor Visa', date: 'Aug 05, 2027', stage: 'submitted' },
  { caseNo: 'VS-1123', client: 'James Walker', clientId: 'CL-2830', visaType: 'Student Visa', date: 'Aug 04, 2027', stage: 'submitted' },
  { caseNo: 'VS-1122', client: 'Sophia Davis', clientId: 'CL-2829', visaType: 'Business Visa', date: 'Aug 03, 2027', stage: 'review' },
  { caseNo: 'VS-1121', client: 'Isabella Moore', clientId: 'CL-2836', visaType: 'Family Visa', date: 'Aug 02, 2027', stage: 'review' },
  { caseNo: 'VS-1120', client: 'Henry Parker', clientId: 'CL-2837', visaType: 'Work Visa', date: 'Aug 01, 2027', stage: 'review' },
  { caseNo: 'VS-1119', client: 'William Turner', clientId: 'CL-2834', visaType: 'Student Visa', date: 'Jul 28, 2027', stage: 'decision', outcome: 'Approved' },
  { caseNo: 'VS-1118', client: 'Grace Wilson', clientId: 'CL-2833', visaType: 'Family Visa', date: 'Jul 26, 2027', stage: 'decision', outcome: 'Rejected' },
  { caseNo: 'VS-1117', client: 'Ethan Clark', clientId: 'CL-2835', visaType: 'Work Visa', date: 'Jul 24, 2027', stage: 'decision', outcome: 'Approved' },
]

const initialStageCounts: Record<PipelineStageId, number> = {
  intake: 12,
  documents: 18,
  submitted: 9,
  review: 7,
  decision: 5,
}

const stageMetrics = [
  { label: 'Total Cases', value: '634', icon: Layers3, tone: 'red' },
  { label: 'Active', value: '412', icon: CheckCircle2, tone: 'green' },
  { label: 'In Progress', value: '148', icon: Clock3, tone: 'amber' },
  { label: 'Submitted', value: '96', icon: FileCheck2, tone: 'blue' },
  { label: 'Under Review', value: '36', icon: Search, tone: 'purple' },
  { label: 'Approved', value: '72', icon: CheckCircle2, tone: 'green' },
  { label: 'Rejected', value: '26', icon: X, tone: 'red' },
]

function PipelineTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar pipeline-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, passport, case no., or application..." onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>NorthStar Immigration Ltd</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function CaseType({ visaType }: { visaType: string }) {
  return <span className={`pipeline-visa-type pipeline-visa-type--${visaType.toLowerCase().replace(/\s+/g, '-')}`}>{visaType}</span>
}

function CasePipelinePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [range, setRange] = useState('This Month')
  const [cases, setCases] = useState(initialCases)
  const [stageCounts, setStageCounts] = useState(initialStageCounts)
  const [selectedCase, setSelectedCase] = useState<PipelineCase | null>(null)
  const [message, setMessage] = useState('')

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

  const casesByStage = useMemo(() => stages.map(stage => ({
    ...stage,
    cases: cases.filter(item => item.stage === stage.id),
  })), [cases])

  const moveCase = (caseNo: string, nextStage: PipelineStageId) => {
    const currentCase = cases.find(item => item.caseNo === caseNo)
    if (!currentCase || currentCase.stage === nextStage) return
    setCases(current => current.map(item => item.caseNo === caseNo
      ? { ...item, stage: nextStage, outcome: nextStage === 'decision' ? item.outcome ?? 'Approved' : undefined }
      : item))
    setStageCounts(current => ({
      ...current,
      [currentCase.stage]: Math.max(0, current[currentCase.stage] - 1),
      [nextStage]: current[nextStage] + 1,
    }))
    setMessage(`${caseNo} moved to ${stages.find(stage => stage.id === nextStage)?.name}.`)
  }

  const exportPipeline = () => {
    const header = ['Case No.', 'Client', 'Visa Type', 'Stage', 'Date', 'Outcome']
    const data = cases.map(item => [item.caseNo, item.client, item.visaType, stages.find(stage => stage.id === item.stage)?.name ?? '', item.date, item.outcome ?? ''])
    const csv = [header, ...data].map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'case-pipeline.csv'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Pipeline report exported.')
  }

  const openClientProfile = (item: PipelineCase) => {
    window.location.href = `/clients/profile?clientId=${encodeURIComponent(item.clientId)}`
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Visa Cases" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<PipelineTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <div className="case-pipeline-page">
      <nav className="pipeline-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Visa Cases</span><ChevronRight size={12} /><b>Case Pipeline</b></nav>

      <header className="pipeline-page-heading">
        <div className="pipeline-page-title"><Layers3 size={30} /><div><h1>Case Pipeline</h1><p>Manage and track visa cases through a structured workflow from intake to final decision.</p></div></div>
        <div className="pipeline-heading-actions">
          <label className="pipeline-range-select"><CalendarDays size={14} /><select aria-label="Pipeline date range" value={range} onChange={event => setRange(event.target.value)}><option>This Month</option><option>Last 30 Days</option><option>This Quarter</option></select><ChevronDown size={13} /></label>
          <button className="client-secondary-button" onClick={exportPipeline}><FileText size={14} />Pipeline Report</button>
          <button className="client-primary-button" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={16} />Create Case</button>
        </div>
      </header>

      <section className="pipeline-metrics" aria-label="Pipeline metrics">{stageMetrics.map(({ label, value, icon: Icon, tone }) => <article key={label}><span className={`pipeline-metric-icon pipeline-metric-icon--${tone}`}><Icon size={22} /></span><div><b>{value}</b><small>{label}</small></div></article>)}</section>

      <section className="pipeline-board" aria-label="Case stages">
        {casesByStage.map(stage => <section key={stage.id} className={`pipeline-stage pipeline-stage--${stage.tone}`} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); const caseNo = event.dataTransfer.getData('text/plain'); moveCase(caseNo, stage.id) }}>
          <header><div><stage.icon size={19} /><h2>{stage.name}</h2></div><span>{stageCounts[stage.id]}</span></header>
          <div className="pipeline-stage-cards">
            {stage.cases.map(item => <article key={item.caseNo} className="pipeline-case-card" draggable onDragStart={event => { event.dataTransfer.setData('text/plain', item.caseNo); event.dataTransfer.effectAllowed = 'move' }}>
              <div className="pipeline-case-card-top"><button className="pipeline-case-number" onClick={() => setSelectedCase(item)}>{item.caseNo}</button><details className="pipeline-case-menu"><summary aria-label={`Actions for ${item.caseNo}`}><MoreHorizontal size={16} /></summary><div>{stages.filter(target => target.id !== item.stage).map(target => <button key={target.id} onClick={() => moveCase(item.caseNo, target.id)}>Move to {target.name}</button>)}<button onClick={() => setSelectedCase(item)}>View details</button></div></details></div>
              <button className="pipeline-client-name" onClick={() => openClientProfile(item)}>{item.client}</button>
              {item.outcome ? <span className={`pipeline-outcome pipeline-outcome--${item.outcome.toLowerCase()}`}><Check size={12} />{item.outcome}</span> : <CaseType visaType={item.visaType} />}
              <div className="pipeline-case-date"><CalendarDays size={13} />{item.date}</div>
            </article>)}
          </div>
          {stage.id === 'intake' && <button className="pipeline-add-case" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={14} />Add Case</button>}
        </section>)}
      </section>

      <div className="pipeline-bottom-grid">
        <section className="pipeline-summary-card"><header><Activity size={19} /><h2>Pipeline Summary</h2></header>
          <div className="pipeline-summary-bar"><span className="summary-intake" /><span className="summary-documents" /><span className="summary-submitted" /><span className="summary-review" /><span className="summary-decision" /></div>
          <div className="pipeline-summary-legend">{[
            ['Intake', '18%', 'summary-intake'],
            ['Documents', '28%', 'summary-documents'],
            ['Submitted', '14%', 'summary-submitted'],
            ['Under Review', '11%', 'summary-review'],
            ['Decision', '29%', 'summary-decision'],
          ].map(([label, percent, color]) => <span key={label}><i className={color} />{label} <b>{percent}</b></span>)}</div>
        </section>
        <section className="pipeline-insights-card"><header><Activity size={18} /><h2>Key Insights</h2></header>
          <p><CheckCircle2 size={14} />72 cases approved this month</p>
          <p><Clock3 size={14} />148 cases in progress</p>
          <p><span className="pipeline-insight-alert">!</span>26 cases rejected (4.1%)</p>
        </section>
      </div>

      {message && <div className="client-feedback" role="status"><Check size={14} />{message}<button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}

      {selectedCase && <div className="pipeline-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedCase(null) }}>
        <section className="pipeline-detail-modal" role="dialog" aria-modal="true" aria-labelledby="pipeline-detail-title">
          <header><div><Layers3 size={18} /><h2 id="pipeline-detail-title">Case Details</h2></div><button aria-label="Close case details" onClick={() => setSelectedCase(null)}><X size={17} /></button></header>
          <div className="pipeline-detail-body"><div><small>Case Number</small><b>{selectedCase.caseNo}</b></div><div><small>Client</small><button onClick={() => openClientProfile(selectedCase)}>{selectedCase.client} <span>({selectedCase.clientId})</span></button></div><div><small>Visa Type</small><CaseType visaType={selectedCase.visaType} /></div><div><small>Current Stage</small><b>{stages.find(stage => stage.id === selectedCase.stage)?.name}</b></div><div><small>Created On</small><b>{selectedCase.date}</b></div>{selectedCase.outcome && <div><small>Decision</small><b>{selectedCase.outcome}</b></div>}</div>
          <footer><button className="client-secondary-button" onClick={() => setSelectedCase(null)}>Close</button><button className="client-primary-button" onClick={() => { window.location.href = '/visa-cases/new' }}><Plus size={14} />Create Case</button></footer>
        </section>
      </div>}
    </div>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={command => {
      if (command === 'Create new visa case') window.location.href = '/visa-cases/new'
      if (command.toLowerCase().includes('case')) setCommandOpen(false)
    }} />
  </AppShell>
}

export default CasePipelinePage

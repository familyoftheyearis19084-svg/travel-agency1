import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowDownToLine, Bell, BriefcaseBusiness, CalendarDays, Check,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  Clock3, CreditCard, Eye, FileText, Home, Menu, RotateCcw, Search,
  Wallet, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './PaymentsPage.css'

type PaymentStatus = 'Paid' | 'Partial' | 'Pending' | 'Refund'
type PaymentMethod = 'Bank Transfer' | 'Card' | 'Cash' | 'EasyPaisa'
type Payment = {
  receipt: string
  invoice: string
  client: string
  date: string
  amount: number
  method: PaymentMethod
  status: PaymentStatus
  reference: string
}

const initialPayments: Payment[] = [
  { receipt: 'RCPT-0145', invoice: 'INV-2026-0145', client: 'Ali Raza', date: 'Nov 23, 2026', amount: 118000, method: 'Bank Transfer', status: 'Paid', reference: 'TRX-882104' },
  { receipt: 'RCPT-0144', invoice: 'INV-2026-0144', client: 'Sara Khan', date: 'Nov 22, 2026', amount: 85000, method: 'Card', status: 'Paid', reference: 'CARD-49120' },
  { receipt: 'RCPT-0143', invoice: 'INV-2026-0143', client: 'Hamza Ali', date: 'Nov 20, 2026', amount: 40000, method: 'Cash', status: 'Partial', reference: 'CASH-0143' },
  { receipt: 'RCPT-0142', invoice: 'INV-2026-0142', client: 'Maryam Fatima', date: 'Nov 18, 2026', amount: 120000, method: 'Bank Transfer', status: 'Paid', reference: 'TRX-881933' },
  { receipt: 'RCPT-0141', invoice: 'INV-2026-0141', client: 'Zain Abbas', date: 'Nov 16, 2026', amount: 35000, method: 'EasyPaisa', status: 'Paid', reference: 'EP-552011' },
]

const clientNames = ['Ayesha Malik', 'Omar Farooq', 'Noor Ahmed', 'Hassan Raza', 'Fatima Noor']
const extraPayments: Payment[] = Array.from({ length: 53 }, (_, index) => {
  const date = 15 - (index % 15)
  const status = (['Paid', 'Paid', 'Pending', 'Partial', 'Refund'] as PaymentStatus[])[index % 5]
  return {
    receipt: `RCPT-${String(140 - index).padStart(4, '0')}`,
    invoice: `INV-2026-${String(140 - index).padStart(4, '0')}`,
    client: clientNames[index % clientNames.length],
    date: `Nov ${date}, 2026`,
    amount: [65000, 92000, 54000, 78000, 32000][index % 5],
    method: (['Bank Transfer', 'Card', 'Cash', 'EasyPaisa'] as PaymentMethod[])[index % 4],
    status,
    reference: `TRX-${881800 - index}`,
  }
})

const invoices = [
  { number: 'INV-2026-0145', client: 'Ali Raza', amount: 118000 },
  { number: 'INV-2026-0144', client: 'Sara Khan', amount: 85000 },
  { number: 'INV-2026-0142', client: 'Maryam Fatima', amount: 120000 },
  { number: 'INV-2026-0139', client: 'Ayesha Malik', amount: 65000 },
  { number: 'INV-2026-0138', client: 'Omar Farooq', amount: 92000 },
]

const money = (amount: number) => `PKR ${amount.toLocaleString('en-US')}`

function PaymentsTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar payments-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search payments, invoices, clients..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><CalendarDays size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function PaymentsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [payments, setPayments] = useState(initialPayments.concat(extraPayments))
  const [activeTab, setActiveTab] = useState('All Payments')
  const [clientFilter, setClientFilter] = useState('All Clients')
  const [methodFilter, setMethodFilter] = useState('All Methods')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [invoiceNumber, setInvoiceNumber] = useState(invoices[0].number)
  const [amount, setAmount] = useState('118000')
  const [method, setMethod] = useState<PaymentMethod>('Bank Transfer')
  const [paymentDate, setPaymentDate] = useState('2026-11-23')
  const [reference, setReference] = useState('')
  const [received, setReceived] = useState(1980000)
  const [pendingBalance, setPendingBalance] = useState(470000)
  const [paidInvoices, setPaidInvoices] = useState(52)
  const [message, setMessage] = useState('')
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)

  const chosenInvoice = invoices.find(invoice => invoice.number === invoiceNumber) ?? invoices[0]
  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase()
    return payments.filter(payment => {
      const tabMatch = activeTab === 'All Payments'
        || (activeTab === 'Received Payments' && payment.status === 'Paid')
        || (activeTab === 'Pending Payments' && payment.status === 'Pending')
        || (activeTab === 'Partial Payments' && payment.status === 'Partial')
        || (activeTab === 'Refunds' && payment.status === 'Refund')
      return tabMatch
        && (clientFilter === 'All Clients' || payment.client === clientFilter)
        && (methodFilter === 'All Methods' || payment.method === methodFilter)
        && (statusFilter === 'All Status' || payment.status === statusFilter)
        && (!query || `${payment.receipt} ${payment.invoice} ${payment.client} ${payment.method}`.toLowerCase().includes(query))
    })
  }, [activeTab, clientFilter, methodFilter, payments, search, statusFilter])
  const pageSize = 5
  const pageCount = Math.max(1, Math.ceil(filteredPayments.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const pagePayments = filteredPayments.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const selectTab = (tab: string) => {
    setActiveTab(tab)
    setPage(1)
  }

  const recordPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) {
      setMessage('Enter a payment amount greater than zero.')
      return
    }
    const nextPayment: Payment = {
      receipt: `RCPT-${String(146 + payments.length - 58).padStart(4, '0')}`,
      invoice: chosenInvoice.number,
      client: chosenInvoice.client,
      date: new Date(`${paymentDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: value,
      method,
      status: value >= chosenInvoice.amount ? 'Paid' : 'Partial',
      reference: reference.trim() || '—',
    }
    setPayments(current => [nextPayment, ...current])
    setReceived(current => current + value)
    setPendingBalance(current => Math.max(0, current - value))
    if (nextPayment.status === 'Paid') setPaidInvoices(current => current + 1)
    setPage(1)
    setActiveTab('All Payments')
    setMessage(`Payment ${nextPayment.receipt} recorded for ${nextPayment.client}.`)
    setReference('')
  }

  return <AppShell
    sidebar={<WorkspaceSidebar active="Billing" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<PaymentsTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="payments-page">
      <nav className="payments-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Billing</span><ChevronRight size={13} /><b>Payments</b></nav>
      <header className="payments-heading"><div className="payments-title"><Wallet size={35} /><div><h1>Payments</h1><p>Record, track and manage client payments against invoices and visa cases.</p></div></div></header>

      <div className="payments-layout">
        <div className="payments-main">
          <section className="payments-kpis" aria-label="Payment summary">
            <article className="payments-kpi kpi-billed"><span><Wallet size={21} /></span><div><b>{money(2450000)}</b><small>Total Billed</small></div></article>
            <article className="payments-kpi kpi-received"><span><CheckCircle2 size={21} /></span><div><b>{money(received)}</b><small>Total Received</small></div></article>
            <article className="payments-kpi kpi-pending"><span><Clock3 size={21} /></span><div><b>{money(pendingBalance)}</b><small>Pending Balance</small></div></article>
            <article className="payments-kpi kpi-count"><span><RotateCcw size={21} /></span><div><b>{payments.length}</b><small>Total Payments</small></div></article>
            <article className="payments-kpi kpi-invoices"><span><CreditCard size={21} /></span><div><b>{paidInvoices}</b><small>Paid Invoices</small></div></article>
          </section>

          <div className="payments-tabs" role="tablist" aria-label="Payment categories">
            {[
              { label: 'All Payments', icon: CreditCard },
              { label: 'Received Payments', icon: CheckCircle2 },
              { label: 'Pending Payments', icon: Clock3 },
              { label: 'Partial Payments', icon: Wallet },
              { label: 'Refunds', icon: RotateCcw },
            ].map(({ label, icon: Icon }) => <button key={label} role="tab" aria-selected={activeTab === label} className={activeTab === label ? 'is-active' : ''} onClick={() => selectTab(label)}><Icon size={15} />{label}</button>)}
          </div>

          <section className="payments-table-card">
            <div className="payments-filters">
              <label>Payment Date<select aria-label="Payment Date"><option>Nov 1, 2026 – Nov 30, 2026</option><option>Last 30 Days</option><option>All Dates</option></select></label>
              <label>Client<select value={clientFilter} onChange={event => { setClientFilter(event.target.value); setPage(1) }}><option>All Clients</option>{Array.from(new Set(payments.map(payment => payment.client))).map(client => <option key={client}>{client}</option>)}</select></label>
              <label>Payment Method<select value={methodFilter} onChange={event => { setMethodFilter(event.target.value); setPage(1) }}><option>All Methods</option><option>Bank Transfer</option><option>Card</option><option>Cash</option><option>EasyPaisa</option></select></label>
              <label>Status<select value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1) }}><option>All Status</option><option>Paid</option><option>Partial</option><option>Pending</option><option>Refund</option></select></label>
              <label className="payments-search"><Search size={15} /><input aria-label="Search payments" value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} placeholder="Search receipt no., invoice no..." /></label>
            </div>
            <div className="payments-table-scroll"><table className="payments-table"><thead><tr><th>#</th><th>Receipt No.</th><th>Invoice No.</th><th>Client / Applicant</th><th>Payment Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Actions</th></tr></thead><tbody>
              {pagePayments.map((payment, index) => <tr key={`${payment.receipt}-${index}`}><td>{(currentPage - 1) * pageSize + index + 1}</td><td><b>{payment.receipt}</b></td><td>{payment.invoice}</td><td><div className="payments-client"><UserAvatar name={payment.client} size="sm" /><b>{payment.client}</b></div></td><td><span className="payments-date"><CalendarDays size={13} />{payment.date}</span></td><td><b>{money(payment.amount)}</b></td><td><span className={`payments-method method-${payment.method.toLowerCase().replace(/[^a-z]/g, '')}`}>{payment.method === 'Bank Transfer' ? <Wallet size={13} /> : payment.method === 'Card' ? <CreditCard size={13} /> : payment.method === 'Cash' ? <Wallet size={13} /> : <CreditCard size={13} />}{payment.method}</span></td><td><span className={`payment-status status-${payment.status.toLowerCase()}`}>{payment.status === 'Paid' ? <Check size={12} /> : payment.status === 'Pending' ? <Clock3 size={12} /> : payment.status === 'Refund' ? <RotateCcw size={12} /> : <Clock3 size={12} />}{payment.status}</span></td><td><div className="payments-row-actions"><button aria-label={`View ${payment.receipt}`} onClick={() => setSelectedPayment(payment)}><Eye size={14} /></button><button aria-label={`Download ${payment.receipt}`} onClick={() => setMessage(`Receipt ${payment.receipt} is ready to download.`)}><ArrowDownToLine size={14} /></button></div></td></tr>)}
              {pagePayments.length === 0 && <tr><td colSpan={9} className="payments-empty"><FileText size={20} /><b>No payments found</b><span>Try changing the filters or search terms.</span></td></tr>}
            </tbody></table></div>
            <footer className="payments-pagination"><span>Showing {filteredPayments.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredPayments.length)} of {filteredPayments.length} payments</span><div><button aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></button>{Array.from({ length: Math.min(pageCount, 5) }, (_, index) => index + 1).map(pageNumber => <button key={pageNumber} className={currentPage === pageNumber ? 'is-current' : ''} aria-label={`Page ${pageNumber}`} aria-current={currentPage === pageNumber ? 'page' : undefined} onClick={() => setPage(pageNumber)}>{pageNumber}</button>)}{pageCount > 5 && <><span>…</span><button aria-label={`Page ${pageCount}`} onClick={() => setPage(pageCount)}>{pageCount}</button></>}<button aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></button></div></footer>
          </section>
        </div>

        <aside className="payments-aside">
          <section className="payments-record-card">
            <header><CreditCard size={17} /><h2>Record Payment</h2></header>
            <form onSubmit={recordPayment}>
              <label><span>Select Invoice <b>*</b></span><select value={invoiceNumber} onChange={event => { const invoice = invoices.find(item => item.number === event.target.value); setInvoiceNumber(event.target.value); if (invoice) setAmount(String(invoice.amount)) }}>{invoices.map(invoice => <option key={invoice.number} value={invoice.number}>{invoice.number} ({money(invoice.amount)})</option>)}</select></label>
              <label><span>Payment Amount <b>*</b></span><div className="payments-amount-input"><input required type="number" min="0.01" step="0.01" value={amount} onChange={event => setAmount(event.target.value)} /><span>PKR</span></div></label>
              <label><span>Payment Method <b>*</b></span><select required value={method} onChange={event => setMethod(event.target.value as PaymentMethod)}><option>Bank Transfer</option><option>Card</option><option>Cash</option><option>EasyPaisa</option></select></label>
              <label><span>Payment Date <b>*</b></span><input required type="date" value={paymentDate} onChange={event => setPaymentDate(event.target.value)} /></label>
              <label><span>Reference No. <small>(Optional)</small></span><input value={reference} onChange={event => setReference(event.target.value)} placeholder="Enter transaction / reference no..." /></label>
              <button type="submit"><CreditCard size={14} />Record Payment</button>
            </form>
          </section>
          <section className="payments-summary-card">
            <header><FileText size={16} /><h2>Payment Summary</h2></header>
            <div><span><FileText size={13} />Total Invoices</span><b>52</b></div>
            <div><span><Wallet size={13} />Total Billed</span><b>{money(2450000)}</b></div>
            <div className="summary-received"><span><CheckCircle2 size={13} />Total Received</span><b>{money(received)}</b></div>
            <div className="summary-pending"><span><Clock3 size={13} />Pending Balance</span><b>{money(pendingBalance)}</b></div>
          </section>
        </aside>
      </div>

      {message && <div className="payments-toast" role="status"><CheckCircle2 size={15} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {selectedPayment && <div className="payments-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedPayment(null) }}><section className="payments-modal" role="dialog" aria-modal="true" aria-labelledby="payment-detail-title"><header><div><CreditCard size={18} /><h2 id="payment-detail-title">Payment Details</h2></div><button aria-label="Close payment details" onClick={() => setSelectedPayment(null)}><X size={17} /></button></header><dl><div><dt>Receipt No.</dt><dd>{selectedPayment.receipt}</dd></div><div><dt>Invoice No.</dt><dd>{selectedPayment.invoice}</dd></div><div><dt>Client</dt><dd>{selectedPayment.client}</dd></div><div><dt>Payment Date</dt><dd>{selectedPayment.date}</dd></div><div><dt>Amount</dt><dd>{money(selectedPayment.amount)}</dd></div><div><dt>Method</dt><dd>{selectedPayment.method}</dd></div><div><dt>Status</dt><dd>{selectedPayment.status}</dd></div><div><dt>Reference</dt><dd>{selectedPayment.reference}</dd></div></dl><footer><button onClick={() => setSelectedPayment(null)}>Close</button></footer></section></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default PaymentsPage

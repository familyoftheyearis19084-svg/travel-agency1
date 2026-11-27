import { useState, type ReactNode } from 'react'
import {
  ArrowDownUp, ArrowUp, Bell, Building2, CalendarDays,
  ChevronDown, ChevronRight, CircleHelp, CircleMinus,
  CirclePlus, Coins, CreditCard, FileText, Home, Landmark, MapPin,
  Menu, Search, Target, TrendingDown, TrendingUp, Wallet, WalletCards,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './FinancialReportPage.css'

const transactions = [
  { date: 'Nov 30, 2026', description: 'Invoice #INV-0145', type: 'Income', amount: 118000 },
  { date: 'Nov 29, 2026', description: 'Office Rent', type: 'Expense', amount: -150000 },
  { date: 'Nov 28, 2026', description: 'Staff Salaries', type: 'Expense', amount: -320000 },
  { date: 'Nov 27, 2026', description: 'Visa Service Payment', type: 'Income', amount: 85000 },
  { date: 'Nov 26, 2026', description: 'Marketing Campaign', type: 'Expense', amount: -60000 },
]

const branchFinancials = [
  { name: 'Sahiwal (PK)', revenue: '1,350,000', expenses: '820,000', profit: '530,000', margin: '39.3%' },
  { name: 'Nicosia (CY)', revenue: '680,000', expenses: '440,000', profit: '240,000', margin: '35.3%' },
  { name: 'Waycross (USA)', revenue: '420,000', expenses: '280,000', profit: '140,000', margin: '33.3%' },
]

const expenses = [
  { name: 'Staff & Payroll', percent: 28, color: '#df101d', amount: '431,200' },
  { name: 'Office & Utilities', percent: 14, color: '#f2a0a6', amount: '215,600' },
  { name: 'Marketing', percent: 12, color: '#bfc3c9', amount: '184,800' },
  { name: 'Travel & Operations', percent: 26, color: '#42474f', amount: '400,400' },
  { name: 'Other Expenses', percent: 20, color: '#d8dbe0', amount: '308,000' },
]

const receivables = [
  { invoice: 'INV-2026-0145', client: 'Ali Raza', due: 'Nov 30, 2026', amount: '118,000', status: 'Due Soon' },
  { invoice: 'INV-2026-0144', client: 'Sara Khan', due: 'Dec 02, 2026', amount: '85,000', status: 'Partially Paid' },
  { invoice: 'INV-2026-0142', client: 'Hamza Ali', due: 'Nov 25, 2026', amount: '42,000', status: 'Overdue' },
  { invoice: 'INV-2026-0138', client: 'Zain Abbas', due: 'Dec 05, 2026', amount: '35,000', status: 'Due Soon' },
]

const payables = [
  { ref: 'PAY-2026-0391', vendor: 'Skyline Airlines', due: 'Nov 29, 2026', amount: '245,000', status: 'Due Soon' },
  { ref: 'PAY-2026-0388', vendor: 'City Hotels Group', due: 'Nov 24, 2026', amount: '120,000', status: 'Overdue' },
  { ref: 'PAY-2026-0385', vendor: 'Global Insurance Co.', due: 'Dec 03, 2026', amount: '78,000', status: 'Scheduled' },
  { ref: 'PAY-2026-0381', vendor: 'Airport Transfer Ltd.', due: 'Dec 08, 2026', amount: '42,000', status: 'Scheduled' },
]

function FinancialTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar financial-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search financial reports, transactions, expenses..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><Building2 size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><Landmark size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function FinancialCard({ title, icon: Icon, children, className = '', action }: { title: string; icon: LucideIcon; children: ReactNode; className?: string; action?: ReactNode }) {
  return <section className={`financial-card ${className}`}><header><div><Icon size={16} /><h2>{title}</h2></div>{action}</header>{children}</section>
}

function RevenueExpensesChart() {
  const revenue = [380, 460, 550, 630, 760, 900]
  const expense = [210, 270, 330, 390, 470, 560]
  return <div className="financial-bar-chart">
    <div className="financial-chart-legend"><span><i className="revenue-swatch" />Revenue</span><span><i className="expense-swatch" />Expenses</span></div>
    <div className="financial-bars-wrap"><div className="financial-chart-y">{['1.0M', '800K', '600K', '400K', '200K', '0'].map(value => <span key={value}>{value}</span>)}</div><div className="financial-bars">{revenue.map((value, index) => <div className="financial-bar-pair" key={index}><span className="financial-bar revenue-bar" style={{ height: `${value / 10}%` }} /><span className="financial-bar expense-bar" style={{ height: `${expense[index] / 10}%` }} /><small>{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][index]}</small></div>)}</div></div>
  </div>
}

function ProfitLossSummary() {
  return <div className="profit-loss-list"><div><span><CirclePlus size={14} />Total Revenue</span><b>2,450,000</b></div><div><span><CircleMinus size={14} />Total Expenses</span><b>1,540,000</b></div><div className="net-profit-row"><span><CircleMinus size={14} />Net Profit</span><b>910,000</b></div><div><span><span className="margin-icon">%</span>Profit Margin</span><b>37.1%</b></div></div>
}

function ExpenseBreakdown() {
  return <div className="financial-expense-chart"><div className="financial-donut"><div><b>PKR</b><strong>1,540,000</strong><span>Total</span></div></div><ul>{expenses.map(expense => <li key={expense.name}><i style={{ backgroundColor: expense.color }} /><span>{expense.name}</span><b>{expense.percent}%</b></li>)}</ul></div>
}

function CashFlowChart() {
  const values = [410, 540, 610, 780, 850, 1090]
  const points = values.map((value, index) => `${10 + index * 56},${100 - value / 12}`).join(' ')
  return <div className="financial-cash-flow"><div className="cash-flow-y">{['1.2M', '1.0M', '800K', '600K', '400K', '200K', '0'].map(value => <span key={value}>{value}</span>)}</div><div className="cash-flow-plot"><div className="cash-flow-grid" /><svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Cash flow June through November"><defs><linearGradient id="cash-flow-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e51b27" stopOpacity=".24" /><stop offset="1" stopColor="#e51b27" stopOpacity=".02" /></linearGradient></defs><polygon points={`0,100 ${points} 300,100`} fill="url(#cash-flow-fill)" /><polyline points={points} fill="none" stroke="#df101d" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />{values.map((value, index) => <circle key={index} cx={10 + index * 56} cy={100 - value / 12} r="2.4" fill="#fff" stroke="#df101d" strokeWidth="1.7" vectorEffect="non-scaling-stroke" />)}</svg><div className="cash-flow-months">{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map(month => <span key={month}>{month}</span>)}</div></div></div>
}

function BranchFinancialTable() {
  return <div className="financial-table-scroll"><table className="financial-table branch-financial-table"><thead><tr><th>Branch</th><th>Revenue</th><th>Expenses</th><th>Profit</th><th>Margin</th></tr></thead><tbody>{branchFinancials.map(branch => <tr key={branch.name}><td><MapPin size={12} />{branch.name}</td><td>{branch.revenue}</td><td>{branch.expenses}</td><td>{branch.profit}</td><td><span className="financial-margin">{branch.margin}</span></td></tr>)}</tbody></table></div>
}

function TransactionsTable({ filter = 'all' }: { filter?: 'all' | 'income' | 'expense' }) {
  const rows = filter === 'all' ? transactions : transactions.filter(transaction => transaction.type.toLowerCase() === filter)
  return <div className="financial-table-scroll"><table className="financial-table transaction-table"><thead><tr><th>#</th><th>Date</th><th>Description</th><th>Type</th><th>Amount (PKR)</th></tr></thead><tbody>{rows.map((transaction, index) => <tr key={transaction.description}><td>{index + 1}</td><td>{transaction.date}</td><td>{transaction.description}</td><td><span className={`transaction-type ${transaction.type.toLowerCase()}`}>{transaction.type}</span></td><td><b className={transaction.amount > 0 ? 'amount-income' : 'amount-expense'}>{transaction.amount > 0 ? '+' : '−'}{Math.abs(transaction.amount).toLocaleString('en-US')}</b></td></tr>)}</tbody></table></div>
}

function OutstandingTable({ payable = false }: { payable?: boolean }) {
  const rows = payable ? payables : receivables
  return <div className="financial-table-scroll"><table className="financial-table outstanding-table"><thead><tr><th>{payable ? 'Reference' : 'Invoice No.'}</th><th>{payable ? 'Vendor' : 'Client'}</th><th>Due Date</th><th>Amount (PKR)</th><th>Status</th></tr></thead><tbody>{rows.map(row => <tr key={'invoice' in row ? row.invoice : row.ref}><td>{'invoice' in row ? row.invoice : row.ref}</td><td>{'client' in row ? row.client : row.vendor}</td><td>{row.due}</td><td><b>{row.amount}</b></td><td><span className={`outstanding-status ${row.status.toLowerCase().replace(/\s/g, '-')}`}>{row.status}</span></td></tr>)}</tbody></table></div>
}

function FinancialReportPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Overview')
  const [dateRange, setDateRange] = useState('Nov 01, 2026 – Nov 30, 2026')
  const tabs = [
    { label: 'Overview', icon: WalletCards },
    { label: 'Revenue Report', icon: TrendingUp },
    { label: 'Expense Report', icon: Coins },
    { label: 'Profit & Loss', icon: TrendingDown },
    { label: 'Cash Flow', icon: ArrowDownUp },
    { label: 'Receivables', icon: Users },
    { label: 'Payables', icon: CreditCard },
  ]

  return <AppShell
    sidebar={<WorkspaceSidebar active="Reports" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<FinancialTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="financial-report-page workspace-page">
      <div className="financial-heading"><div><nav className="financial-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={13} /></a><ChevronRight size={12} /><span>Dashboard</span><ChevronRight size={12} /><span>Reports</span><ChevronRight size={12} /><b>Financial Report</b></nav><div className="financial-title"><Coins size={32} /><div><h1>Financial Report</h1><p>Complete financial overview including revenue, expenses, profit, and cash flow.</p></div></div></div></div>

      <div className="financial-tabs-row"><div className="financial-tabs" role="tablist" aria-label="Financial report sections">{tabs.map(({ label, icon: Icon }) => <button key={label} role="tab" aria-selected={activeTab === label} className={activeTab === label ? 'is-active' : ''} onClick={() => setActiveTab(label)}><Icon size={14} />{label}</button>)}</div><label className="financial-date-filter"><CalendarDays size={14} /><select aria-label="Financial date range" value={dateRange} onChange={event => setDateRange(event.target.value)}><option>Nov 01, 2026 – Nov 30, 2026</option><option>Last 30 Days</option><option>Last 90 Days</option><option>This Year</option></select><ChevronDown size={13} /></label></div>

      <section className="financial-kpis" aria-label="Financial metrics">
        <article><span className="financial-kpi-icon green"><Wallet size={21} /></span><div><b>PKR 2,450,000</b><small>Total Revenue</small></div><em className="positive"><ArrowUp size={12} />+22%</em></article>
        <article><span className="financial-kpi-icon red"><Coins size={21} /></span><div><b>PKR 1,540,000</b><small>Total Expenses</small></div><em className="negative"><ArrowUp size={12} />+14%</em></article>
        <article><span className="financial-kpi-icon violet"><TrendingUp size={21} /></span><div><b>PKR 910,000</b><small>Net Profit</small></div><em className="positive"><ArrowUp size={12} />+36%</em></article>
        <article><span className="financial-kpi-icon amber"><span>%</span></span><div><b>37.1%</b><small>Profit Margin</small></div><em className="positive"><ArrowUp size={12} />+4.1%</em></article>
      </section>

      {activeTab === 'Overview' ? <>
        <div className="financial-grid financial-grid-primary">
          <FinancialCard title="Revenue vs Expenses" icon={TrendingUp}><RevenueExpensesChart /></FinancialCard>
          <FinancialCard title="Profit & Loss Summary" icon={Coins}><ProfitLossSummary /></FinancialCard>
          <FinancialCard title="Expense Breakdown" icon={Target}><ExpenseBreakdown /></FinancialCard>
        </div>
        <div className="financial-grid financial-grid-secondary">
          <FinancialCard title="Cash Flow" icon={ArrowDownUp}><CashFlowChart /></FinancialCard>
          <FinancialCard title="Branch-wise Financial Overview" icon={MapPin}><BranchFinancialTable /></FinancialCard>
          <FinancialCard title="Recent Financial Transactions" icon={FileText} action={<button onClick={() => setActiveTab('Revenue Report')}>View All</button>}><TransactionsTable /></FinancialCard>
        </div>
      </> : activeTab === 'Revenue Report' ? <div className="financial-detail-grid">
        <FinancialCard title="Revenue vs Expenses" icon={TrendingUp}><RevenueExpensesChart /></FinancialCard>
        <FinancialCard title="Revenue Transactions" icon={Wallet}><TransactionsTable filter="income" /></FinancialCard>
        <FinancialCard title="Branch Revenue" icon={MapPin}><BranchFinancialTable /></FinancialCard>
      </div> : activeTab === 'Expense Report' ? <div className="financial-detail-grid">
        <FinancialCard title="Expense Breakdown" icon={Coins}><ExpenseBreakdown /></FinancialCard>
        <FinancialCard title="Expense Transactions" icon={TrendingDown}><TransactionsTable filter="expense" /></FinancialCard>
      </div> : activeTab === 'Profit & Loss' ? <div className="financial-detail-grid">
        <FinancialCard title="Profit & Loss Summary" icon={Coins}><ProfitLossSummary /></FinancialCard>
        <FinancialCard title="Profit by Branch" icon={MapPin}><BranchFinancialTable /></FinancialCard>
      </div> : activeTab === 'Cash Flow' ? <div className="financial-detail-grid">
        <FinancialCard title="Cash Flow" icon={ArrowDownUp}><CashFlowChart /></FinancialCard>
        <FinancialCard title="Cash Position" icon={Wallet}><div className="financial-cash-stats"><article><span>Opening Balance</span><b>PKR 820,000</b></article><article><span>Total Inflow</span><b className="amount-income">PKR 2,450,000</b></article><article><span>Total Outflow</span><b className="amount-expense">PKR 1,540,000</b></article><article><span>Closing Balance</span><b>PKR 1,730,000</b></article></div></FinancialCard>
      </div> : activeTab === 'Receivables' ? <div className="financial-detail-grid single"><FinancialCard title="Accounts Receivable" icon={FileText}><div className="financial-outstanding-total"><span>Total Outstanding</span><b>PKR 280,000</b><small>4 invoices awaiting payment</small></div><OutstandingTable /></FinancialCard></div> : <div className="financial-detail-grid single"><FinancialCard title="Accounts Payable" icon={CreditCard}><div className="financial-outstanding-total"><span>Total Payables</span><b>PKR 485,000</b><small>4 vendor payments scheduled</small></div><OutstandingTable payable /></FinancialCard></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default FinancialReportPage

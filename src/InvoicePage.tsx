import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowDownToLine, Bell, BriefcaseBusiness, Check,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, CreditCard,
  FileText, FolderOpen, Home, Layers3, Mail, MapPin, Menu,
  Minus, Plane, Plus, Printer, Save, Search, Send, Trash2, X,
} from 'lucide-react'
import { AppShell, SearchCommandPalette, UserAvatar } from './components/ui'
import { WorkspaceSidebar } from './components/WorkspaceSidebar'
import './ClientPage.css'
import './InvoicePage.css'

type InvoiceItem = { id: number; description: string; quantity: number; unitPrice: number }
type Currency = 'PKR' | 'USD' | 'EUR' | 'GBP'
type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue'

const initialItems: InvoiceItem[] = [
  { id: 1, description: 'Visa Processing Fee (USA Visit Visa)', quantity: 1, unitPrice: 85000 },
  { id: 2, description: 'Document Verification & File Preparation', quantity: 1, unitPrice: 10000 },
  { id: 3, description: 'Appointment Booking (Consulate)', quantity: 1, unitPrice: 8000 },
  { id: 4, description: 'Travel Insurance (Optional)', quantity: 1, unitPrice: 15000 },
]

const invoiceExamples = [
  { number: 'INV-2026-0145', client: 'Ali Raza', amount: 'PKR 118,000.00', status: 'Draft' },
  { number: 'INV-2026-0144', client: 'Sara Khan', amount: 'PKR 86,500.00', status: 'Sent' },
  { number: 'INV-2026-0143', client: 'Hamza Ali', amount: 'PKR 42,000.00', status: 'Paid' },
]

const numberFormat = (value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function InvoiceTopbar({ onMenuClick, onSearchClick }: { onMenuClick: () => void; onSearchClick: () => void }) {
  return <header className="client-topbar invoice-topbar">
    <button className="client-mobile-menu" aria-label="Open menu" onClick={onMenuClick}><Menu size={18} /></button>
    <label className="client-global-search"><Search size={16} /><input placeholder="Search clients, cases, bookings, invoices..." aria-label="Global search" onFocus={onSearchClick} /><kbd>⌘ K</kbd></label>
    <div className="client-topbar-spacer" />
    <button className="client-top-select"><BriefcaseBusiness size={15} /><span>Global Travel &amp; Tours</span><ChevronDown size={14} /></button>
    <button className="client-top-select client-branch-select"><MapPin size={15} /><span>All Branches</span><ChevronDown size={14} /></button>
    <button className="client-top-icon" aria-label="Notifications"><Bell size={18} /><i>12</i></button>
    <button className="client-top-icon client-help" aria-label="Help"><CircleHelp size={18} /></button>
    <span className="client-top-divider" />
    <button className="client-user"><UserAvatar name="James Carter" size="sm" /><span><b>James Carter</b><small>Administrator</small></span><ChevronDown size={13} /></button>
  </header>
}

function InvoicePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [invoiceNo, setInvoiceNo] = useState('INV-2026-0145')
  const [invoiceDate, setInvoiceDate] = useState('2026-11-23')
  const [dueDate, setDueDate] = useState('2026-11-30')
  const [status, setStatus] = useState<InvoiceStatus>('Draft')
  const [client, setClient] = useState('Ali Raza (CL-0456)')
  const [caseNo, setCaseNo] = useState('VC-1045 – Visit Visa (USA)')
  const [serviceType, setServiceType] = useState('Visa Services')
  const [currency, setCurrency] = useState<Currency>('PKR')
  const [items, setItems] = useState(initialItems)
  const [discount, setDiscount] = useState('0')
  const [taxRate, setTaxRate] = useState('0')
  const [terms, setTerms] = useState('• Payment must be made by the due date.\n• Fees are non-refundable after service initiation.\n• Processing time may vary as per consulate policy.')
  const [internalNotes, setInternalNotes] = useState('')
  const [message, setMessage] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const [listOpen, setListOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState('118000')
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer')

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0), [items])
  const discountAmount = Math.min(subtotal, Math.max(0, Number(discount) || 0))
  const taxAmount = Math.max(0, subtotal - discountAmount) * Math.max(0, Number(taxRate) || 0) / 100
  const total = subtotal - discountAmount + taxAmount
  const formatMoney = (value: number) => `${currency} ${numberFormat(value)}`

  const updateItem = (id: number, patch: Partial<InvoiceItem>) => setItems(current => current.map(item => item.id === id ? { ...item, ...patch } : item))
  const addItem = () => setItems(current => [...current, { id: Date.now(), description: 'New service item', quantity: 1, unitPrice: 0 }])
  const saveInvoice = (nextStatus: InvoiceStatus) => {
    if (!invoiceNo.trim() || !client) {
      setMessage('Add an invoice number and select a client before saving.')
      return
    }
    setStatus(nextStatus)
    setMessage(nextStatus === 'Sent' ? `Invoice ${invoiceNo} issued to ${client.split(' (')[0]}.` : `Invoice ${invoiceNo} saved as ${nextStatus}.`)
  }
  const recordPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPaymentOpen(false)
    setStatus(Number(paymentAmount) >= total ? 'Paid' : 'Sent')
    setMessage(`${currency} ${numberFormat(Number(paymentAmount) || 0)} payment recorded via ${paymentMethod}.`)
  }
  const downloadOrPrint = () => window.print()

  return <AppShell
    sidebar={<WorkspaceSidebar active="Billing" open={menuOpen} onClose={() => setMenuOpen(false)} />}
    topbar={<InvoiceTopbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setCommandOpen(true)} />}
  >
    <main className="invoice-page">
      <nav className="invoice-breadcrumb" aria-label="Breadcrumb"><a href="/"><Home size={14} /></a><ChevronRight size={13} /><span>Dashboard</span><ChevronRight size={13} /><span>Billing</span><ChevronRight size={13} /><span>Invoices</span><ChevronRight size={13} /><b>Create Invoice</b></nav>
      <header className="invoice-heading"><div className="invoice-heading-title"><FileText size={36} /><div><h1>Create Invoice</h1><p>Generate invoice for visa, ticket, tour, or other travel services.</p></div></div><div className="invoice-heading-actions"><button className="client-secondary-button" onClick={() => setListOpen(true)}><Layers3 size={15} />Invoice List</button><button className="client-secondary-button" onClick={() => setPreviewOpen(true)}><FolderOpen size={15} />Preview</button><button className="client-primary-button invoice-draft-button" onClick={() => saveInvoice('Draft')}><Save size={15} />Save Draft</button><button className="client-primary-button" onClick={() => saveInvoice('Sent')}><Check size={15} />Save &amp; Issue</button></div></header>

      <div className="invoice-workspace">
        <div className="invoice-main-column">
          <section className="invoice-section invoice-information">
            <header><h2><FileText size={17} />Invoice Information</h2></header>
            <div className="invoice-fields-grid">
              <label><span>Invoice No. <b>*</b></span><input required value={invoiceNo} onChange={event => setInvoiceNo(event.target.value)} /></label>
              <label><span>Invoice Date <b>*</b></span><input required type="date" value={invoiceDate} onChange={event => setInvoiceDate(event.target.value)} /></label>
              <label><span>Due Date <b>*</b></span><input required type="date" value={dueDate} onChange={event => setDueDate(event.target.value)} /></label>
              <label>Status<select value={status} onChange={event => setStatus(event.target.value as InvoiceStatus)}><option>Draft</option><option>Sent</option><option>Paid</option><option>Overdue</option></select><ChevronDown size={13} /></label>
              <label><span>Client / Applicant <b>*</b></span><select value={client} onChange={event => setClient(event.target.value)}><option>Ali Raza (CL-0456)</option><option>Sara Khan (CL-0457)</option><option>Hamza Ali (CL-0458)</option><option>Maryam Fatima (CL-0459)</option></select><ChevronDown size={13} /></label>
              <label>Case / Application<select value={caseNo} onChange={event => setCaseNo(event.target.value)}><option>VC-1045 – Visit Visa (USA)</option><option>UM-2093 – Umrah Visa</option><option>DR-3321 – Study Visa (UK)</option><option>TC-7789 – Tourist Visa (Turkey)</option></select><ChevronDown size={13} /></label>
              <label><span>Service Type <b>*</b></span><select value={serviceType} onChange={event => setServiceType(event.target.value)}><option>Visa Services</option><option>Flight Tickets</option><option>Tour Package</option><option>Travel Insurance</option><option>Other Services</option></select><ChevronDown size={13} /></label>
              <label>Currency<select value={currency} onChange={event => setCurrency(event.target.value as Currency)}><option>PKR</option><option>USD</option><option>EUR</option><option>GBP</option></select><ChevronDown size={13} /></label>
            </div>
          </section>

          <section className="invoice-section invoice-items">
            <header><h2><Layers3 size={18} />Invoice Items</h2><button className="client-primary-button" onClick={addItem}><Plus size={14} />Add Item</button></header>
            <div className="invoice-items-scroll"><table><thead><tr><th>#</th><th>Service / Description</th><th>Quantity</th><th>Unit Price</th><th>Amount</th><th>Actions</th></tr></thead><tbody>{items.map((item, index) => <tr key={item.id}><td><span className="invoice-item-grip" aria-hidden="true">⠿</span>{index + 1}</td><td><input aria-label={`Description for item ${index + 1}`} value={item.description} onChange={event => updateItem(item.id, { description: event.target.value })} /></td><td><div className="invoice-quantity"><button aria-label={`Decrease quantity for item ${index + 1}`} disabled={item.quantity <= 1} onClick={() => updateItem(item.id, { quantity: Math.max(1, item.quantity - 1) })}><Minus size={13} /></button><b>{item.quantity}</b><button aria-label={`Increase quantity for item ${index + 1}`} onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })}><Plus size={13} /></button></div></td><td><label className="invoice-price"><span>{currency}</span><input aria-label={`Unit price for item ${index + 1}`} type="number" min="0" value={item.unitPrice} onChange={event => updateItem(item.id, { unitPrice: Math.max(0, Number(event.target.value) || 0) })} /></label></td><td><b>{formatMoney(item.quantity * item.unitPrice)}</b></td><td><div className="invoice-item-actions"><button aria-label={`Edit item ${index + 1}`} onClick={() => setMessage(`Edit the description or price for item ${index + 1} directly in the row.`)}><FileText size={14} /></button><button aria-label={`Remove item ${index + 1}`} onClick={() => setItems(current => current.filter(entry => entry.id !== item.id))}><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>
          </section>

          <section className="invoice-section invoice-terms">
            <header><h2><FileText size={17} />Terms &amp; Notes</h2></header>
            <div className="invoice-terms-grid"><label>Terms &amp; Conditions<textarea value={terms} onChange={event => setTerms(event.target.value)} /></label><label>Internal Notes (Optional)<textarea value={internalNotes} onChange={event => setInternalNotes(event.target.value)} placeholder="Enter internal notes..." /></label></div>
          </section>
        </div>

        <aside className="invoice-side-column">
          <section className="invoice-company-card"><div className="invoice-company-mark"><Plane size={30} /><span>✦</span></div><div><b>Global Travel &amp; Tours</b><small>Travel | Visa | Tours | Tickets</small></div></section>
          <section className="invoice-section invoice-summary">
            <header><h2><BriefcaseBusiness size={17} />Invoice Summary</h2></header>
            <div><span>Subtotal</span><b>{formatMoney(subtotal)}</b></div>
            <div><label>Discount <input aria-label="Discount amount" type="number" min="0" step="0.01" max={subtotal} value={discount} onChange={event => setDiscount(event.target.value)} /></label><b>{formatMoney(discountAmount)}</b></div>
            <div><label>Tax (<input aria-label="Tax rate" type="number" min="0" max="100" step="0.01" value={taxRate} onChange={event => setTaxRate(event.target.value)} />%)</label><b>{formatMoney(taxAmount)}</b></div>
            <strong><span>Total Amount</span><b>{formatMoney(total)}</b></strong>
          </section>
          <section className="invoice-section invoice-payment-status">
            <header><h2><CreditCard size={17} />Payment Status</h2><em className={`invoice-status-badge status-${status.toLowerCase()}`}>{status === 'Sent' ? 'Unpaid' : status}</em></header>
            <button className="client-primary-button" onClick={() => { setPaymentAmount(String(total)); setPaymentOpen(true) }}><CreditCard size={14} />Record Payment</button>
          </section>
          <section className="invoice-section invoice-quick-actions">
            <header><h2><BriefcaseBusiness size={17} />Quick Actions</h2></header>
            <div><button onClick={downloadOrPrint}><ArrowDownToLine size={15} /><span>Download Invoice (PDF)</span></button><button onClick={downloadOrPrint}><Printer size={15} /><span>Print Invoice</span></button><button onClick={() => setMessage(`Invoice ${invoiceNo} is ready to email to ${client.split(' (')[0]}.`)}><Mail size={15} /><span>Send to Client (Email)</span></button><button onClick={() => setMessage(`Invoice ${invoiceNo} is ready to share via WhatsApp.`)}><Send size={15} /><span>Share via WhatsApp</span></button></div>
          </section>
        </aside>
      </div>

      {message && <div className="invoice-toast" role="status"><CheckCircle2 size={14} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={14} /></button></div>}
      {previewOpen && <div className="invoice-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setPreviewOpen(false) }}><section className="invoice-modal invoice-preview-modal" role="dialog" aria-modal="true" aria-labelledby="invoice-preview-title"><header><div><FileText size={18} /><h2 id="invoice-preview-title">Invoice Preview</h2></div><button aria-label="Close preview" onClick={() => setPreviewOpen(false)}><X size={17} /></button></header><div className="invoice-preview-content"><div><b>Global Travel &amp; Tours</b><span>Travel | Visa | Tours | Tickets</span></div><dl><div><dt>Invoice No.</dt><dd>{invoiceNo}</dd></div><div><dt>Invoice Date</dt><dd>{invoiceDate}</dd></div><div><dt>Due Date</dt><dd>{dueDate}</dd></div><div><dt>Bill To</dt><dd>{client}</dd></div><div><dt>Case / Application</dt><dd>{caseNo}</dd></div></dl><table><thead><tr><th>Service</th><th>Qty</th><th>Amount</th></tr></thead><tbody>{items.map(item => <tr key={item.id}><td>{item.description}</td><td>{item.quantity}</td><td>{formatMoney(item.quantity * item.unitPrice)}</td></tr>)}</tbody></table><strong><span>Total</span>{formatMoney(total)}</strong></div><footer><button className="client-secondary-button" onClick={() => setPreviewOpen(false)}>Close</button><button className="client-primary-button" onClick={downloadOrPrint}><Printer size={14} />Print Invoice</button></footer></section></div>}
      {listOpen && <div className="invoice-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setListOpen(false) }}><section className="invoice-modal" role="dialog" aria-modal="true" aria-labelledby="invoice-list-title"><header><div><Layers3 size={18} /><h2 id="invoice-list-title">Recent Invoices</h2></div><button aria-label="Close invoice list" onClick={() => setListOpen(false)}><X size={17} /></button></header><div className="invoice-list-modal">{invoiceExamples.map(invoice => <button key={invoice.number} onClick={() => { setInvoiceNo(invoice.number); setClient(`${invoice.client} (CL-0456)`); setStatus(invoice.status as InvoiceStatus); setListOpen(false); setMessage(`${invoice.number} loaded.`) }}><span><b>{invoice.number}</b><small>{invoice.client}</small></span><span><b>{invoice.amount}</b><em>{invoice.status}</em></span></button>)}</div><footer><button className="client-secondary-button" onClick={() => setListOpen(false)}>Close</button></footer></section></div>}
      {paymentOpen && <div className="invoice-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setPaymentOpen(false) }}><section className="invoice-modal" role="dialog" aria-modal="true" aria-labelledby="invoice-payment-title"><header><div><CreditCard size={18} /><h2 id="invoice-payment-title">Record Payment</h2></div><button aria-label="Close payment dialog" onClick={() => setPaymentOpen(false)}><X size={17} /></button></header><form onSubmit={recordPayment}><label>Payment amount<input required type="number" min="0.01" step="0.01" value={paymentAmount} onChange={event => setPaymentAmount(event.target.value)} /></label><label>Payment method<select value={paymentMethod} onChange={event => setPaymentMethod(event.target.value)}><option>Bank Transfer</option><option>Cash</option><option>Credit / Debit Card</option><option>Mobile Wallet</option></select></label><label>Payment date<input required type="date" defaultValue="2026-11-23" /></label><footer><button type="button" className="client-secondary-button" onClick={() => setPaymentOpen(false)}>Cancel</button><button type="submit" className="client-primary-button"><Check size={14} />Save Payment</button></footer></form></section></div>}
    </main>
    <SearchCommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelect={() => setCommandOpen(false)} />
  </AppShell>
}

export default InvoicePage

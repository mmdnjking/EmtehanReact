function InvoiceItem({ invoice, isSelected, onToggle }) {
  return (
    <div className={`character ${isSelected ? 'active' : ''}`}>
      <input
        type="checkbox"
        className="invoice-checkbox"
        checked={isSelected}
        onChange={() => onToggle(invoice.id)}
      />
      <div className="character-content">
        <div className="invoice-number">{invoice.invoiceNumber}</div>
        <h2 className="character-name">{invoice.customerName}</h2>
        <p className="character-status">
          <span className={invoice.paid ? 'status-paid' : 'status-pending'}></span>
          {invoice.paid ? 'پرداخت شده' : 'پرداخت نشده'}
        </p>
        <p className="invoice-meta">
          {Number(invoice.amount).toLocaleString()} ریال •{' '}
          {new Date(invoice.date).toLocaleDateString('fa-IR')}
        </p>
      </div>
    </div>
  );
}

export default InvoiceItem;
import InvoiceItem from './InvoiceItem';

function InvoiceList({ invoices, selectedInvoices, toggleSelect }) {
  return (
    <div id="invoicesContainer">
      {invoices.map(invoice => (
        <InvoiceItem
          key={invoice.id}
          invoice={invoice}
          isSelected={selectedInvoices.has(invoice.id)}
          onToggle={toggleSelect}
        />
      ))}
    </div>
  );
}

export default InvoiceList; 
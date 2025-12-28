function SelectedInvoicesTable({ invoices, selectedIds }) {
  const selectedInvoices = invoices.filter(inv => selectedIds.has(inv.id));

  if (selectedInvoices.length === 0) {
    return (
      <div className="invoice-table-container">
        <h2 className="table-title">🛒 فاکتورهای انتخاب‌شده</h2>
        <div className="empty-state">هیچ فاکتوری انتخاب نشده</div>
      </div>
    );
  }

  const allItems = [];
  let totalSum = 0;

  selectedInvoices.forEach(invoice => {
    if (invoice.items?.length > 0) {
      invoice.items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalSum += itemTotal;
        allItems.push({ ...item, invoiceNumber: invoice.invoiceNumber, customerName: invoice.customerName });
      });
    } else {
      totalSum += invoice.amount;
      allItems.push({
        name: invoice.description || 'بدون آیتم',
        price: invoice.amount,
        quantity: 1,
        productId: '-',
        invoiceNumber: invoice.invoiceNumber,
        customerName: invoice.customerName
      });
    }
  });

  return (
    <div className="invoice-table-container">
      <div className="invoice-header">
        <h2 className="table-title">🛒 فاکتورهای انتخاب‌شده ({selectedInvoices.length})</h2>
        <div className="invoice-summary">
          <span className="total-amount">جمع کل: {totalSum.toLocaleString()} ریال</span>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="invoice-table">
          <thead>
            <tr>
              <th>شماره فاکتور</th>
              <th>مشتری</th>
              <th>شناسه کالا</th>
              <th>نام کالا</th>
              <th>فی (ریال)</th>
              <th>تعداد</th>
              <th>جمع (ریال)</th>
            </tr>
          </thead>
          <tbody>
            {allItems.map((item, i) => (
              <tr key={i}>
                <td>{item.invoiceNumber}</td>
                <td>{item.customerName}</td>
                <td>{item.productId || '-'}</td>
                <td>{item.name}</td>
                <td>{item.price.toLocaleString()}</td>
                <td>{item.quantity}</td>
                <td>{(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SelectedInvoicesTable;
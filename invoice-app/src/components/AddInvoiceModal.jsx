import { useState } from 'react';

function AddInvoiceModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    customerName: '',
    invoiceNumber: '',
    amount: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ولیدیشن سمت کلاینت
    if (!formData.customerName.trim() || !formData.invoiceNumber.trim() || !formData.amount) {
      alert('❌ لطفاً تمام فیلدهای الزامی را پر کنید!');
      return;
    }

    if (isNaN(formData.amount) || formData.amount <= 0) {
      alert('❌ مبلغ باید عدد مثبت باشد!');
      return;
    }

    const newInvoice = {
      ...formData,
      amount: parseInt(formData.amount),
      date: new Date().toISOString(),
      paid: false,
      items: []
    };
    
    onAdd(newInvoice);
  };

  return (
    <div className="modal" style={{ display: 'block' }}>
      <div className="modal-content">
        <h2 className="modal-title">➕ افزودن فاکتور جدید</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>نام مشتری *</label>
            <input
              type="text"
              required
              value={formData.customerName}
              onChange={e => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>شماره فاکتور *</label>
            <input
              type="text"
              required
              value={formData.invoiceNumber}
              onChange={e => setFormData(prev => ({ ...prev, invoiceNumber: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>مبلغ کل (ریال) *</label>
            <input
              type="number"
              required
              min="1"
              value={formData.amount}
              onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>توضیحات فاکتور</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-submit">✅ ثبت فاکتور</button>
            <button type="button" onClick={onClose} className="btn-cancel">❌ انصراف</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddInvoiceModal;
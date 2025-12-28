import { useState, useEffect } from 'react';
import Header from './components/Header';
import InvoiceList from './components/InvoiceList';
import SelectedInvoicesTable from './components/SelectedInvoicesTable';
import AddInvoiceModal from './components/AddInvoiceModal';
import SaveListButton from './components/SaveListButton';
import { fetchInvoices, addInvoice } from './utils/api';
import './App.css'; // اصلاح نام فایل

function App() {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoices, setSelectedInvoices] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      const data = await fetchInvoices();
      setInvoices(data);
    } catch (error) {
      console.error('خطا در بارگذاری فاکتورها:', error);
      alert('❌ خطا در بارگذاری فاکتورها. سرور رو چک کنید.');
    }
  };

  const handleAddInvoice = async (newInvoice) => {
    try {
      console.log('در حال ارسال فاکتور:', newInvoice); // برای دیباگ
      const saved = await addInvoice(newInvoice);
      console.log('فاکتور ذخیره شد:', saved); // برای دیباگ
      
      if (!saved.id) {
        throw new Error('سرور ID صادر نکرد!');
      }
      
      setInvoices(prev => [...prev, saved]);
      setIsModalOpen(false);
      alert('✅ فاکتور با موفقیت اضافه شد!');
    } catch (error) {
      console.error('خطا در اضافه کردن فاکتور:', error);
      alert(`❌ خطا در ذخیره فاکتور: ${error.message}`);
    }
  };

  const toggleSelect = (id) => {
    setSelectedInvoices(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const filteredInvoices = invoices.filter(inv =>
    inv.customerName.includes(searchQuery) ||
    inv.invoiceNumber.includes(searchQuery)
  );

  return (
    <>
      <Header
        total={invoices.length}
        selectedCount={selectedInvoices.size}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="main">
        <section className="characters-list">
          <InvoiceList
            invoices={filteredInvoices}
            selectedInvoices={selectedInvoices}
            toggleSelect={toggleSelect}
          />
          <SaveListButton invoices={invoices} />
        </section>

        <section className="character-detail">
          <SelectedInvoicesTable
            invoices={invoices}
            selectedIds={selectedInvoices}
          />
        </section>
      </main>

      <button className="fab" onClick={() => setIsModalOpen(true)}>
        +
      </button>

      {isModalOpen && (
        <AddInvoiceModal
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddInvoice}
        />
      )}
    </>
  );
}

export default App;
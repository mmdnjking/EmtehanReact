function SaveListButton({ invoices }) {
  const handleSave = () => {
    if (invoices.length === 0) {
      alert('❌ لیست فاکتورها خالی است!');
      return;
    }

    const dataStr = JSON.stringify(invoices, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `فاکتورها_${new Date().toLocaleDateString('fa-IR')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    alert(`✅ ${invoices.length} فاکتور ذخیره شد!`);
  };

  return (
    <button className="save-list-btn" onClick={handleSave}>
      💾 ذخیره لیست فاکتور
    </button>
  );
}

export default SaveListButton;
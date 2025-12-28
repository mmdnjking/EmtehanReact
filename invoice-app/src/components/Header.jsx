function Header({ total, selectedCount, searchQuery, setSearchQuery }) {
  return (
    <header className="header">
      <h1 className="header-logo">📊 فاکتور من</h1>
      <input
        type="text"
        className="header-search"
        placeholder="جستجوی فاکتور..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <p className="header-counter">
        تعداد فاکتورها: <span id="totalInvoices">{total}</span>
      </p>
      <div className="header-favourites">
        <span className="header-favourites_icon">💰</span>
        <span className="header-favoriets_icon-counter" id="selectedCount">
          {selectedCount}
        </span>
      </div>
    </header>
  );
}

export default Header;
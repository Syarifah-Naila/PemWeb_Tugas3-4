export default function SearchBar({ value, onChange, totalProducts }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          className="search-input"
          placeholder="Cari nama produk..."
          aria-label="Cari nama produk"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>

      <span className="product-count">{totalProducts} produk</span>
    </div>
  );
}
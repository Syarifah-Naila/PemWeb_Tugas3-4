import ProductCard from './ProductCard';

export default function ProductList({
  products,
  totalProducts,
  searchQuery,
  displayMode = 'grid',
  onEdit,
  onDelete,
}) {
  const trimmedQuery = searchQuery.trim();
  const containerClass = displayMode === 'list' ? 'product-list' : 'product-grid';

  return (
    <section aria-label="Daftar produk">
      {products.length > 0 ? (
        <div className={containerClass}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              displayMode={displayMode}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          {trimmedQuery
            ? `Produk "${trimmedQuery}" tidak ditemukan.`
            : 'Belum ada produk. Klik "+ Tambah Produk" untuk menambahkan.'}
        </div>
      )}

      <p className="results-summary">
        Menampilkan {products.length} dari {totalProducts} produk
      </p>
    </section>
  );
}
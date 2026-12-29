import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/productContext';
import { formatRupiah } from '../utils/formatRupiah';
import ProductFormModal from '../components/ProductFormModal';

export default function DashboardPage() {
  const { products, displayMode, addProduct } = useProducts();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const totalProducts = products.length;
  const totalValue = products.reduce((sum, item) => sum + item.price, 0);
  const averagePrice =
    totalProducts > 0 ? Math.round(totalValue / totalProducts) : 0;

  const highestProduct =
    totalProducts > 0
      ? products.reduce((max, item) => (item.price > max.price ? item : max))
      : null;

  const lowestProduct =
    totalProducts > 0
      ? products.reduce((min, item) => (item.price < min.price ? item : min))
      : null;

  const recentProducts = [...products]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  function handleAddSubmit(data) {
    addProduct(data);
    setIsAddModalOpen(false);
  }

  return (
    <section aria-labelledby="dashboard-title">
      <div className="page-header">
        <div>
          <h1 id="dashboard-title" className="page-title">
            Dashboard
          </h1>
          <p className="page-subtitle">
            Ringkasan katalog produk yang dihitung langsung dari data aktif.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsAddModalOpen(true)}
          >
            + Tambah Produk
          </button>
          <Link to="/products" className="btn btn-outline-primary">
            Lihat Semua Produk
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">Jumlah Produk</span>
          <p className="stat-value">{totalProducts}</p>
          <span className="stat-meta">
            Tampilan daftar:{' '}
            <Link to="/settings" className="inline-link">
              {displayMode === 'list' ? 'List' : 'Grid'}
            </Link>
          </span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Total Nilai Katalog</span>
          <p className="stat-value stat-value-accent">
            {formatRupiah(totalValue)}
          </p>
          <span className="stat-meta">
            Rata-rata {formatRupiah(averagePrice)}
          </span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Produk Termahal</span>
          <p className="stat-value">
            {highestProduct ? formatRupiah(highestProduct.price) : '—'}
          </p>
          <span className="stat-meta">
            {highestProduct ? (
              <Link
                to={`/products/${highestProduct.id}`}
                className="inline-link"
              >
                {highestProduct.name}
              </Link>
            ) : (
              'Belum ada produk'
            )}
          </span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Produk Termurah</span>
          <p className="stat-value">
            {lowestProduct ? formatRupiah(lowestProduct.price) : '—'}
          </p>
          <span className="stat-meta">
            {lowestProduct ? (
              <Link
                to={`/products/${lowestProduct.id}`}
                className="inline-link"
              >
                {lowestProduct.name}
              </Link>
            ) : (
              'Belum ada produk'
            )}
          </span>
        </article>
      </div>

      <section className="dashboard-panel" aria-labelledby="recent-title">
        <div className="panel-header">
          <h2 id="recent-title" className="panel-title">
            Produk Terbaru
          </h2>
          <Link to="/products" className="inline-link">
            Kelola produk &rarr;
          </Link>
        </div>

        {recentProducts.length > 0 ? (
          <ul className="recent-list">
            {recentProducts.map((product) => (
              <li key={product.id} className="recent-item">
                <div>
                  <Link
                    to={`/products/${product.id}`}
                    className="recent-item-name"
                  >
                    {product.name}
                  </Link>
                  <span className="recent-item-id">ID: {product.id}</span>
                </div>
                <span className="recent-item-price">
                  {formatRupiah(product.price)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="stat-meta">
            Belum ada produk. Tambahkan produk pertama melalui tombol di atas.
          </p>
        )}
      </section>

      {isAddModalOpen && (
        <ProductFormModal
          key="dashboard-add"
          mode="add"
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddSubmit}
        />
      )}
    </section>
  );
}
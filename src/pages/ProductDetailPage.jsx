import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../context/productContext';
import { formatRupiah } from '../utils/formatRupiah';
import ProductFormModal from '../components/ProductFormModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct, deleteProduct } = useProducts();
  const [activeModal, setActiveModal] = useState(null);

  const isValidNumericId = /^\d+$/.test(id ?? '');
  const numericId = isValidNumericId ? Number(id) : null;
  const product =
    numericId !== null
      ? products.find((item) => item.id === numericId)
      : undefined;

  if (!product) {
    return (
      <section className="surface-card status-card" aria-labelledby="missing-title">
        <span className="status-code">Produk tidak ditemukan</span>
        <h1 id="missing-title" className="page-title">
          ID produk tidak tersedia
        </h1>
        <p className="page-subtitle">
          Tidak ada produk yang cocok dengan parameter yang diminta:
        </p>
        <code className="status-path">/products/{id}</code>

        <div className="status-actions">
          <Link to="/products" className="btn btn-primary">
            Kembali ke Daftar Produk
          </Link>
          <Link to="/" className="btn btn-outline-primary">
            Ke Dashboard
          </Link>
        </div>
      </section>
    );
  }

  const totalValue = products.reduce((sum, item) => sum + item.price, 0);
  const averagePrice =
    products.length > 0 ? Math.round(totalValue / products.length) : 0;
  const priceDiff = product.price - averagePrice;

  function handleSaveEdit(data) {
    updateProduct(product.id, data);
    setActiveModal(null);
  }

  function handleConfirmDelete() {
    deleteProduct(product.id);
    setActiveModal(null);
    navigate('/products', { replace: true });
  }

  return (
    <section aria-labelledby="detail-title">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/" className="inline-link">
          Dashboard
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/products" className="inline-link">
          Produk
        </Link>
        <span aria-hidden="true">/</span>
        <span>ID: {product.id}</span>
      </nav>

      <article className="detail-card">
        <div className="detail-header">
          <div>
            <span className="detail-id">ID: {product.id}</span>
            <h1 id="detail-title" className="detail-name">
              {product.name}
            </h1>
          </div>
          <p className="detail-price">{formatRupiah(product.price)}</p>
        </div>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <span className="detail-meta-label">ID Produk</span>
            <span className="detail-meta-value">#{product.id}</span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Rata-rata Harga Katalog</span>
            <span className="detail-meta-value">
              {formatRupiah(averagePrice)}
            </span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Selisih dari Rata-rata</span>
            <span className="detail-meta-value">
              {priceDiff === 0
                ? 'Sama dengan rata-rata'
                : `${priceDiff > 0 ? '+' : '-'}${formatRupiah(Math.abs(priceDiff))}`}
            </span>
          </div>
        </div>

        <div className="detail-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveModal('edit')}
          >
            Edit Produk
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => setActiveModal('delete')}
          >
            Hapus Produk
          </button>
          <Link to="/products" className="btn btn-outline-primary">
            &larr; Kembali ke Daftar
          </Link>
        </div>
      </article>

      {activeModal === 'edit' && (
        <ProductFormModal
          key={`detail-edit-${product.id}`}
          mode="edit"
          initialData={product}
          onClose={() => setActiveModal(null)}
          onSubmit={handleSaveEdit}
        />
      )}

      {activeModal === 'delete' && (
        <DeleteConfirmModal
          product={product}
          onClose={() => setActiveModal(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </section>
  );
}
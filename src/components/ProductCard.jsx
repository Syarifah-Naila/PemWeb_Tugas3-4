import { formatRupiah } from '../utils/formatRupiah';

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="product-card">
      <span className="product-id">ID: {product.id}</span>
      <h2 className="product-name">{product.name}</h2>
      <p className="product-price">{formatRupiah(product.price)}</p>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={() => onEdit(product)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() => onDelete(product)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}
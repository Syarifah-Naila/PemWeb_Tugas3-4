import { Link } from 'react-router-dom';
import { formatRupiah } from '../utils/formatRupiah';

export default function ProductCard({
  product,
  displayMode = 'grid',
  onEdit,
  onDelete,
}) {
  const isList = displayMode === 'list';

  return (
    <article
      className={`product-card ${isList ? 'product-card--list' : 'product-card--grid'}`}
    >
      <div className="product-card-body">
        <div className="product-card-info">
          <div className="product-card-top">
            <span className="product-id">ID: {product.id}</span>
            <Link to={`/products/${product.id}`} className="product-detail-link">
              Detail &rarr;
            </Link>
          </div>
          <h2 className="product-name">
            <Link to={`/products/${product.id}`} className="product-name-link">
              {product.name}
            </Link>
          </h2>
        </div>

        <p className="product-price">{formatRupiah(product.price)}</p>
      </div>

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
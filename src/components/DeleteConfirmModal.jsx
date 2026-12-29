import Modal from './Modal';
import { formatRupiah } from '../utils/formatRupiah';

export default function DeleteConfirmModal({ product, onClose, onConfirm }) {
  return (
    <Modal onClose={onClose} labelledBy="delete-modal-title">
      <div className="delete-header">
        <div className="delete-icon-wrapper" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </div>

        <h2 id="delete-modal-title" className="modal-title">
          Hapus Produk?
        </h2>
        <p className="modal-subtitle">
          Produk yang dihapus tidak dapat dikembalikan.
        </p>
      </div>

      <div className="delete-preview">
        <p className="delete-preview-id">ID: {product.id}</p>
        <p className="delete-preview-name">{product.name}</p>
        <p className="delete-preview-price">{formatRupiah(product.price)}</p>
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={onClose}
        >
          Batal
        </button>
        <button type="button" className="btn btn-danger" onClick={onConfirm}>
          Hapus Produk
        </button>
      </div>
    </Modal>
  );
}
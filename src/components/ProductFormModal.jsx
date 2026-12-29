import { useState } from 'react';
import Modal from './Modal';

export default function ProductFormModal({
  mode,
  initialData,
  onClose,
  onSubmit,
}) {
  const isEdit = mode === 'edit';

  const [name, setName] = useState(isEdit ? initialData.name : '');
  const [price, setPrice] = useState(isEdit ? String(initialData.price) : '');
  const [errors, setErrors] = useState({ name: '', price: '' });

  function handleNameChange(e) {
    setName(e.target.value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: '' }));
    }
  }

  function handlePriceChange(e) {
    setPrice(e.target.value);
    if (errors.price) {
      setErrors((prev) => ({ ...prev, price: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const parsedPrice = Number(price);
    const nextErrors = { name: '', price: '' };

    if (!trimmedName) {
      nextErrors.name = 'Nama produk wajib diisi.';
    }

    if (!price.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      nextErrors.price = 'Harga harus lebih dari 0.';
    }

    if (nextErrors.name || nextErrors.price) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({ name: trimmedName, price: parsedPrice });
  }

  return (
    <Modal onClose={onClose} labelledBy="product-form-title">
      <div className="modal-header">
        <h2 id="product-form-title" className="modal-title">
          {isEdit ? 'Edit Produk' : 'Tambah Produk'}
        </h2>
        <p className="modal-subtitle">
          {isEdit
            ? 'Perbarui informasi produk yang dipilih.'
            : 'Masukkan informasi produk baru.'}
        </p>
      </div>

      {isEdit && <span className="modal-id-badge">ID: {initialData.id}</span>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="product-name" className="form-label">
            Nama Produk
          </label>
          <input
            id="product-name"
            type="text"
            className={`form-input ${errors.name ? 'form-input-error' : ''}`}
            placeholder="Contoh: Pulpen"
            value={name}
            onChange={handleNameChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'product-name-error' : undefined}
            autoFocus
          />
          {errors.name && (
            <p id="product-name-error" className="form-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="product-price" className="form-label">
            Harga (Rp)
          </label>
          <input
            id="product-price"
            type="number"
            min="1"
            step="1"
            className={`form-input ${errors.price ? 'form-input-error' : ''}`}
            placeholder="Contoh: 5000"
            value={price}
            onChange={handlePriceChange}
            aria-invalid={Boolean(errors.price)}
            aria-describedby={
              errors.price ? 'product-price-error' : 'product-price-helper'
            }
          />
          {errors.price ? (
            <p id="product-price-error" className="form-error" role="alert">
              {errors.price}
            </p>
          ) : (
            <p id="product-price-helper" className="form-helper">
              Harga harus lebih dari 0.
            </p>
          )}
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onClose}
          >
            Batal
          </button>
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Simpan Perubahan' : 'Simpan Produk'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
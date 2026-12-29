import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/productContext';
import SearchBar from '../components/SearchBar';
import ProductList from '../components/ProductList';
import ProductFormModal from '../components/ProductFormModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

export default function ProductsPage() {
  const { products, displayMode, addProduct, updateProduct, deleteProduct } =
    useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [modalState, setModalState] = useState({ type: null, product: null });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(normalizedQuery)
  );

  function openAddModal() {
    setModalState({ type: 'add', product: null });
  }

  function openEditModal(product) {
    setModalState({ type: 'edit', product });
  }

  function openDeleteModal(product) {
    setModalState({ type: 'delete', product });
  }

  function closeModal() {
    setModalState({ type: null, product: null });
  }

  function handleSaveProduct(data) {
    if (modalState.type === 'add') {
      addProduct(data);
    } else if (modalState.type === 'edit' && modalState.product) {
      updateProduct(modalState.product.id, data);
    }
    closeModal();
  }

  function handleConfirmDelete() {
    if (!modalState.product) return;
    deleteProduct(modalState.product.id);
    closeModal();
  }

  return (
    <section aria-labelledby="products-title">
      <div className="page-header">
        <div>
          <h1 id="products-title" className="page-title">
            Daftar Produk
          </h1>
          <p className="page-subtitle">
            Kelola daftar produk dan harga dalam satu tempat.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={openAddModal}
        >
          + Tambah Produk
        </button>
      </div>

      <div className="mode-bar">
        <span>
          Mode tampilan aktif:
          <span className="mode-badge">{displayMode}</span>
        </span>
        <Link to="/settings" className="inline-link">
          Ubah di Pengaturan
        </Link>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        totalProducts={products.length}
      />

      <ProductList
        products={filteredProducts}
        totalProducts={products.length}
        searchQuery={searchQuery}
        displayMode={displayMode}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
      />

      {modalState.type === 'add' && (
        <ProductFormModal
          key="add"
          mode="add"
          onClose={closeModal}
          onSubmit={handleSaveProduct}
        />
      )}

      {modalState.type === 'edit' && modalState.product && (
        <ProductFormModal
          key={`edit-${modalState.product.id}`}
          mode="edit"
          initialData={modalState.product}
          onClose={closeModal}
          onSubmit={handleSaveProduct}
        />
      )}

      {modalState.type === 'delete' && modalState.product && (
        <DeleteConfirmModal
          product={modalState.product}
          onClose={closeModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </section>
  );
}
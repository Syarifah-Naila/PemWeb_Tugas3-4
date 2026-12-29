import { useState } from 'react';
import { initialProducts } from './data/initialProducts';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import ProductFormModal from './components/ProductFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

export default function App() {
  const [products, setProducts] = useState(initialProducts);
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

  function handleSaveProduct({ name, price }) {
    if (modalState.type === 'add') {
      setProducts((prev) => {
        const nextId =
          prev.length > 0 ? Math.max(...prev.map((item) => item.id)) + 1 : 1;
        return [...prev, { id: nextId, name, price }];
      });
    } else if (modalState.type === 'edit' && modalState.product) {
      const targetId = modalState.product.id;
      setProducts((prev) =>
        prev.map((item) =>
          item.id === targetId ? { ...item, name, price } : item
        )
      );
    }

    closeModal();
  }

  function handleConfirmDelete() {
    if (!modalState.product) return;

    const targetId = modalState.product.id;
    setProducts((prev) => prev.filter((item) => item.id !== targetId));
    closeModal();
  }

  return (
    <main className="app">
      <div className="container">
        <header className="page-header">
          <div>
            <h1 className="page-title">Manajemen Produk</h1>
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
        </header>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          totalProducts={products.length}
        />

        <ProductList
          products={filteredProducts}
          totalProducts={products.length}
          searchQuery={searchQuery}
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
      </div>
    </main>
  );
}
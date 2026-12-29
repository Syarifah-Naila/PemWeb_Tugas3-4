import { useState } from 'react';
import { initialProducts } from '../data/initialProducts';
import { ProductContext } from './productContext';

const DISPLAY_MODE_STORAGE_KEY = 'manajemen-produk:displayMode';

function readStoredDisplayMode() {
  try {
    const saved = window.localStorage.getItem(DISPLAY_MODE_STORAGE_KEY);
    return saved === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
}

export function ProductProvider({ children }) {
  // Persistence produk mengikuti tugas-3 (in-memory useState)
  const [products, setProducts] = useState(initialProducts);
  // Pengaturan tampilan grid/list disimpan opsional di localStorage
  const [displayMode, setDisplayModeState] = useState(readStoredDisplayMode);

  function setDisplayMode(mode) {
    const nextMode = mode === 'list' ? 'list' : 'grid';
    setDisplayModeState(nextMode);
    try {
      window.localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia
    }
  }

  function addProduct({ name, price }) {
    setProducts((prev) => {
      const nextId =
        prev.length > 0 ? Math.max(...prev.map((item) => item.id)) + 1 : 1;
      return [...prev, { id: nextId, name, price }];
    });
  }

  function updateProduct(id, { name, price }) {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name, price } : item))
    );
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        displayMode,
        setDisplayMode,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
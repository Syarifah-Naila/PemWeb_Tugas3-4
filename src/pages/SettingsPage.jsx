import { Link } from 'react-router-dom';
import { useProducts } from '../context/productContext';

export default function SettingsPage() {
  const { displayMode, setDisplayMode } = useProducts();

  return (
    <section aria-labelledby="settings-title">
      <div className="page-header">
        <div>
          <h1 id="settings-title" className="page-title">
            Pengaturan
          </h1>
          <p className="page-subtitle">
            Atur preferensi tampilan daftar produk yang dipakai di seluruh
            halaman.
          </p>
        </div>
      </div>

      <div className="surface-card">
        <fieldset className="settings-fieldset">
          <legend className="settings-legend">Mode Tampilan Produk</legend>
          <p className="settings-hint">
            Pilihan ini langsung diterapkan pada halaman Daftar Produk dan
            tersimpan otomatis di browser (<code>localStorage</code>).
          </p>

          <div className="mode-options">
            <label
              className={`mode-option ${
                displayMode === 'grid' ? 'mode-option-selected' : ''
              }`}
            >
              <div className="mode-option-header">
                <input
                  type="radio"
                  name="displayMode"
                  value="grid"
                  checked={displayMode === 'grid'}
                  onChange={() => setDisplayMode('grid')}
                />
                <span className="mode-option-title">Grid</span>
              </div>
              <p className="mode-option-desc">
                Kartu produk tersusun dalam beberapa kolom responsif.
              </p>
              <div className="mode-preview-grid" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </label>

            <label
              className={`mode-option ${
                displayMode === 'list' ? 'mode-option-selected' : ''
              }`}
            >
              <div className="mode-option-header">
                <input
                  type="radio"
                  name="displayMode"
                  value="list"
                  checked={displayMode === 'list'}
                  onChange={() => setDisplayMode('list')}
                />
                <span className="mode-option-title">List</span>
              </div>
              <p className="mode-option-desc">
                Setiap produk tampil memanjang satu baris agar mudah dipindai.
              </p>
              <div className="mode-preview-list" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </label>
          </div>
        </fieldset>

        <div className="settings-note">
          <span>
            Mode aktif saat ini:{' '}
            <strong>{displayMode === 'list' ? 'List' : 'Grid'}</strong>
          </span>
          <Link to="/products" className="btn btn-outline-primary">
            Lihat Daftar Produk
          </Link>
        </div>
      </div>
    </section>
  );
}
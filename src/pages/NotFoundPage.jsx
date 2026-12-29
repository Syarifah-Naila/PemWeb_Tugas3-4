import { Link, useLocation } from 'react-router-dom';

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="surface-card status-card" aria-labelledby="notfound-title">
      <span className="status-code">404</span>
      <h1 id="notfound-title" className="page-title">
        Halaman tidak ditemukan
      </h1>
      <p className="page-subtitle">
        URL yang Anda buka tidak tersedia di aplikasi ini:
      </p>
      <code className="status-path">{pathname}</code>

      <div className="status-actions">
        <Link to="/" className="btn btn-primary">
          Kembali ke Dashboard
        </Link>
        <Link to="/products" className="btn btn-outline-primary">
          Buka Daftar Produk
        </Link>
      </div>
    </section>
  );
}
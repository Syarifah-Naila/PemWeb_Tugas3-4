# Tugas 3

## Ringkasan Perubahan
Membangun aplikasi Manajemen Produk menggunakan fundamental React (`useState`, props, conditional rendering, list rendering dengan `key`, controlled input, dan derived state). Fitur yang diimplementasikan meliputi:
- Menampilkan daftar produk awal beserta ID, nama, dan format harga Rupiah.
- Pencarian produk berdasarkan nama secara real-time beserta ringkasan jumlah data yang ditampilkan.
- Pop-up **Tambah Produk** dengan validasi nama wajib diisi dan harga lebih dari 0.
- Pop-up **Edit Produk** dengan data awal terisi otomatis dan ID tetap ditampilkan.
- Pop-up konfirmasi **Hapus Produk?** beserta pratinjau produk sebelum dihapus.

## Bukti Pengujian
![Demo aplikasi](./assets/demo.gif)

| Skenario | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- |
| Membuka halaman utama (`localhost:5173`) | 5 produk awal tampil (`Pulpen`, `Buku Tulis`, `Spidol`, `Penggaris`, `Penghapus`) dengan label `5 produk` dan `Menampilkan 5 dari 5 produk` | Sesuai |
| Menambah produk baru (`Pensil`, harga `2000`) lewat pop-up `Tambah Produk` lalu klik `Simpan Produk` | Kartu `Pensil` (`ID: 6`, `Rp2.000`) muncul di daftar, label berubah menjadi `6 produk` dan `Menampilkan 6 dari 6 produk` | Sesuai |
| Mengedit harga `Pulpen` (`ID: 1`) dari `5000` menjadi `6000` lalu klik `Simpan Perubahan` | Harga pada kartu `Pulpen` (`ID: 1`) langsung berubah dari `Rp5.000` menjadi `Rp6.000` | Sesuai |
| Mencari produk dengan kata kunci `"pen"` lalu `"peng"` | Saat `"pen"` tampil 4 produk (`Menampilkan 4 dari 6 produk`); saat `"peng"` hanya tampil `Penggaris` dan `Penghapus` (`Menampilkan 2 dari 6 produk`) dengan total tetap `6 produk` | Sesuai |
| Mengosongkan kolom pencarian | Seluruh 6 produk kembali ditampilkan (`Menampilkan 6 dari 6 produk`) | Sesuai |
| Membuka pop-up `Hapus Produk?` pada `Pulpen` (`ID: 1`) lalu klik tombol tutup (`×`) | Pop-up tertutup tanpa menghapus data; `Pulpen` tetap ada di daftar (`6 produk`) | Sesuai |
| Menghapus `Pensil` (`ID: 6`) lewat pop-up `Hapus Produk?` lalu klik `Hapus Produk` | Kartu `Pensil` hilang dari daftar, label kembali menjadi `5 produk` dan `Menampilkan 5 dari 5 produk` | Sesuai |

# Tugas 4

## Ringkasan Perubahan
Mengembangkan aplikasi Manajemen Produk dari Tugas 3 (tanpa membuat proyek baru) dengan penambahan routing multi-halaman, state bersama via Context API, pengaturan tampilan `grid`/`list`, peningkatan aksesibilitas keyboard, styling responsif, serta dokumentasi `README.md`. Perubahan meliputi:
- **Routing (`react-router-dom`)**: menambahkan `/` (`DashboardPage`), `/products` (`ProductsPage`), `/products/:id` (`ProductDetailPage`), `/settings` (`SettingsPage`), dan `*` (`NotFoundPage` untuk fallback URL tidak dikenal).
- **State bersama & persistence**: memindahkan state `products`, fungsi CRUD, dan `displayMode` ke `ProductProvider` (`src/context/ProductProvider.jsx`) di atas `<Routes>` pada `src/App.jsx` agar data tidak hilang saat berpindah halaman. Persistence produk tetap mengikuti mekanisme `useState` in-memory dari Tugas 3, sedangkan `displayMode` disimpan ke `localStorage` (`manajemen-produk:displayMode`).
- **Dashboard & pengaturan tampilan**: `DashboardPage` menghitung ringkasan langsung dari state produk (jumlah produk, total nilai, rata-rata harga, produk termahal, produk termurah, dan produk terbaru), sementara `SettingsPage` menyediakan pilihan radio `Grid`/`List` yang langsung dipakai oleh `ProductsPage`.
- **Pertahankan CRUD & validasi**: alur tambah, lihat, edit, hapus, pencarian real-time, validasi nama/harga, serta ketiga pop-up (`Tambah Produk`, `Edit Produk`, `Hapus Produk?`) tetap dipertahankan.
- **Detail produk & fallback**: `ProductDetailPage` menampilkan detail satu produk, selisih harga terhadap rata-rata, aksi edit/hapus, serta pesan khusus ketika ID tidak ditemukan atau format ID tidak valid.
- **Aksesibilitas keyboard & responsif**: menambahkan *skip link*, outline `:focus-visible`, *focus trap* (`Tab`/`Shift+Tab`), penutupan dengan `Escape` dan pengembalian fokus pada `Modal.jsx`, atribut ARIA validasi (`aria-invalid`, `aria-describedby`, `role="alert"`), serta layout responsif untuk lebar kecil dan besar.
- **Dokumentasi**: memperbarui `README.md` dengan daftar route, cara menjalankan proyek, lokasi state bersama, dan penjelasan pembagian komponen.

## Bukti Pengujian
*(Lampirkan screenshot atau rekaman singkat pengujian halaman Dashboard, Daftar Produk mode Grid & List, Detail Produk, Pengaturan, 404/ID tidak ada, dan tampilan mobile di bawah ini.)*
![Demo aplikasi 2](./assets/demo2.gif)

| Skenario | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|
| Membuka `/` (Dashboard) | Ringkasan katalog (`Jumlah Produk`, `Total Nilai Katalog`, termahal, termurah) dan produk terbaru tampil sesuai data aktif | Sesuai |
| Membuka `/products` dan menambah/mengedit/menghapus produk | Fitur CRUD, pencarian real-time, validasi nama kosong/harga `<= 0`, dan ketiga pop-up berjalan normal | Sesuai |
| Berpindah dari `/products` ke `/` setelah menambah atau mengubah produk | Ringkasan di Dashboard ikut berubah karena memakai state Context yang sama | Sesuai |
| Mengubah mode tampilan menjadi `List` di `/settings` lalu membuka `/products` | Daftar produk berubah menjadi tampilan list; saat halaman di-reload mode tetap `List` (dari `localStorage`), sedangkan data produk kembali ke 5 data awal | Sesuai |
| Membuka salah satu produk (`/products/2`) | Detail produk yang dipilih beserta aksi edit dan hapus ditampilkan | Sesuai |
| Membuka ID yang tidak ada atau tidak valid (`/products/999`, `/products/abc`) | Tampil pesan `ID produk tidak tersedia` beserta tombol kembali ke daftar produk/dashboard | Sesuai |
| Membuka URL yang tidak dikenal (`/halaman-asal`) | Tampil halaman fallback 404 dengan path URL yang diminta dan tautan kembali | Sesuai |
| Navigasi langsung lewat address bar ke `/products/2` dan `/settings` | Halaman terbuka normal sesuai route yang diketik tanpa error | Sesuai |
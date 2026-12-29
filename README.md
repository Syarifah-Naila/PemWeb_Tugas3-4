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
# Menghubungkan editor penjual dan toko Selima

Toko publik membaca katalog dan stok dari Supabase. Halaman editor (`/editor.html`) mengharuskan akun dengan peran `seller`; perubahan produk dan foto hanya dapat dilakukan oleh akun tersebut.

## Persiapan Supabase

1. Buat proyek Supabase.
2. Buka **SQL Editor**, lalu jalankan seluruh isi `supabase/schema.sql`. Ini membuat tabel produk, aturan Row Level Security (RLS), dan bucket foto publik dengan izin unggah terbatas untuk penjual.
3. Di **Authentication → URL Configuration**, set Site URL ke `https://berbagisama.github.io/selima-clothing/`.
4. Buat akun penjual melalui **Authentication → Users → Add user**. Pendaftaran publik tidak diperlukan.
5. Di SQL Editor, berikan peran penjual pada email yang dibuat:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"seller"}'::jsonb
   where email = 'email-penjual@example.com';
   ```

6. Salin **Project URL** dan **anon/publishable key** dari **Project Settings → API** ke `supabase-config.js`:

   ```js
   window.SELIMA_SUPABASE = {
     url: 'https://PROJECT-REF.supabase.co',
     anonKey: 'PUBLIC-ANON-OR-PUBLISHABLE-KEY',
   };
   ```

   URL dan anon/publishable key memang dipakai oleh browser. Jangan pernah memakai atau membagikan **service role key**; kontrol akses dilindungi RLS di database.
7. Simpan perubahan dan deploy GitHub Pages. Buka `/editor.html`, masuk memakai akun penjual, lalu pilih **Impor 130 produk awal** jika tabel masih kosong. Stok awal sengaja `0`; isi persediaan sebenarnya sebelum produk ditawarkan untuk dibeli.

## Pengelolaan katalog

Editor dapat mengubah nama, kategori, deskripsi, harga, foto, label, jumlah stok, dan visibilitas produk; menambah atau menghapus produk; mencari serta memfilter katalog; dan menandai stok habis. Produk dengan stok `0` tetap dapat dilihat dengan label **Stok habis**, tetapi tidak dapat ditambahkan ke tas. Foto dapat diunggah sebagai JPG, PNG, atau WebP hingga 5 MB, atau menggunakan URL HTTPS.

## Tujuan pembayaran

Untuk proyek yang sudah menjalankan `supabase/schema.sql`, jalankan `supabase/payment-settings-migration.sql` di Supabase SQL Editor. Migration ini aman dijalankan ulang, membuat atau melengkapi tabel pengaturan toko, menyiapkan RLS, dan mengizinkan kategori produk khusus. Pengunjung dapat membaca kontak serta rekening/QR yang dipublikasikan, tetapi hanya akun `seller` yang dapat mengubahnya.

Di editor, isi nomor dan nama akun OVO/DANA, rekening bank, dan/atau unggah gambar QRIS. Untuk QRIS gunakan gambar statis resmi milik merchant (JPG, PNG, atau WebP, maksimal 5 MB). Informasi rekening dan gambar QRIS akan terlihat oleh semua pengunjung toko; jangan masukkan kredensial login, PIN, OTP, atau informasi rahasia. Kontak WhatsApp, telepon, nama akun Instagram/TikTok, dan email juga bisa diubah pada bagian **Kontak toko**.

Pada bagian **Metode pembayaran tambahan**, penjual dapat menambah hingga 20 opsi lain (misalnya LinkAja atau PayPal) dengan detail tujuan dan instruksi pembeli. Opsi ini muncul di checkout selama nama metode dan tujuan diisi; penjual dapat menghapusnya dari editor.

Checkout menampilkan instruksi transfer manual saja. Website belum mencatat pesanan, mengirim notifikasi ke penjual, memverifikasi pembayaran, atau mengurangi stok. Untuk transaksi sungguhan, konfirmasi ketersediaan dan pembayaran secara manual; integrasi payment gateway diperlukan untuk verifikasi otomatis.

## Menambah produk dan kategori

Gunakan **Tambah produk** untuk menambahkan outfit, lalu pilih kategori yang sudah ada atau buat kategori baru pada **Kategori toko**. Masukkan subkategori baru atau yang sudah ada pada formulir produk. Penambahan kategori tidak mengubah produk dan kategori yang telah tersimpan.

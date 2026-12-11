# Forza Tiket Film — Situs (GitHub Pages) + Panel Admin (Firebase)

Satu proyek berisi dua halaman:

| File | Fungsi |
|---|---|
| `index.html` | Situs publik pemesanan tiket (versi asli kamu, ditambah penyimpanan pesanan ke Firebase) |
| `admin.html` | Panel admin: login, daftar pesanan, tandai lunas/batal, blokir kursi, unduh CSV |
| `config.js` | Pengaturan film, jadwal, paket, nomor WA (dipindah dari `index.html`, dipakai kedua halaman) |
| `firebase-config.js` | Konfigurasi proyek Firebase (kamu isi sendiri) |
| `database.rules.json` | Aturan keamanan Realtime Database |

Alur: pembeli memilih kursi → kursi dikunci di Firebase → detail pesanan tersimpan → pembeli diarahkan ke WhatsApp untuk kirim bukti bayar → admin mengecek dan menandai **Lunas** di panel admin.

## 1. Siapkan Firebase
1. Buka https://console.firebase.google.com → **Add project**.
2. **Build → Realtime Database → Create database**. Pilih lokasi (Singapore), mulai dengan *locked mode*.
3. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
4. Tab **Users → Add user**: isi email dan kata sandi admin. Catat emailnya.
5. **Project settings (roda gigi) → General → Your apps → ikon Web `</>`** → daftarkan app → salin objek `firebaseConfig`.
6. Tempel nilainya ke `firebase-config.js` (`apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId`).

## 2. Pasang aturan keamanan
Realtime Database → tab **Rules** → hapus isinya, tempel seluruh isi `database.rules.json` → **Publish**.

## 3. Jadikan akunmu admin
1. Setelah situs online (langkah 4), buka `admin.html` dan login.
2. Akan muncul halaman "Akun ini belum jadi admin" berisi nama node, contoh `admins/AbC123...`.
3. Di Realtime Database → tab **Data** → tambahkan node tersebut dengan nilai `true`
   (tombol `+` pada root → name: `admins`, lalu di dalamnya `+` → name: UID kamu, value: `true`).
4. Muat ulang `admin.html`.

## 4. Naikkan ke GitHub
1. Buat repositori baru di GitHub (Public, agar GitHub Pages gratis).
2. **Add file → Upload files**: unggah semua file proyek ini (termasuk `.nojekyll`) → Commit.
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save.
4. Tunggu 1–2 menit. Situs: `https://USERNAME.github.io/NAMA-REPO/` dan admin: `https://USERNAME.github.io/NAMA-REPO/admin.html`.
5. Jika login admin menolak domain, tambahkan `USERNAME.github.io` di Firebase → Authentication → Settings → **Authorized domains**.

## Mengubah isi situs
Edit `config.js` (film, jadwal, paket, harga, nomor WA, tanggal tayang). Setelah commit, GitHub Pages memperbarui situs otomatis.

## Catatan keamanan (baca)
- `apiKey` Firebase memang tampil di browser dan bukan rahasia. Yang melindungi data adalah `database.rules.json`: pesanan hanya bisa **dibaca** admin, dan hanya admin yang bisa mengubah status atau menghapus.
- Seperti situs aslinya, pembeli tidak perlu login. Artinya orang iseng secara teknis bisa mengunci kursi atau membuat pesanan palsu. Panel admin memudahkan membersihkannya (Batalkan/Hapus). Untuk perlindungan lebih, aktifkan **Firebase App Check** nanti.
- Kursi yang baru dikunci bisa dilepas publik selama 2 menit pertama (dipakai untuk membatalkan otomatis bila pemesanan gagal di tengah jalan). Setelah itu hanya admin yang bisa melepas.
- Di Authentication → Settings → User actions, kamu boleh mematikan *Enable create (sign-up)* supaya tidak ada akun baru yang bisa dibuat. Akun asing tetap tidak bisa jadi admin.
- Sebelum `firebase-config.js` diisi, situs publik tetap jalan dalam mode lokal lama (kursi hanya tersimpan di perangkat), dan `admin.html` menampilkan pesan belum disiapkan.

## Jika kursi di laptop terisi tetapi di HP masih kosong
Buka bagian **Cek koneksi (untuk panitia)** di bagian bawah situs, tekan **Jalankan tes** di laptop dan di HP, lalu bandingkan: *Versi situs*, *Database*, dan *Kursi terisi di server* harus sama di kedua perangkat. Bila alamat Firebase kosong atau salah satu perangkat memuat versi lama, kursi hanya tersimpan di perangkat itu sendiri. Situs sekarang menolak pesanan selama server kursi belum tersambung supaya hal ini tidak terjadi diam-diam.

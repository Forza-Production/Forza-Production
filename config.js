/* ============ PENGATURAN — ubah di sini ============ */
const CONFIG = {
  film: "Mafia Kawe",
  lokasi: "SMK Multicomp",
  wa: "6283160568669",      // nomor WA panitia (format 62..., tanpa 0 di depan)
  kapasitas: 20,            // slot tiket per sesi (ditampilkan 20/20)
  maxKursi: 6,              // maksimal kursi per pesanan
  tambahanVip: 2000,        // tambahan harga per kursi VIP (D1-D4)
  frekuensi: 987,           // frekuensi walkie-talkie Riko (98.7 MHz) untuk sinopsis
  tayangPerdana: "2026-12-15T10:30:00+07:00",
  modeLokal: false,         // true = izinkan pesanan walau Firebase belum tersambung (TIDAK disarankan: kursi tidak terbagi antar perangkat)
  tayangSelesai: "2026-12-17T15:00:00+07:00",
  sinopsis: "Gimo (20), mahasiswa DKV yang terancam drop out karena kecanduan Free Fire, dikenal sebagai streamer yang jago bicara daripada bermain. Suatu malam, headset-nya mengalami interferensi dan tersambung ke walkie-talkie kelompok kriminal pimpinan Riko. Ocehan Gimo saat bermain game justru dianggap sebagai strategi penyelamatan, tanpa sadar menyeretnya ke dalam dunia kriminal.",

  paket: [
    { id: "hemat",    nama: "Paket Hemat",    harga: 5000,  tiket: 1, isi: "1 Tiket + 1 stiker (bebas pilih)" },
    { id: "kenyang",  nama: "Paket Kenyang",  harga: 10000, tiket: 1, isi: "1 Tiket, kopi Goodday + kebab/cireng isi" },
    { id: "supreme",  nama: "Paket Supreme",  harga: 15000, tiket: 1, isi: "1 Tiket, paket makan + minum, dan official merchandise (ganci/pin, stiker)" },
    { id: "romantis", nama: "Paket Romantis", harga: 18000, coret: 20000, tiket: 2, isi: "2 Tiket, 2 paket makan + minum, 2 official stiker pack" }
  ],

  hari: [
    { id: "sel", nama: "Selasa", tgl: "15 Des 2026", pendek: "15/12", sesi: ["10.30", "11.40", "13.35"] },
    { id: "rab", nama: "Rabu",   tgl: "16 Des 2026", pendek: "16/12", sesi: ["08.35", "10.00", "11.10", "13.00", "14.10"] },
    { id: "kam", nama: "Kamis",  tgl: "17 Des 2026", pendek: "17/12", sesi: ["08.35", "10.00", "11.10", "13.00", "14.10"] }
  ],

  // Kursi yang sudah terjual. Kunci = kode hari + "-" + nomor sesi.
  // Contoh: "sel-1": ["A1", "A2"]  → Selasa Sesi 1, kursi A1 & A2 terisi
  terisi: {},

  // Alamat Firebase otomatis diambil dari firebase-config.js (kosong = kursi hanya tersimpan di perangkat ini).
  firebaseUrl: (window.FIREBASE_CONFIG && /^https:\/\/(?!NAMA-PROYEK)/.test(window.FIREBASE_CONFIG.databaseURL || "")) ? window.FIREBASE_CONFIG.databaseURL : ""
};
/* ==================================================== */

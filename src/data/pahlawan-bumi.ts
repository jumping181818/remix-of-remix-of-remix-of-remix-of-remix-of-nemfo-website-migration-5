import foto from "@/assets/pahlawan-bumi.webp";

export const PAHLAWAN_BUMI = {
  nama: "Pahlawan Bumi",
  foto,
  fotoAlt: "Ilustrasi relawan menanam pohon dan membersihkan bantaran sungai di Garut",
  ringkas: "Jadi bagian dari relawan Raksa Bumi. Rawat alam Garut lewat aksi kecil yang kita lakukan bersama.",
  peran: [
    { judul: "Aksi lapangan", isi: "Ikut menanam, merawat pohon, membersihkan sungai, atau menyisir pantai bersama tim.", ikon: "tanam" },
    { judul: "Pilah & edukasi", isi: "Bantu pemilahan sampah dan ajak warga membangun kebiasaan yang lebih ramah lingkungan.", ikon: "pilah" },
    { judul: "Cerita & dokumentasi", isi: "Abadikan proses kegiatan, tulis cerita lapangan, dan sebarkan semangat merawat Garut.", ikon: "foto" },
  ],
  alur: [
    { judul: "Kenalan dengan tim", isi: "Sampaikan minat, domisili, dan waktu yang kamu punya melalui WhatsApp." },
    { judul: "Temukan aksi yang cocok", isi: "Bicarakan pilihan kegiatan dan peran. Jadwal serta lokasi dikonfirmasi bersama tim." },
    { judul: "Bergerak bersama", isi: "Ikuti pengarahan, siapkan perlengkapan, dan lakukan aksi dengan mengutamakan keselamatan." },
  ],
} as const;
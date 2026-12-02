import { NEMPO_WA_URL } from "@/lib/contact";

export type JenisKegiatanRaksa = "Bersih lingkungan" | "Tanam & rawat" | "Edukasi" | "Event";
export type KegiatanRaksa = {
  id: string; judul: string; jenis: JenisKegiatanRaksa; foto: string;
  ringkas: string; lokasi: string; tanggal: string | null; waktu: string | null;
  bawa: string[];
};

// Proposed activities, not confirmed bookings; dates stay empty until supplied by the owner.
export const JADWAL_RAKSA: KegiatanRaksa[] = [
  { id: "bersih-sungai", judul: "Bergerak untuk sungai bersih", jenis: "Bersih lingkungan", foto: "/media/raksa-bumi/aksi-sungai-bersih.webp", ringkas: "Pungut sampah di bantaran, pilah hasilnya, dan jaga aliran air bersama warga.", lokasi: "Bantaran sungai di Garut · titik kumpul menyusul", tanggal: null, waktu: null, bawa: ["Botol minum isi ulang", "Alas kaki tertutup", "Sarung tangan"] },
  { id: "bersih-pantai", judul: "Sisir pantai, jaga pesisir", jenis: "Bersih lingkungan", foto: "/media/raksa-bumi/aksi-pantai-selatan.webp", ringkas: "Aksi bersih pesisir dan pemilahan sampah bersama relawan serta warga pantai.", lokasi: "Pesisir selatan Garut · lokasi menyusul", tanggal: null, waktu: null, bawa: ["Topi", "Botol minum isi ulang", "Alas kaki yang sesuai"] },
  { id: "tanam-pohon", judul: "Tanam hari ini, rawat bersama", jenis: "Tanam & rawat", foto: "/media/raksa-bumi/aksi-tanam-pohon.webp", ringkas: "Menanam dan merawat bibit dengan arahan tim, sesuai kebutuhan kawasan resapan.", lokasi: "Kawasan hulu Garut · lokasi menyusul", tanggal: null, waktu: null, bawa: ["Pakaian lapangan", "Alas kaki tertutup", "Botol minum isi ulang"] },
  { id: "kelas-pilah", judul: "Kelas pilah sampah warga", jenis: "Edukasi", foto: "/media/raksa-bumi/aksi-sungai-bersih.webp", ringkas: "Kenali sampah organik, bahan daur ulang, dan residu lewat praktik sederhana.", lokasi: "Ruang komunitas di Garut · tempat menyusul", tanggal: null, waktu: null, bawa: ["Catatan kecil", "Botol minum isi ulang"] },
  { id: "temu-relawan", judul: "Temu Pahlawan Bumi", jenis: "Event", foto: "/media/raksa-bumi/aksi-tanam-pohon.webp", ringkas: "Kenalan dengan relawan, berbagi ide, dan menyusun pergerakan lingkungan berikutnya.", lokasi: "Garut · tempat pertemuan menyusul", tanggal: null, waktu: null, bawa: ["Ide kegiatan", "Botol minum isi ulang"] },
];

export const FILTER_JADWAL = ["Semua", "Bersih lingkungan", "Tanam & rawat", "Edukasi", "Event"] as const;
export function filterJadwalRaksa(jenis: (typeof FILTER_JADWAL)[number], cari = "") {
  const kata = cari.trim().toLocaleLowerCase("id-ID");
  return JADWAL_RAKSA.filter((k) => (jenis === "Semua" || k.jenis === jenis) && `${k.judul} ${k.ringkas} ${k.lokasi}`.toLocaleLowerCase("id-ID").includes(kata));
}
export function tanggalKegiatanRaksa(k: KegiatanRaksa) {
  if (!k.tanggal) return "Tanggal menyusul";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(`${k.tanggal}T12:00:00+07:00`));
}
export function jadwalRaksaWaUrl(k: KegiatanRaksa) {
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(`Halo Raksa Bumi, saya ingin mendapat kabar kegiatan ${k.judul}. Mohon informasi tanggal, jam, titik kumpul, dan cara ikut. Terima kasih.`)}`;
}
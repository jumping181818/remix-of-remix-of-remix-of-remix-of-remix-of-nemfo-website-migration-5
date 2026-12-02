import { NEMPO_WA_URL } from "@/lib/contact";

export const SARAN_JENIS_SAMPAH = ["Plastik", "Kertas & kardus", "Logam", "Kaca", "Tekstil", "Karet"] as const;
export type ItemSampah = { jenis: string; berat: string; kondisi: string };
export type PengajuanSampah = { nama: string; lokasi: string; catatan: string; items: ItemSampah[] };

export function totalBeratSampah(items: ItemSampah[]): number {
  return items.reduce((total, item) => {
    const berat = Number(item.berat.replace(",", "."));
    return total + (Number.isFinite(berat) && berat > 0 ? berat : 0);
  }, 0);
}

export function validasiPengajuanSampah(data: PengajuanSampah): string | null {
  if (!data.nama.trim()) return "Isi nama pengaju.";
  if (!data.lokasi.trim()) return "Isi lokasi sampah.";
  if (!data.items.length) return "Tambahkan jenis sampah yang ingin dijual.";
  for (const item of data.items) {
    if (!item.jenis.trim()) return "Isi jenis pada setiap baris sampah.";
    const berat = Number(item.berat.replace(",", "."));
    if (!Number.isFinite(berat) || berat <= 0) return "Perkiraan berat setiap jenis harus lebih dari 0 kg.";
    if (!item.kondisi.trim()) return "Pilih kondisi setiap jenis sampah.";
  }
  return null;
}

export function pengajuanSampahWaUrl(data: PengajuanSampah): string | null {
  if (validasiPengajuanSampah(data)) return null;
  const pesan = [
    "Halo Raksa Bumi Garut, saya ingin mengajukan penjualan sampah.",
    `Nama: ${data.nama.trim()}`,
    `Lokasi: ${data.lokasi.trim()}`,
    "", "Rincian sampah:",
    ...data.items.map((item, i) => `${i + 1}. ${item.jenis.trim()} — ${Number(item.berat.replace(",", "."))} kg — ${item.kondisi}`),
    `Total perkiraan: ${totalBeratSampah(data.items)} kg`,
    ...(data.catatan.trim() ? [`Catatan: ${data.catatan.trim()}`] : []),
    "", "Mohon konfirmasi kelayakan daur ulang, harga, dan pengaturan penyerahannya.",
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(pesan)}`;
}
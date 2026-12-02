export const KATEGORI_SARAN = ["Plastik", "Kertas & kardus", "Logam", "Kaca", "Tekstil", "Karet", "Organik", "Elektronik", "Residu"] as const;
export type SaranSampah = { kategori: string; bisaDidaurUlang: boolean; alasan: string; langkah: string[]; catatan: string };
export const MAKS_FOTO_BYTES = 4 * 1024 * 1024;

export function validasiMintaSaran(input: { deskripsi: string; foto: string | null }): string | null {
  const d = input.deskripsi.trim();
  if (!d && !input.foto) return "Unggah foto atau tulis penjelasan sampahnya.";
  if (d.length > 1000) return "Penjelasan maksimal 1000 karakter.";
  if (input.foto) {
    if (!/^data:image\/(jpeg|png|webp);base64,/.test(input.foto)) return "Foto harus JPG, PNG, atau WebP.";
    if (input.foto.length * 0.75 > MAKS_FOTO_BYTES) return "Ukuran foto maksimal 4 MB.";
  }
  return null;
}

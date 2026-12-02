import { streamResponse, GatewayError, PaymentRequiredError, RateLimitError } from "@lovable.dev/ai-gateway";
import { KATEGORI_SARAN, type SaranSampah } from "@/data/raksa-saran-sampah";

const INSTRUKSI = `Kamu asisten pemilahan sampah Raksa Bumi Garut. Dari foto dan/atau penjelasan warga, tentukan satu kategori dari: ${KATEGORI_SARAN.join(", ")}. Jelaskan singkat alasannya dan beri 2-5 langkah persiapan praktis sebelum diserahkan (bersihkan, keringkan, pisahkan tutup, pipihkan, dll). Jangan menyebut harga atau menjanjikan sampah pasti diterima. Gunakan Bahasa Indonesia sederhana. Jika gambar bukan sampah atau tidak jelas, pilih "Residu", isi catatan dengan permintaan foto/penjelasan lebih jelas.`;

export async function mintaSaranSampah(d: { deskripsi: string; foto: string | null }): Promise<{ saran: SaranSampah | null; error: string | null }> {
  const content: ({ type: "input_text"; text: string } | { type: "input_image"; image_url: string; detail: "auto" })[] = [
    { type: "input_text", text: d.deskripsi.trim() || "Lihat foto sampah ini." },
  ];
  if (d.foto) content.push({ type: "input_image", image_url: d.foto, detail: "auto" });
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      instructions: INSTRUKSI,
      input: [{ role: "user", content }],
      text: { format: { type: "json_schema", name: "saran_sampah", strict: true, schema: {
        type: "object", additionalProperties: false, required: ["kategori", "bisaDidaurUlang", "alasan", "langkah", "catatan"],
        properties: {
          kategori: { type: "string", enum: [...KATEGORI_SARAN] },
          bisaDidaurUlang: { type: "boolean" },
          alasan: { type: "string" },
          langkah: { type: "array", items: { type: "string" } },
          catatan: { type: "string" },
        } } } },
    });
    let teks = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") teks += ev.delta;
    }
    return { saran: JSON.parse(teks) as SaranSampah, error: null };
  } catch (e) {
    console.error("saran sampah gagal", e instanceof GatewayError ? { code: e.code, ids: e.ids } : e);
    if (e instanceof RateLimitError) return { saran: null, error: "Layanan sedang sibuk. Coba lagi beberapa saat lagi." };
    if (e instanceof PaymentRequiredError) return { saran: null, error: "Layanan saran AI sedang tidak tersedia." };
    return { saran: null, error: "Saran belum bisa dibuat. Coba lagi atau isi formulir secara manual." };
  }
}

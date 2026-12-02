import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Camera, Loader2, Plus, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { saranDaurUlang } from "@/lib/raksa-saran.functions";
import { validasiMintaSaran, type SaranSampah } from "@/data/raksa-saran-sampah";

export function SaranAiSampah({ onPakai }: { onPakai: (kategori: string) => void }) {
  const minta = useServerFn(saranDaurUlang);
  const [deskripsi, setDeskripsi] = useState("");
  const [foto, setFoto] = useState<string | null>(null);
  const [memuat, setMemuat] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saran, setSaran] = useState<SaranSampah | null>(null);

  function pilihFoto(file: File | undefined) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => { setFoto(String(r.result)); setSaran(null); };
    r.readAsDataURL(file);
  }
  async function kirim() {
    const err = validasiMintaSaran({ deskripsi, foto });
    setError(err); setSaran(null);
    if (err) return;
    setMemuat(true);
    try {
      const hasil = await minta({ data: { deskripsi, foto } });
      setError(hasil.error); setSaran(hasil.saran);
    } catch { setError("Saran belum bisa dibuat. Coba lagi."); }
    finally { setMemuat(false); }
  }
  return <section aria-labelledby="rb-saran-ai" className="rb-card mb-8 rounded-lg p-5">
    <h2 id="rb-saran-ai" className="na-display flex items-center gap-2 text-lg"><Sparkles className="h-5 w-5" />Tanya kategori sampah</h2>
    <p className="rb-section-muted mt-1 text-xs">Unggah foto atau jelaskan sampahmu. Dapatkan saran kategori daur ulang dan cara menyiapkannya.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
      <label className="rb-sale-label">Penjelasan sampah<textarea rows={2} maxLength={1000} value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} placeholder="Contoh: botol minyak goreng bekas, masih ada sisa minyak" /></label>
      <div className="flex items-end gap-2">
        {foto ? <div className="relative"><img src={foto} alt="Foto sampah" className="h-20 w-20 rounded-md object-cover" /><button type="button" aria-label="Hapus foto" onClick={() => setFoto(null)} className="absolute -right-2 -top-2 rounded-full bg-background p-1 shadow"><X className="h-3 w-3" /></button></div>
        : <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed text-xs"><Camera className="h-5 w-5" />Foto<input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" className="sr-only" aria-label="Unggah foto sampah" onChange={(e) => pilihFoto(e.target.files?.[0])} /></label>}
      </div>
    </div>
    <Button type="button" className="na-btn-primary mt-4 w-full sm:w-auto" disabled={memuat} onClick={kirim}>{memuat ? <><Loader2 className="animate-spin" />Menganalisis…</> : <><Sparkles />Minta saran</>}</Button>
    {error && <p role="alert" className="mt-3 text-sm font-semibold">{error}</p>}
    {saran && <div role="status" className="mt-5 border-t pt-4">
      <p className="rb-section-kicker text-xs">Saran kategori</p>
      <p className="na-display mt-1 text-xl">{saran.kategori}</p>
      <p className="mt-1 text-xs font-semibold">{saran.bisaDidaurUlang ? "Kemungkinan bisa didaur ulang" : "Kemungkinan tidak bisa didaur ulang"}</p>
      <p className="rb-section-muted mt-2 text-sm leading-relaxed">{saran.alasan}</p>
      {saran.langkah.length > 0 && <><p className="mt-4 text-sm font-bold">Langkah persiapan</p><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">{saran.langkah.map((l) => <li key={l}>{l}</li>)}</ol></>}
      {saran.catatan && <p className="rb-section-muted mt-3 text-xs">{saran.catatan}</p>}
      <p className="rb-section-muted mt-3 text-xs">Saran otomatis bisa keliru; tim tetap memeriksa saat penyerahan.</p>
      {saran.bisaDidaurUlang && <Button type="button" variant="outline" className="mt-4" onClick={() => onPakai(saran.kategori)}><Plus />Tambahkan ke formulir</Button>}
    </div>}
  </section>;
}

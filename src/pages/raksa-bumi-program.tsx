import { ArrowLeft, ArrowUpRight, Check, MapPin } from "lucide-react";
import { SEO } from "@/components/seo";
import { Link, useLocation } from "@/lib/wouter";
import { AppShellRaksa } from "@/components/raksa-bumi/app-shell";
import RaksaBumiMenuPage from "@/pages/raksa-bumi-menu";
import { cariHalamanRaksa } from "@/data/raksa-bumi-menu";
import { RAKSA_BUMI, raksaBumiProgramWaUrl } from "@/data/raksa-bumi";
import raksaBumiLogoAsset from "@/assets/raksa-bumi-logo.jpg.asset.json";

export default function RaksaBumiProgramPage() {
  const [lokasi] = useLocation();
  const program = lokasi.split("/")[2] ?? "";
  const p = RAKSA_BUMI.program.find((x) => x.id === program);
  const lain = RAKSA_BUMI.program.filter((x) => x.id !== program);
  if (cariHalamanRaksa(program)) return <RaksaBumiMenuPage key={program} halaman={program} />;

  return (
    <AppShellRaksa>
      <header className="sticky top-0 z-30 border-b backdrop-blur-md" style={{ borderColor: "var(--na-border)", backgroundColor: "color-mix(in oklab, var(--na-bg) 88%, transparent)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/raksa-bumi" className="inline-flex items-center gap-2 text-sm font-bold">
            <ArrowLeft className="h-4 w-4" />
            <img src={raksaBumiLogoAsset.url} alt="" width={28} height={28} className="h-7 w-7 rounded-md object-cover" />
            {RAKSA_BUMI.nama}
          </Link>
        </div>
      </header>

      {!p ? (
        <main className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="na-display text-2xl">Program tidak ditemukan</h1>
          <Link href="/raksa-bumi" className="na-btn-primary mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold">Kembali ke Raksa Bumi</Link>
        </main>
      ) : (
        <main>
          <SEO title={`${p.namaSunda} — Raksa Bumi Garut`} description={p.ringkas} path={`/raksa-bumi/${p.id}`} />
          <section className="relative flex h-[min(62vh,520px)] min-h-[380px] items-end overflow-hidden">
            <img src={p.foto} alt={p.fotoAlt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="na-hero-scrim absolute inset-0" />
            <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
              <p className="na-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--na-warm)" }}>Program {p.nomor}</p>
              <h1 className="na-display mt-2 text-2xl uppercase leading-tight sm:text-3xl" style={{ color: "var(--na-hero-ink)" }}>{p.namaSunda}</h1>
              <p className="mt-2 text-sm font-semibold sm:text-base" style={{ color: "var(--na-hero-muted)" }}>{p.judul}</p>
            </div>
          </section>

          <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--na-accent)" }}>
                <MapPin className="h-4 w-4 shrink-0" /> {p.lokasiGarut}
              </p>
              <p className="mt-4 text-sm leading-relaxed sm:text-base">{p.ringkas}</p>
              <h2 className="na-display mt-8 text-xl">Kegiatan</h2>
              <ul className="mt-3 space-y-2.5">
                {p.kegiatan.map((k) => (
                  <li key={k} className="flex items-start gap-2.5 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--na-accent)" }} />{k}</li>
                ))}
              </ul>
            </div>
            <aside className="h-fit rounded-3xl border p-6" style={{ borderColor: "var(--na-border)" }}>
              <h2 className="na-display text-lg">Ikut atau Jadi Mitra</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--na-muted)" }}>Terbuka untuk relawan, komunitas, sekolah, dan mitra CSR.</p>
              <a href={raksaBumiProgramWaUrl(p.namaSunda)} target="_blank" rel="noopener noreferrer" className="na-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold">
                Hubungi via WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </aside>
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <h2 className="na-display text-xl">Program Lainnya</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {lain.map((x) => (
                <Link key={x.id} href={`/raksa-bumi/${x.id}`} className="rb-menu-card shadow-md" >
                  <img src={x.foto} alt={x.fotoAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="na-hero-scrim absolute inset-0" />
                  <p className="na-display absolute inset-x-0 bottom-0 p-3 text-sm" style={{ color: "var(--na-hero-ink)" }}>{x.namaSunda}</p>
                </Link>
              ))}
            </div>
          </section>
        </main>
      )}
    </AppShellRaksa>
  );
}

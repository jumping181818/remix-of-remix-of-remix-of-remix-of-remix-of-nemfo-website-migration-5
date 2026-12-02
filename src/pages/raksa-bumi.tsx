import { useState } from "react";
import { ArrowUpRight, BookOpen, CalendarDays, Droplets, Footprints, HandHeart, Info, Leaf, Map, MapPin, Recycle, Search, Sparkles, Sprout, Trees, Users, Waves, type LucideIcon } from "lucide-react";
import { SEO } from "@/components/seo";
import { PembukaRaksa } from "@/components/raksa-bumi/pembuka-raksa";
import { AppShellRaksa } from "@/components/raksa-bumi/app-shell";
import { BannerGeserRaksa } from "@/components/raksa-bumi/banner-geser";
import { RAKSA_BUMI, ZONA_FILTER, filterProgramGarut, raksaBumiConsultUrl, type ZonaGarut } from "@/data/raksa-bumi";
import { Link, navigate } from "@/lib/wouter";
import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";

const MENU: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/raksa-bumi/raksa-leuweung", label: "Leuweung", Icon: Trees },
  { href: "/raksa-bumi/raksa-cai", label: "Cai", Icon: Droplets },
  { href: "/raksa-bumi/raksa-basisir", label: "Basisir", Icon: Waves },
  { href: "/raksa-bumi/raksa-runtah", label: "Runtah", Icon: Recycle },
  { href: "/raksa-bumi/jual-sampah", label: "Jual Sampah", Icon: Recycle },
  { href: "/raksa-bumi/jejak-plogging", label: "Plogging", Icon: Footprints },
  { href: "/raksa-bumi/program", label: "Program", Icon: Leaf },
  { href: "/raksa-bumi/peta", label: "Peta", Icon: Map },
  { href: "/raksa-bumi/rancang", label: "Rancang", Icon: Sprout },
  { href: "/raksa-bumi/gabung", label: "Gabung", Icon: HandHeart },
  { href: "/raksa-bumi/tentang", label: "Tentang", Icon: Info },
];

export default function RaksaBumiPage() {
  const [cari, setCari] = useState("");
  const [zona, setZona] = useState<ZonaGarut>("semua");
  const hasil = filterProgramGarut(zona).filter((p) =>
    `${p.namaSunda} ${p.judul} ${p.lokasiGarut}`.toLowerCase().includes(cari.trim().toLowerCase()),
  );

  return (
    <AppShellRaksa>
      <SEO
        title="Raksa Bumi Garut — Program Lingkungan"
        description={RAKSA_BUMI.subjudul}
        keywords="Raksa Bumi Garut, program lingkungan Garut, tanam pohon, bersih sungai, acara minim sampah, kolaborasi CSR"
        path="/raksa-bumi"
      />
      <PembukaRaksa logo={raksaBumiLogo} />

      {/* Kartu sampul bermerek */}
      <section className="relative -mx-3.5 -mt-3 overflow-hidden rounded-b-[2rem] shadow-xl sm:-mx-6 lg:-mx-10 lg:-mt-5">
        <img src={RAKSA_BUMI.heroFoto} alt={RAKSA_BUMI.heroAlt} className="h-[clamp(14rem,40vw,26rem)] w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in oklab, var(--na-forest) 70%, transparent), transparent 55%)" }} />
        <div className="absolute left-4 top-4 flex items-center gap-2.5">
          <img src={raksaBumiLogo} alt="Logo Raksa Bumi Garut" width={56} height={56} className="h-14 w-14 rounded-2xl object-cover shadow-lg" />
          <div style={{ color: "var(--na-hero-ink)" }}>
            <h1 className="na-display text-[1.35rem] leading-none">Raksa Bumi</h1>
            <p className="na-mono mt-1 text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--na-warm)" }}>Garut</p>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6" style={{ background: "linear-gradient(0deg, color-mix(in oklab, var(--na-forest) 88%, transparent), transparent)" }}>
          <p className="na-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: "var(--na-warm)" }}>{RAKSA_BUMI.eyebrow}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/raksa-bumi/program" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold" style={{ background: "var(--na-warm)", color: "var(--na-forest)" }}>Mulai aksi <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            <Link href="/raksa-bumi/jual-sampah" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold" style={{ borderColor: "var(--na-warm)", color: "var(--na-hero-ink)" }}><Recycle className="h-3.5 w-3.5" />Jual sampah</Link>
          </div>
        </div>
      </section>

      <div>
      {/* Pencarian */}
      <label className="rb-search mt-4 flex items-center gap-3 rounded-2xl px-4 py-3">
        <Search className="h-5 w-5 shrink-0" style={{ color: "var(--na-warm)" }} />
        <span className="sr-only">Cari program</span>
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") document.getElementById("program-slider")?.scrollIntoView({ behavior: "smooth" }); }}
          placeholder="Cari program, lokasi, atau aksi"
          className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:opacity-75"
          style={{ color: "var(--na-forest-ink)" }}
        />
      </label>

      {/* Kartu relawan */}
      <section className="rb-card mt-4 rounded-3xl p-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="rb-ikon-bulat"><Users className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-muted)" }}>Raksa Bumi Relawan</p>
              <p className="truncate text-sm font-bold">Gerakan Warga Garut</p>
            </div>
          </div>
          <div className="rb-poin rounded-2xl px-3 py-2 text-right">
            <p className="na-mono text-[9px] uppercase" style={{ color: "var(--na-accent)" }}>Program aktif</p>
            <p className="na-display text-xl leading-none">{RAKSA_BUMI.program.length}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl border p-3" style={{ borderColor: "var(--na-border)" }}>
          <span className="rb-ikon-bulat"><MapPin className="h-4 w-4" /></span>
          <div className="min-w-0">
            <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-muted)" }}>Wilayah aksi</p>
            <p className="truncate text-sm font-bold">Hulu · Sungai · Pesisir Selatan</p>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter wilayah">
          {ZONA_FILTER.map((z) => (
            <button key={z.id} type="button" role="tab" aria-selected={zona === z.id} data-aktif={zona === z.id} onClick={() => setZona(z.id)} className="na-pill shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold">
              {z.label}
            </button>
          ))}
        </div>
      </section>
      </div>

      {/* Banner geser */}
      <div className="mt-4">
        <BannerGeserRaksa logo={raksaBumiLogo} />
      </div>

      {/* Menu grid */}
      <nav aria-label="Menu program" className="mt-6 grid grid-cols-6 gap-x-1 gap-y-4 sm:gap-x-2">
        {MENU.map(({ href, label, Icon }) => (
          <Link key={href} href={href} className="rb-menu-ikon flex flex-col items-center gap-1.5 text-center">
            <span className="rb-menu-tile"><Icon className="h-6 w-6" /></span>
            <span className="text-[11px] font-bold leading-tight">{label}</span>
          </Link>
        ))}
      </nav>

      {/* Sorotan Jual Sampah + AI */}
      <Link href="/raksa-bumi/jual-sampah" className="rb-card mt-7 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl p-4">
        <span className="rb-ikon-bulat"><Sparkles className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="na-mono block text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>Baru · Jual Sampah</span>
          <span className="block text-sm font-bold">Foto sampahmu, kami bantu pilah</span>
          <span className="block text-xs" style={{ color: "var(--na-muted)" }}>Saran kategori daur ulang & cara menyiapkannya</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: "var(--na-accent)" }} />
      </Link>

      {/* Bentang hulu ke hilir */}
      <section className="mt-7">
        <div className="flex items-end justify-between px-1">
          <h2 className="na-display text-lg">Dari hulu sampai hilir</h2>
          <Link href="/raksa-bumi/peta" className="text-xs font-bold" style={{ color: "var(--na-accent)" }}>Buka peta</Link>
        </div>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RAKSA_BUMI.bentang.map((b, i) => (
            <li key={b.id} className="rb-card relative rounded-2xl p-4">
              <span className="na-display absolute right-4 top-3 text-2xl opacity-20">0{i + 1}</span>
              <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>{b.ketinggian} · {b.wilayah}</p>
              <p className="mt-1 text-sm font-bold">{b.judul}</p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>{b.aksi}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Kartu cerita */}
      <section className="rb-cerita relative mt-7 overflow-hidden rounded-3xl p-5">
        <img src="/media/raksa-bumi/aksi-sungai-bersih.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="relative">
          <span className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ borderColor: "var(--na-warm)", color: "var(--na-warm)" }}>Asal Gerakan</span>
          <p className="na-mono mt-10 text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--na-forest-muted)" }}>Cerita dari lereng Garut</p>
          <h2 className="na-display mt-1 text-[clamp(1.3rem,5vw,1.6rem)] leading-tight" style={{ color: "var(--na-forest-ink)" }}>“{RAKSA_BUMI.semboyan}”</h2>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--na-forest-muted)" }}>{RAKSA_BUMI.subjudul}</p>
          <Link href="/raksa-bumi/tentang" className="mt-4 inline-flex items-center gap-1 text-xs font-bold" style={{ color: "var(--na-warm)" }}>
            Kenali Raksa Bumi <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Kartu ajakan ganda (seperti kupon) */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:gap-4">
        <a href={raksaBumiConsultUrl()} target="_blank" rel="noopener noreferrer" className="rb-kupon rb-kupon-a rounded-2xl p-4">
          <p className="na-mono text-[9px] uppercase tracking-[0.15em] opacity-80">Relawan</p>
          <p className="na-display mt-1 text-2xl leading-none" style={{ color: "var(--na-warm)" }}>Ikut</p>
          <p className="mt-1 text-xs font-bold">Turun langsung</p>
          <p className="text-[10px] opacity-75">Daftar via WhatsApp</p>
        </a>
        <Link href="/raksa-bumi/gabung" className="rb-kupon rb-kupon-b rounded-2xl p-4">
          <p className="na-mono text-[9px] uppercase tracking-[0.15em] opacity-80">Mitra & CSR</p>
          <p className="na-display mt-1 text-2xl leading-none" style={{ color: "var(--na-warm)" }}>Kolab</p>
          <p className="mt-1 text-xs font-bold">Program bersama</p>
          <p className="text-[10px] opacity-75">Lihat jalur kerja sama</p>
        </Link>
      </div>

      {/* Geser program */}
      <section id="program-slider" className="mt-8">
        <div className="flex items-end justify-between px-1">
          <h2 className="na-display text-lg">Untuk aksi pertamamu</h2>
          <Link href="/raksa-bumi/program" className="text-xs font-bold" style={{ color: "var(--na-accent)" }}>Lihat semua</Link>
        </div>
        {hasil.length === 0 ? (
          <p className="mt-4 rounded-2xl border p-5 text-center text-sm" style={{ borderColor: "var(--na-border)", color: "var(--na-muted)" }}>Tidak ada program yang cocok.</p>
        ) : (
          <div className="-mx-3.5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-3 sm:-mx-6 sm:px-6 lg:-mx-10 lg:gap-4 lg:px-10">
            {hasil.map((p) => (
              <button key={p.id} type="button" onClick={() => navigate(`/raksa-bumi/${p.id}`)} className="rb-card w-[72%] shrink-0 snap-center sm:w-[44%] lg:w-[31%] xl:w-[23%] overflow-hidden rounded-3xl text-left">
                <img src={p.foto} alt={p.fotoAlt} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>{p.nomor} · {p.lokasiGarut}</p>
                  <p className="na-display mt-1 text-base">{p.namaSunda}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs" style={{ color: "var(--na-muted)" }}>{p.judul}</p>
                  <span className="na-btn-primary mt-3 flex w-full justify-center rounded-full py-2.5 text-xs font-bold">Lihat Program</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="rb-card mt-6 flex items-center gap-3 rounded-3xl p-4">
        <span className="rb-ikon-bulat"><CalendarDays className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Rancang aksi untuk timmu</p>
          <p className="text-xs" style={{ color: "var(--na-muted)" }}>Pilih program dan jumlah peserta.</p>
        </div>
        <Link href="/raksa-bumi/rancang" className="na-btn-primary shrink-0 rounded-full px-4 py-2 text-xs font-bold">Mulai</Link>
      </section>

      <p className="mt-8 flex items-center justify-center gap-1.5 text-[11px]" style={{ color: "var(--na-muted)" }}>
        <BookOpen className="h-3.5 w-3.5" /> {RAKSA_BUMI.nama} · <Link href="/program" className="font-bold underline">Program Nempo × Kala Muda</Link>
      </p>
    </AppShellRaksa>
  );
}

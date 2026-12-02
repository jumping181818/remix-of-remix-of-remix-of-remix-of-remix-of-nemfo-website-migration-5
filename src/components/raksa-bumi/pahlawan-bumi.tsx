import { ArrowUpRight, Camera, Check, HandHeart, Recycle, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { PAHLAWAN_BUMI as P } from "@/data/pahlawan-bumi";
import { raksaBumiProgramWaUrl } from "@/data/raksa-bumi";
import logo from "@/assets/raksa-bumi-logo.jpg";

export function KartuPahlawanBumi() {
  return <article data-no-deer className="rb-volunteer-card overflow-hidden rounded-lg">
    <Link href="/raksa-bumi/pahlawan-bumi" className="group block" aria-label="Kenali Pahlawan Bumi, relawan Raksa Bumi">
      <div className="relative overflow-hidden">
        <img src={P.foto} alt={P.fotoAlt} width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025] sm:aspect-[2/1]" />
        <span className="rb-volunteer-badge absolute left-4 top-4 flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold"><img src={logo} alt="" width={28} height={28} className="rounded-sm" />Raksa Bumi Garut</span>
      </div>
      <div className="flex items-center gap-4 p-5 sm:p-6">
        <div className="min-w-0 flex-1"><p className="rb-section-kicker flex items-center gap-1.5"><HandHeart className="h-4 w-4" />Gerakan relawan</p><h2 className="mt-2 text-2xl font-bold">{P.nama}</h2><p className="rb-section-muted mt-2 max-w-2xl text-sm leading-relaxed">{P.ringkas}</p><span className="rb-section-kicker mt-4 inline-flex items-center gap-2">Kenali & ikut bergerak<ArrowUpRight className="h-4 w-4" /></span></div>
        <span className="rb-ikon-bulat hidden sm:grid"><HandHeart className="h-5 w-5" /></span>
      </div>
    </Link>
  </article>;
}

export function PahlawanBumi() {
  return <main data-no-deer>
    <section className="rb-volunteer-cover relative -mx-3.5 overflow-hidden sm:-mx-6 lg:-mx-10">
      <img src={P.foto} alt={P.fotoAlt} width={1536} height={1024} className="h-[420px] w-full object-cover sm:h-[480px]" />
      <div className="na-hero-scrim absolute inset-0" />
      <div className="rb-volunteer-cover-copy absolute inset-x-0 bottom-0 mx-auto max-w-6xl p-6 sm:p-10">
        <p className="rb-volunteer-cover-label flex items-center gap-2 text-sm font-semibold"><HandHeart className="h-4 w-4" />Relawan Raksa Bumi Garut</p>
        <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-4xl">Alam terjaga.<br />Karena kita bergerak bersama.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed">{P.ringkas}</p>
        <Button asChild className="na-btn-primary mt-5"><a href={raksaBumiProgramWaUrl(P.nama)} target="_blank" rel="noopener noreferrer">Saya ingin jadi relawan<ArrowUpRight /></a></Button>
      </div>
    </section>
    <section className="mx-auto max-w-6xl py-10">
      <p className="rb-section-kicker">Bukan harus hebat. Cukup mau terlibat.</p><h2 className="mt-2 text-xl font-bold sm:text-2xl">Ada tempat untuk kontribusimu</h2>
      <p className="rb-section-muted mt-3 max-w-2xl text-sm leading-relaxed">Pahlawan Bumi adalah ruang relawan Raksa Bumi untuk warga yang ingin ikut merawat lingkungan. Pilih kontribusi sesuai minatmu, lalu bicarakan kebutuhan kegiatan dengan tim.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{P.peran.map((p) => {
        const Icon = p.ikon === "tanam" ? Sprout : p.ikon === "pilah" ? Recycle : Camera;
        return <article key={p.judul} className="rb-card rounded-lg p-5"><span className="rb-ikon-bulat"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-base font-bold">{p.judul}</h3><p className="rb-section-muted mt-2 text-sm leading-relaxed">{p.isi}</p></article>;
      })}</div>
    </section>
    <section className="rb-volunteer-band -mx-3.5 px-3.5 py-9 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
      <div><p className="rb-section-kicker">Langkah pertama</p><h2 className="mt-2 text-xl font-bold">Dari niat baik, jadi aksi nyata</h2><div className="mt-5 space-y-5">{P.alur.map((a) => <div key={a.judul} className="flex gap-3"><Check className="rb-section-kicker mt-1 h-4 w-4 shrink-0" /><div><h3 className="text-sm font-bold">{a.judul}</h3><p className="rb-section-muted mt-1 text-sm leading-relaxed">{a.isi}</p></div></div>)}</div></div>
      <div><h2 className="text-xl font-bold">Datang dengan semangat, pulang dengan cerita</h2><p className="rb-section-muted mt-3 text-sm leading-relaxed">Kenali teman baru, belajar dari lapangan, dan lihat langsung bagaimana aksi bersama membuat lingkungan lebih terawat.</p><h3 className="mt-5 text-sm font-bold">Sebelum turun ke lapangan</h3><ul className="rb-section-muted mt-3 space-y-2 text-sm"><li>Bawa botol minum isi ulang dan perlengkapan pribadi.</li><li>Gunakan pakaian serta alas kaki yang sesuai medan.</li><li>Ikuti arahan koordinator dan jaga keselamatan bersama.</li></ul><p className="rb-section-muted mt-4 text-xs leading-relaxed">Perlengkapan khusus, titik kumpul, dan jadwal mengikuti konfirmasi kegiatan dari tim.</p></div>
    </div></section>
    <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 py-9 sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold">Siap jadi Pahlawan Bumi?</h2><p className="rb-section-muted mt-2 text-sm">Kenalan dulu. Kita cari aksi yang cocok untukmu.</p></div><Button asChild className="na-btn-primary"><a href={raksaBumiProgramWaUrl(P.nama)} target="_blank" rel="noopener noreferrer">Gabung lewat WhatsApp<ArrowUpRight /></a></Button></section>
  </main>;
}
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { halamanMenuRaksa } from "@/data/raksa-menu-pages";

type MenuItem = { href: string; label: string; Icon: LucideIcon };

export function MenuPaginatedRaksa({ items }: { items: MenuItem[] }) {
  const pages = halamanMenuRaksa(items);
  const [aktif, setAktif] = useState(0);
  const strip = useRef<HTMLDivElement>(null);

  function buka(index: number) {
    const el = strip.current;
    if (!el || index < 0 || index >= pages.length) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <nav data-no-deer aria-label="Menu program" className="mt-6">
    <div ref={strip} className="rb-menu-pages flex snap-x snap-mandatory overflow-x-auto" onScroll={(e) => {
      const el = e.currentTarget;
      if (el.clientWidth) setAktif(Math.round(el.scrollLeft / el.clientWidth));
    }}>
      {pages.map((page, i) => <div key={i} role="group" aria-label={`Halaman menu ${i + 1}`} className="grid h-44 w-full shrink-0 snap-start grid-cols-5 grid-rows-2 gap-x-1 gap-y-3 py-1 sm:gap-x-2">
        {page.map(({ href, label, Icon }) => <Link key={href} href={href} tabIndex={aktif === i ? 0 : -1} className="rb-menu-ikon flex min-w-0 flex-col items-center gap-1.5 text-center">
          <span className="rb-menu-tile shrink-0"><Icon className="h-6 w-6" /></span>
          <span className="w-full break-words text-[11px] font-bold leading-tight">{label}</span>
        </Link>)}
      </div>)}
    </div>
    {pages.length > 1 && <div className="mt-2 flex items-center justify-center gap-2">
      <Button variant="ghost" size="icon" className="rb-section-kicker h-8 w-8" disabled={aktif === 0} aria-label="Menu sebelumnya" title="Menu sebelumnya" onClick={() => buka(aktif - 1)}><ChevronLeft className="h-4 w-4" /></Button>
      {pages.map((_, i) => <Button key={i} variant="ghost" size="icon" className="h-8 w-8" aria-label={`Buka halaman menu ${i + 1}`} aria-pressed={aktif === i} onClick={() => buka(i)}><span className="rb-menu-dot" data-aktif={aktif === i} /></Button>)}
      <Button variant="ghost" size="icon" className="rb-section-kicker h-8 w-8" disabled={aktif === pages.length - 1} aria-label="Menu berikutnya" title="Menu berikutnya" onClick={() => buka(aktif + 1)}><ChevronRight className="h-4 w-4" /></Button>
    </div>}
  </nav>;
}
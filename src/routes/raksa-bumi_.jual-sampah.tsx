import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_MENU_HALAMAN } from "@/data/raksa-bumi-menu";

const info = RAKSA_MENU_HALAMAN["jual-sampah"];
export const Route = createFileRoute("/raksa-bumi_/jual-sampah")({
  head: () => ({ meta: [
    { title: `${info.judul} — Raksa Bumi Garut` },
    { name: "description", content: info.deskripsi },
    { property: "og:title", content: `${info.judul} — Raksa Bumi Garut` },
    { property: "og:description", content: info.deskripsi },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
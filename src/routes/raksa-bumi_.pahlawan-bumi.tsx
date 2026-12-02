import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_MENU_HALAMAN } from "@/data/raksa-bumi-menu";

const info = RAKSA_MENU_HALAMAN["pahlawan-bumi"];
export const Route = createFileRoute("/raksa-bumi_/pahlawan-bumi")({
  head: () => ({ meta: [
    { title: `${info.judul} — Relawan Raksa Bumi Garut` },
    { name: "description", content: info.deskripsi },
    { property: "og:title", content: `${info.judul} — Relawan Raksa Bumi Garut` },
    { property: "og:description", content: info.deskripsi },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
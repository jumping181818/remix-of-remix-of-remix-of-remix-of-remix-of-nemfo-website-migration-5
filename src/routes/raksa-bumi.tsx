import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/raksa-bumi")({
  head: () => ({
    meta: [
      { title: "Raksa Bumi Garut — Program Lingkungan" },
      {
        name: "description",
        content:
          "Gerakan pelestarian lingkungan Raksa Bumi Garut: penanaman pohon, bersih sungai, acara minim sampah, dan kolaborasi CSR bersama komunitas.",
      },
      { property: "og:title", content: "Raksa Bumi Garut — Program Lingkungan" },
      {
        property: "og:description",
        content:
          "Program lingkungan di Garut untuk aksi tanam pohon, bersih sungai, acara minim sampah, dan edukasi ruang hijau.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
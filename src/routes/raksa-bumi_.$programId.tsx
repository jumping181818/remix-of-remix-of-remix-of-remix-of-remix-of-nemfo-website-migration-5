import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_BUMI } from "@/data/raksa-bumi";

export const Route = createFileRoute("/raksa-bumi_/$programId")({
  head: ({ params }) => {
    const p = RAKSA_BUMI.program.find((x) => x.id === params.programId);
    const title = p ? `${p.namaSunda} — Raksa Bumi Garut` : "Program — Raksa Bumi Garut";
    return {
      meta: [
        { title },
        { name: "description", content: p?.ringkas ?? "Program lingkungan Raksa Bumi Garut." },
        { property: "og:title", content: title },
        { property: "og:description", content: p?.ringkas ?? "Program lingkungan Raksa Bumi Garut." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: NempoShell,
});

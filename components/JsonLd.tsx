import { jsonLd } from "@/lib/seo";

export function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      // Built from our own content files, with "<" escaped.
      dangerouslySetInnerHTML={{ __html: jsonLd(graph) }}
    />
  );
}

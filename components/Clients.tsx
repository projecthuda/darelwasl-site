import type { Client } from "@/content/types";
import { asset } from "@/lib/deploy";

/** The proof strip: how many clients, then their logos, each in its own cell and in its own colours. */
export function ClientStrip({ count, items }: { count: string; items: Client[] }) {
  return (
    <section className="clients" aria-labelledby="clients-h">
      <div className="wrap">
        <div className="clients__grid">
          <h2 id="clients-h" className="clients__count">
            <strong>{count}</strong> clients
            <span>These are some of them</span>
          </h2>
          <ul>
            {items.map((c) => (
              <li key={c.name}>
                <img
                  src={asset(`/clients/${c.file}`)}
                  alt={c.name}
                  width={c.width}
                  height={c.height}
                  decoding="async"
                  style={{ "--k": c.scale ?? 1 } as React.CSSProperties}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

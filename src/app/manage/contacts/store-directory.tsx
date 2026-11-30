"use client";

import { useMemo, useState } from "react";
import type { Store } from "@/content/intranet";

export function StoreDirectory({ stores }: { stores: Store[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.number.includes(q) ||
        s.phone.replace(/\D/g, "").includes(q.replace(/\D/g, "") || "\u0000"),
    );
  }, [query, stores]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="display text-2xl">Store directory</h2>
        <div className="w-full sm:w-72">
          <label htmlFor="store-search" className="sr-only">
            Search stores
          </label>
          <input
            id="store-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or store number…"
            className="w-full rounded-full border px-4 py-2.5 text-sm outline-none"
            style={{
              backgroundColor: "var(--bg-elev)",
              borderColor: "var(--line)",
              color: "var(--fg)",
            }}
          />
        </div>
      </div>

      <p className="mt-3 text-sm muted" aria-live="polite">
        {filtered.length} of {stores.length} stores
      </p>

      <ul
        className="mt-6 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3"
        style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-elev)" }}
      >
        {filtered.map((store) => (
          <li
            key={store.number}
            className="p-4 outline-1"
            style={{ backgroundColor: "var(--bg-elev)", outlineColor: "var(--line)" }}
          >
            <p className="text-xs font-semibold tracking-wider muted">#{store.number}</p>
            <p className="mt-1 text-sm font-semibold">{store.name}</p>
            <a
              href={`tel:${store.phone.replace(/\D/g, "")}`}
              className="mt-1 inline-block text-sm"
              style={{ color: "var(--accent)" }}
            >
              {store.phone}
            </a>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="mt-6 text-sm muted">No stores match &ldquo;{query}&rdquo;.</p>
      ) : null}
    </div>
  );
}

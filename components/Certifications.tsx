"use client";

import { useState } from "react";
import { FiAward, FiBookOpen, FiExternalLink } from "react-icons/fi";
import Card from "./Card";

type Kind = "Certification" | "Training";

type Item = {
  kind: Kind;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  link?: string; // credential or verification URL, optional
};

// Newest first. Replace the placeholders below with your real entries.
const items: Item[] = [
  {
    kind: "Certification",
    title: "REPLACE: Certification name",
    issuer: "REPLACE: Issuing organization",
    date: "2026",
    description: "REPLACE: One line on what it covers.",
    link: "",
  },
  {
    kind: "Training",
    title: "REPLACE: Training name",
    issuer: "REPLACE: Institute or platform",
    date: "2025",
    description: "REPLACE: One line on what you learned or built.",
  },
];

const filters: ("All" | Kind)[] = ["All", "Certification", "Training"];

export default function Certifications() {
  const [filter, setFilter] = useState<"All" | Kind>("All");

  const visible = items.filter((item) => filter === "All" || item.kind === filter);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-2 md:px-6">
      <Card id="certifications" className="scroll-mt-28 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted">
              <span className="text-accent">07</span> / Trainings &amp; certifications
            </p>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              Always <span className="text-muted">learning.</span>
            </h2>
          </div>

          <div className="flex gap-2" role="group" aria-label="Filter by type">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                  filter === f
                    ? "border-text bg-text text-surface"
                    : "border-border text-muted hover:text-text"
                }`}
              >
                {f === "All" ? "All" : `${f}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const Icon = item.kind === "Certification" ? FiAward : FiBookOpen;
            return (
              <li
                key={`${item.title}-${item.date}`}
                className="flex flex-col rounded-xl border border-border p-5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-muted">
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.issuer}</p>

                {item.description && (
                  <p className="mt-3 text-sm text-muted">{item.description}</p>
                )}

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 self-start border-b border-text pb-0.5 text-sm font-medium"
                  >
                    View credential
                    <FiExternalLink aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
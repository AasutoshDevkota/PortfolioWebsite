"use client";

import { useState } from "react";
import Card from "./Card";

type Entry = {
  year: string;
  range: string;
  title: string;
  org: string;
  bullets: string[];
};

// Newest first. If you edited your own entries, paste them in here.
const entries: Entry[] = [
  {
    year: "2026",
    range: "2026 – PRESENT",
    title: "Founder",
    org: "ByteRift Technologies",
    bullets: [
      "Founded ByteRift Technologies, a software development platform.",
    ],
  },
  {
    year: "2026",
    range: "APR 2026 – PRESENT",
    title: "Independent Freelancer",
    org: "Remote",
    bullets: [
      "Websites, apps and interfaces carried from first sketch to launch.",
      "Working directly with clients, wherever they are.",
    ],
  },
  {
    year: "2026",
    range: "2026 – PRESENT",
    title: "BSc CSIT",
    org: "Tribhuvan University",
    bullets: [
      "Pursuing a Bachelor's degree in Computer Science and Information Technology.",
    ],
  },
  {
    year: "2024",
    range: "2023 – 2024",
    title: "Faculty of Science",
    org: "National School of Sciences, NIST",
    bullets: [
      "Enrolled in National School of Sciences for Secondary Education in Faculty of Science.",
      "Secured 3.47 GPA out of 4.",
    ],
  },
  {
    year: "2022",
    range: "2010 – 2022",
    title: "School Level Education",
    org: "New Horizon Academy",
    bullets: ["Completed school level education."],
  },
];

export default function Qualification() {
  const [active, setActive] = useState(0);
  const current = entries[active];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-2 md:px-6">
      <Card id="works" className="scroll-mt-28 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
            <span className="text-accent"></span>  Qualification &amp; works
          </p>
          <a
            href="/resume.pdf"
            download
            className="mr-6 border-b border-text pb-0.5 text-sm font-medium"
          >
            Download résumé ↓
          </a>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          {/* Left: heading and year */}
          <div>
            <h2 className="text-3xl font-bold leading-[1.05] tracking-tighter md:text-4xl">
              Let&apos;s go back in <span className="text-muted">time.</span>
            </h2>

            <div
              className="mt-4 flex text-[6rem] font-bold leading-none tracking-tighter md:text-[8rem]"
              aria-live="polite"
            >
              {current.year.split("").map((digit, i) => (
                <span key={`${i}-${digit}`} className="digit-in inline-block">
                  {digit}
                </span>
              ))}
            </div>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
              {current.range}
            </p>
          </div>

          {/* Right: compact timeline */}
          <ol className="relative border-l border-border pl-6">
            {entries.map((entry, i) => {
              const isActive = i === active;
              return (
                <li
                  key={`${entry.title}-${i}`}
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`relative cursor-pointer py-4 outline-none transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-50 hover:opacity-100"
                  }`}
                >
                  <span
                    className={`absolute -left-[31px] top-[26px] h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                      isActive ? "border-accent bg-accent" : "border-text bg-surface"
                    }`}
                  />

                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {entry.range}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight">
                    {entry.title}
                    <span className="font-normal text-muted"> · {entry.org}</span>
                  </h3>

                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </Card>
    </div>
  );
}
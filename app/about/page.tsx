import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Aasutosh Devkota",
  description:
    "Aasutosh Devkota is a freelance full-stack developer from Nepal, founder of ByteRift Technologies, and a BSc CSIT student at Tribhuvan University.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-4xl font-bold tracking-tighter md:text-5xl">
        Aasutosh Devkota
      </h1>
      <p className="mt-2 text-muted">
        Freelance full-stack developer and designer, Nepal
      </p>

      <div className="mt-8 space-y-5 text-base leading-relaxed">
        <p>
          Aasutosh Devkota is a freelance full-stack developer and designer
          from Nepal. He builds websites, apps and interfaces with Next.js and
          React, working with clients in Kathmandu and remotely.
        </p>
        <p>
          He is the founder of ByteRift Technologies, a software development
          platform, and has worked as an independent freelancer since April
          2026.
        </p>
        <p>
          He is pursuing a BSc in Computer Science and Information Technology
          (CSIT) at Tribhuvan University. Before that he studied in the Faculty
          of Science at National School of Sciences (NIST), finishing with a
          3.47 GPA out of 4, and completed school-level education at New
          Horizon Academy.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">
        Selected projects
      </h2>
      <ul className="mt-4 space-y-3">
        <li>
          <strong>Saipal Real Estate:</strong> a real estate platform for
          Nepal&apos;s property market (Next.js, Supabase).
        </li>
        <li>
          <strong>HamroDeal:</strong> a scrap pickup app connecting customers
          with local hawkers (Next.js, Supabase).
        </li>
        <li>
          <strong>Hamro Recondition:</strong> a second-hand marketplace for
          two-wheelers in Nepal (Next.js, Supabase).
        </li>
      </ul>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Elsewhere</h2>
      <ul className="mt-4 space-y-2">
        <li>
          <a
            href="https://github.com/AasutoshDevkota"
            className="border-b border-text"
          >
            GitHub
          </a>
        </li>
      </ul>
    </main>
  );
}
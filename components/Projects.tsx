"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import Card from "./Card";

type Project = {
  slug: string;
  name: string;
  description: string;
  role: string;
  year: string;
  stack: string;
  image: string;
  alt: string;
};

// Later this array will come from Supabase instead
const projects: Project[] = [
  {
    slug: "saipal-real-estate",
    name: "Saipal Real Estate",
    description: "A modern real estate platform for Nepal’s property market.",
    role: "Design & Development",
    year: "2026",
    stack: "Next.js, Supabase",
    image: "/Saipal.png",
    alt: "Saipal Real Estate website showing a modern house and a property search",
  },
  {
    slug: "hamrodeal",
    name: "HamroDeal",
    description: "A scrap pickup app connecting customers with local hawkers.",
    role: "Design & Development",
    year: "2026",
    stack: "Next.js, Supabase",
    image: "/hamrodeal.png",
    alt: "HawkerDai app showing a list of nearby hawkers on a phone",
  },
  {
    slug: "hamro-reocondition",
    name: "Hamro Recondition",
    description: "A Second Hand marketplace for two-wheelers in Nepal.",
    role: "Design & Development",
    year: "2026",
    stack: "Next.js, Supabase",
    image: "/hamrorecondition.png",
    alt: "Hamro Recondition",
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-2 md:px-6">
      <Card id="projects" className="scroll-mt-28 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              Work that <span className="text-muted">ships.</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 border-b border-text pb-0.5 text-sm font-medium"
          >
            All projects
            <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Expanding row */}
        <div className="mt-6 flex flex-col gap-3 lg:h-[26rem] lg:flex-row">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              data-active={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group/panel relative h-72 overflow-hidden rounded-xl border border-border transition-[flex-grow] duration-500 ease-out lg:h-auto lg:flex-1 lg:data-[active=true]:flex-[3.4]"
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-all duration-700 lg:brightness-[0.65] lg:group-data-[active=true]/panel:scale-105 lg:group-data-[active=true]/panel:brightness-100"
              />

              {/* Dark gradient so white text stays readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-white/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-transform duration-300 group-hover/panel:-translate-y-0.5 group-hover/panel:translate-x-0.5">
                    <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>

                {/* min-w keeps the text from re-wrapping while the panel resizes */}
                <div className="lg:min-w-[20rem]">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {project.name}
                  </h3>

                  <div className="mt-2 space-y-3 transition-all duration-500 lg:translate-y-2 lg:opacity-0 lg:group-data-[active=true]/panel:translate-y-0 lg:group-data-[active=true]/panel:opacity-100">
                    <p className="max-w-sm text-sm text-white/80">
                      {project.description}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">
                      {project.role} · {project.year} · {project.stack}
                    </p>
                    <span className="inline-flex items-center gap-2 border-b border-white pb-0.5 text-sm font-medium">
                      View case study
                      <FiArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
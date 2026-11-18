"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Works", href: "#works" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const fadeMask = "linear-gradient(to bottom, black 35%, transparent 100%)";

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Outside blur: full-width band behind the navbar, fades out downward */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-36 backdrop-blur-xl transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
      />

      <header className="fixed inset-x-0 top-4 z-50 px-4 md:px-6">
        <div
          className={`mx-auto grid h-[72px] max-w-6xl grid-cols-[1fr_auto_1fr] items-center rounded-full border border-border bg-surface px-8 transition-shadow duration-300 ${
            scrolled
              ? "shadow-[0_10px_40px_rgba(0,0,0,0.10)]"
              : "shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
          }`}
        >
          {/* Left: wordmark */}
          <a href="#home" className="text-xl font-extrabold tracking-tight">
            aasutosh<span className="text-accent">.</span>
          </a>

          {/* Center: links */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-9 text-[15px] font-medium">
              {links.map((link) => {
                const isActive = active === link.href;
                return (
                  <li key={link.href} className="relative">
                    <a
                      href={link.href}
                      onClick={() => setActive(link.href)}
                      className={`transition-colors ${
                        isActive ? "text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      {link.label}
                    </a>
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-accent" />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: CTA */}
          <div className="col-start-3 flex items-center justify-end">
            <a
              href="#contact"
              className="whitespace-nowrap rounded-full bg-text px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-80"
            >
              Work with me
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
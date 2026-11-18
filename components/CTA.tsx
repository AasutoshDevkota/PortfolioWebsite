import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="px-4 py-12 md:px-6 lg:py-20">
      <div className="relative mx-auto flex min-h-[85vh] max-w-[1440px] flex-col justify-center overflow-hidden rounded-[2rem] bg-[#0a0a0b] px-8 py-24 text-[#f5f5f7] md:px-16 lg:px-20">
        {/* Mountain scene */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[75%]">
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="xMaxYMax slice"
            className="absolute bottom-0 right-0 h-[85%] w-full opacity-60 md:opacity-100"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cta-peak" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4a505c" />
                <stop offset="100%" stopColor="#15171b" />
              </linearGradient>
            </defs>
            <path
              d="M0 500 L0 330 L120 260 L220 320 L360 180 L470 290 L560 230 L700 330 L800 280 L800 500 Z"
              fill="#1a1c21"
            />
            <path
              d="M150 500 L420 60 L470 120 L520 90 L760 500 Z"
              fill="url(#cta-peak)"
            />
            <path
              d="M420 60 L470 120 L520 90 L580 190 L540 175 L505 215 L470 170 L440 200 L395 130 Z"
              fill="#dfe3ea"
              opacity="0.85"
            />
            <path
              d="M300 500 L520 330 L650 400 L800 300 L800 500 Z"
              fill="#0e0f12"
              opacity="0.9"
            />
          </svg>

          {/* Fog: fade the left edge and bottom into the card */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0a0b] to-transparent" />
        </div>

        {/* Content */}
        <div className="relative">
        

          <h2 className="text-5xl font-bold leading-[1] tracking-tighter sm:text-6xl lg:text-8xl">
            Got a project?
            <br />
            <span className="text-[#86868b]">Let&apos;s build it together.</span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#d2d2d7] md:text-xl">
            I&apos;m taking on new freelance work: websites, apps, interfaces
            and visual content.{" "}
            <span className="text-[#86868b]">
              Tell me what you&apos;re building and I&apos;ll get back to you
              within a day.
            </span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-7 py-4 text-[15px] font-semibold text-[#0a0a0b] transition-opacity hover:opacity-85"
            >
              Work with me
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="#projects"
              className="rounded-full border border-white/25 px-7 py-4 text-[15px] font-semibold transition-colors hover:border-white/70"
            >
              See my projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
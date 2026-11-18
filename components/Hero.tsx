import PullCord from "./PullCord";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Mountain scene */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%]">
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMaxYMax slice"
          className="absolute bottom-0 right-0 h-[75%] w-full opacity-60 md:opacity-100"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7f95b8" />
              <stop offset="100%" stopColor="#dfe6f1" />
            </linearGradient>
          </defs>
          {/* Back range */}
          <path
            d="M0 500 L0 330 L120 260 L220 320 L360 180 L470 290 L560 230 L700 330 L800 280 L800 500 Z"
            fill="#c9d3e3"
          />
          {/* Main peak */}
          <path
            d="M150 500 L420 60 L470 120 L520 90 L760 500 Z"
            fill="url(#peak)"
          />
          {/* Snow cap */}
          <path
            d="M420 60 L470 120 L520 90 L580 190 L540 175 L505 215 L470 170 L440 200 L395 130 Z"
            fill="#ffffff"
            opacity="0.92"
          />
          {/* Front ridge */}
          <path
            d="M300 500 L520 330 L650 400 L800 300 L800 500 Z"
            fill="#6f84a8"
            opacity="0.75"
          />
        </svg>

        {/* Fog: fade left edge and bottom into the page background */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Signature pull-cord theme toggle */}
      <PullCord />

      {/* Content */}
      <div className="relative mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-6 pb-24 pt-32 md:px-10">
        <h1 className="text-5xl font-bold leading-[0.98] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
          Hi, I'm a Full-Stack
          <br />
          <span className="text-muted">Developer & Designer</span>
          <br />
          <span className="text-muted">from</span> <span>Nepal.</span>
        </h1>

        <p className="mt-6 max-w-md text-base text-muted md:text-lg">
          Websites, apps and interfaces, crafted end to end from Kathmandu.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-80"
          >
            View my projects
          </a>
          <a
            href="#about"
            className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-text"
          >
            About me
          </a>
        </div>
      </div>
    </section>
  );
}

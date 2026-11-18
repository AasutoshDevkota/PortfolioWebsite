 import Image from "next/image";

const facts = [
  { label: "Based in", value: "Nepal" },
  { label: "Experience", value: "3+ years" },
  { label: "Languages", value: "English, Nepali" },
];

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-32">
        {/* Left: photo */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-border">
            <Image
              src="/Aasutosh.jpg"
              alt="Developer workspace with a laptop by a window overlooking the Himalayas"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: text */}
        <div className="lg:col-span-7">

          <h2 className="text-3xl font-light leading-[1.2] tracking-tight sm:text-4xl lg:text-5xl">
            I&apos;m a developer and{" "}
            <span className="font-semibold">designer</span>{" "}
            <span className="text-muted">from Gorkha, Nepal</span> currently pursuing BSc CSIT in Tribhuwan University with skills like photo/video editing, web development and UI/UX Design.
          </h2>

          <dl className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3 sm:gap-0">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`sm:px-8 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-border"}`}
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-lg font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
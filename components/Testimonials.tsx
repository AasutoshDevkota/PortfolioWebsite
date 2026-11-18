
"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Card from "./Card";

type Testimonial = {
  quote: string;
  highlight?: string;
  image: string;
  imageAlt: string;
  name: string;
  company: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Loved working together. The whole process was genuinely enjoyable! The website helped us 3x our sales effortlessly.",
    highlight: "helped us 3x our sales",
    image: "/deepak.png",
    imageAlt: "Deepak - Client portrait",
    name: "Deepak Bahadur Shahi",
    company: "Owner , Saipal Real State",
  },
  // {
  //   quote:
  //     "Creative, reliable and a great communicator. Every milestone arrived on time.",
  //   highlight: "Every milestone arrived on time",
  //   image: "/images/testimonials/srijana.jpg",
  //   imageAlt: "Client portrait",
  //   name: "Srijana Adhikari",
  //   company: "Business Owner",
  // },
  // {
  //   quote:
  //     "An amazing developer with a keen eye for detail. Highly recommended.",
  //   highlight: "a keen eye for detail",
  //   image: "/images/testimonials/bikash.jpg",
  //   imageAlt: "Client portrait",
  //   name: "Bikash Thapa",
  //   company: "Product Manager",
  // },
];

function QuoteText({
  quote,
  highlight,
}: {
  quote: string;
  highlight?: string;
}) {
  if (!highlight || !quote.includes(highlight)) {
    return <>{quote}</>;
  }

  const [before, ...after] = quote.split(highlight);

  return (
    <>
      {before}
      <span className="font-semibold text-[#151B28]">
        {highlight}
      </span>
      {after.join(highlight)}
    </>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const total = testimonials.length;
  const current = testimonials[active];

  const prev = () =>
    setActive((i) => (i - 1 + total) % total);

  const next = () =>
    setActive((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      className="mx-auto w-full max-w-[1800px] px-3 py-4 md:px-5"
    >
      <div className="relative grid min-h-[650px] overflow-hidden rounded-[36px] border border-[#F0EFED] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)] lg:grid-cols-[38%_62%]">

        {/* DECORATIVE BACKGROUND SHAPES */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-2 z-0 h-[680px] w-[420px] rounded-[48%] bg-[#FFF0D9] opacity-90"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-48 z-0 h-[370px] w-[510px] rounded-full bg-[#FFF4E5]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 -right-32 z-0 h-[460px] w-[570px] rounded-full bg-[#FFF3E2]"
        />

        {/* LEFT: CLIENT IMAGE + DETAILS */}
        <div className="relative z-10 flex flex-col items-center justify-center p-5 md:p-7 lg:p-8">

          {/* CLIENT IMAGE */}
          <div
            key={active}
            className="fade-up relative aspect-[4/4.5] w-full max-w-[650px] overflow-hidden rounded-[30px] bg-[#EAE8E4] shadow-[0_8px_35px_rgba(0,0,0,0.05)]"
          >
            <img
              src={current.image}
              alt={current.imageAlt}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* CLIENT NAME + COMPANY */}
          <div
            key={`details-${active}`}
            className="fade-up mt-6 w-full max-w-[650px] px-1"
          >
            <h3 className="text-xl font-semibold tracking-tight text-[#151B28] md:text-2xl">
              {current.name}
            </h3>

            <p className="mt-1 text-sm font-medium tracking-wide text-[#85858C] md:text-base">
              {current.company}
            </p>
          </div>
        </div>

        {/* RIGHT: TESTIMONIAL CONTENT */}
        <div className="relative z-10 flex min-w-0 flex-col justify-center px-7 py-12 md:px-12 lg:px-14 xl:px-20">

          {/* QUOTATION MARK */}
          <div
            aria-hidden="true"
            className="mb-8 font-serif text-[120px] font-bold leading-[0.7] text-[#FFA21A]"
          >
            “
          </div>

          {/* TESTIMONIAL QUOTE */}
          <figure
            key={active}
            className="fade-up relative"
            aria-live="polite"
            aria-atomic="true"
          >
            <blockquote className="max-w-[1100px] text-[clamp(2rem,4.1vw,4.4rem)] font-light leading-[1.2] tracking-[-0.045em] text-[#151B28]">
              <QuoteText
                quote={current.quote}
                highlight={current.highlight}
              />
              <span aria-hidden="true">”</span>
            </blockquote>
          </figure>

          {/* BOTTOM NAVIGATION */}
          <div className="mt-16 flex items-center justify-between gap-4">

            {/* PROGRESS INDICATORS */}
            <div className="flex shrink-0 items-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={active === i ? "step" : undefined}
                  className={`h-[10px] rounded-full transition-all duration-500 ${
                    active === i
                      ? "w-[75px] bg-[#FFA21A]"
                      : "w-[10px] bg-[#D5D6DC] hover:bg-[#FFA21A]"
                  }`}
                />
              ))}
            </div>

            {/* COUNTER + ARROWS */}
            <div className="flex shrink-0 items-center gap-4 md:gap-5">

              <span className="whitespace-nowrap font-mono text-xs tracking-[0.15em] text-[#303746] md:text-sm">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-2 md:gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E9ED] bg-white/90 text-[#151B28] shadow-[0_5px_15px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-x-1 hover:border-[#FFA21A] hover:bg-[#FFA21A] hover:text-white md:h-14 md:w-14"
                >
                  <FiArrowLeft size={23} strokeWidth={2.2} />
                </button>

                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E9ED] bg-white/90 text-[#151B28] shadow-[0_5px_15px_rgba(0,0,0,0.07)] transition-all duration-300 hover:translate-x-1 hover:border-[#FFA21A] hover:bg-[#FFA21A] hover:text-white md:h-14 md:w-14"
                >
                  <FiArrowRight size={23} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

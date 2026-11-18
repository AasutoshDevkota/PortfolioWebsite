const base = "https://devkotaaasutosh.com.np";

const areas = ["Kathmandu", "Palungtar", "Kirtipur", "Machhegaun"].map(
  (name) => ({ "@type": "City", name })
);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: "Aasutosh Devkota",
      url: base,
      jobTitle: "Full-Stack Developer",
      description:
        "Freelance full-stack developer based in Nepal, building web apps with Next.js and Supabase.",
      address: { "@type": "PostalAddress", addressCountry: "NP" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Tribhuvan University" },
      worksFor: { "@type": "Organization", name: "ByteRift Technologies" },
      knowsAbout: ["Next.js", "React", "Supabase", "Full-stack web development"],
      sameAs: ["https://github.com/AasutoshDevkota"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${base}/#service`,
      name: "Aasutosh Devkota, Freelance Developer",
      url: base,
      provider: { "@id": `${base}/#person` },
      areaServed: areas,
      serviceType: ["Web development", "App development", "UI development"],
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import {
  LuMapPin,
  LuPhone,
  LuMail,
  LuChevronRight,
  LuArrowUp,
} from "react-icons/lu";

// Update this each January (or see the optional Year component below)
const YEAR = 2026;

const socials = [
  { label: "GitHub", href: "https://github.com/", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: FaLinkedinIn },
  { label: "X", href: "https://x.com/", icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com/", icon: FaInstagram },
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Qualification", href: "#works" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Work with me", href: "#cta" },
];

const services = [
  "Web Development",
  "App Development",
  "UI/UX Design",
  "Graphic Design",
];

// Replace with your real details
const contact = {
  location: "Kathmandu, Nepal",
  phone: "+977 9767300463",
  email: "aasutoshdevkota0706@gmail.com",
};

export default function Footer() {
  return (
    <footer id="contact" className="relative">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 pb-16 pt-12 md:grid-cols-2 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10 lg:pt-20">
        {/* Brand */}
        <div>
          <p className="text-3xl font-bold tracking-tight">aasutosh </p>
          <p className="mt-5 max-w-xs text-lg leading-snug text-muted">
            Freelance developer and designer from Nepal. Design. Build. Ship.
          </p>

          <ul className="mt-8 flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface transition-colors hover:border-text"
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-lg font-semibold">Quick links</h3>
          <ul className="mt-6 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-3 text-muted transition-colors hover:text-text"
                >
                  <LuChevronRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold">Services</h3>
          <ul className="mt-6 space-y-3">
            {services.map((service) => (
              <li key={service} className="flex items-center gap-3 text-muted">
                <LuChevronRight size={16} />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold">Contact</h3>
          <ul className="mt-6 space-y-4">
            <li className="flex items-center gap-4 text-muted">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text">
                <LuMapPin size={18} />
              </span>
              {contact.location}
            </li>
            <li>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 text-muted transition-colors hover:text-text"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text">
                  <LuPhone size={18} />
                </span>
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 text-muted transition-colors hover:text-text"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text">
                  <LuMail size={18} />
                </span>
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-6 py-6 text-sm text-muted md:flex-row md:px-10">
          <p>© {YEAR} Aasutosh. All rights reserved.</p>

          <p>Designed and built in Nepal</p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="transition-colors hover:text-text">
                Privacy Policy
              </Link>
              <span className="h-4 w-px bg-border" />
              <Link href="/terms" className="transition-colors hover:text-text">
                Terms and Conditions
              </Link>
            </div>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent text-text transition-transform duration-300 hover:-translate-y-1"
            >
              <LuArrowUp size={22} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
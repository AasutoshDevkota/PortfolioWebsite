import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  SiPostgresql,
  SiCloudflareworkers,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiCapacitor,
} from "react-icons/si";
import Card from "./Card";

type Tool = {
  name: string;
  icon?: IconType;
  color?: string; // brand color; if missing, the icon follows the theme text color
  badge?: { label: string; fg: string; bg: string };
};

const frontend: Tool[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
];

const backend: Tool[] = [
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Cloudflare Workers", icon: SiCloudflareworkers, color: "#F38020" },
];

const design: Tool[] = [
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  {
    name: "Adobe Illustrator",
    badge: { label: "Ai", fg: "#FF9A00", bg: "#330000" },
  },
  {
    name: "Photoshop",
    badge: { label: "Ps", fg: "#31A8FF", bg: "#001E36" },
  },
];

const workflow: Tool[] = [
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub },
  { name: "Vercel", icon: SiVercel },
  { name: "Capacitor", icon: SiCapacitor, color: "#119EFF" },
];

const rowOne = [...frontend, ...backend];
const rowTwo = [...design, ...workflow];

const edgeFade =
  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

function ToolLogo({ tool }: { tool: Tool }) {
  if (tool.badge) {
    return (
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold leading-none"
        style={{ backgroundColor: tool.badge.bg, color: tool.badge.fg }}
      >
        {tool.badge.label}
      </span>
    );
  }

  const Icon = tool.icon!;
  return <Icon size={30} style={{ color: tool.color }} />;
}

function ToolMarquee({
  tools,
  reverse = false,
  duration = 40,
}: {
  tools: Tool[];
  reverse?: boolean;
  duration?: number;
}) {
  // Repeat the list so one half is always wider than the screen
  const half = [...tools, ...tools];

  return (
    <div
      className="marquee overflow-hidden"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {half.map((tool, i) => (
              <li
                key={`${tool.name}-${i}`}
                className="flex w-40 shrink-0 flex-col items-center gap-3 border-r border-border px-4 py-5"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-bg text-text">
                  <ToolLogo tool={tool} />
                </span>
                <span className="text-center text-sm font-medium text-muted">
                  {tool.name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-6">
      <Card id="skills" corner className="scroll-mt-28 p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              The tools <span className="text-muted">behind the work.</span>
            </h2>
          </div>
        </div>

        <div className="mt-8 space-y-2">
          <ToolMarquee tools={rowOne} duration={45} />
          <ToolMarquee tools={rowTwo} reverse duration={38} />
        </div>
      </Card>
    </div>
  );
}
import type { ReactNode } from "react";

type CardProps = {
  id?: string;
  className?: string;
  corner?: boolean;
  children: ReactNode;
};

export default function Card({
  id,
  className = "",
  corner = false,
  children,
}: CardProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${className}`}
    >
      {corner && (
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 h-6 w-6 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%)]"
        />
      )}
      {children}
    </section>
  );
}
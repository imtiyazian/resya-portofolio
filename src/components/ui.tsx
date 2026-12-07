import {
  ArrowUpRight, BookOpen, BriefcaseBusiness, ChartNoAxesCombined,
  ClipboardCheck, FileCheck2, Landmark, ReceiptText,
  ScanLine, Scale, ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  accounting: Landmark,
  receivables: ReceiptText,
  audit: FileCheck2,
  analytical: ChartNoAxesCombined,
  accuracy: ScanLine,
  integrity: ShieldCheck,
  learning: BookOpen,
  accountability: ClipboardCheck,
  company: BriefcaseBusiness,
  balance: Scale,
};

export function Icon({ name, size = 22, className = "" }: { name: string; size?: number; className?: string }) {
  const Component = icons[name] ?? BriefcaseBusiness;
  return <Component size={size} strokeWidth={1.5} className={className} aria-hidden="true" />;
}

// Lucide intentionally omits brand marks. Keep the LinkedIn mark self-contained.
export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.77 1.2-1.77 2.44v4.73H9.54V9.2h2.83v1.3h.04c.39-.74 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.52v5.26Z" />
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}><span aria-hidden="true" />{children}</p>;
}

export function SectionHeading({ eyebrow, title, accent, description }: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}{accent && <> <em>{accent}</em></>}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function LinkedInLink({ href, label = "LinkedIn", className = "" }: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <a href={href} className={`linkedin-link ${className}`} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
      <LinkedInIcon size={17} />
      <span>{label}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

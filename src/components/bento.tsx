import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="card-link">{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}
export function BentoGrid({ children }: { children: ReactNode }) {
  return <div className="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{children}</div>;
}
export function BentoCard({ children, className = "", id, label }: { children: ReactNode; className?: string; id?: string; label: string }) {
  return <section id={id} aria-label={label} className={`bento-card ${className}`}>{children}</section>;
}
export function PendingLink({ label, href }: { label: string; href?: string | null }) {
  return href ? <a className="text-link" href={href}>{label}</a> : <span className="pending-link">{label}<span className="pending-mark">pending</span></span>;
}

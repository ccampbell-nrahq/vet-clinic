import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="#hero" className={`group inline-flex flex-col ${className}`}>
      <span className="font-serif text-2xl font-bold tracking-tight text-navy-900 transition-colors group-hover:text-navy-700 md:text-3xl">
        Clinica Veterinară
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.25em] text-navy-500 md:text-sm">
        Familiei · București
      </span>
    </Link>
  );
}

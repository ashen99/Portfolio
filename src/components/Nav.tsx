"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process", desktopOnly: true },
  { label: "Stack", href: "/#stack", desktopOnly: true },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/#blog", desktopOnly: true },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max">
      <div className="flex items-center gap-5 px-5 py-3 rounded-2xl bg-[#0a0a14]/80 backdrop-blur-2xl border border-white/10 ring-1 ring-white/[0.06] shadow-2xl shadow-black/50">

        {/* Avatar + name */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-violet-500 flex items-center justify-center text-white text-[11px] font-bold">
            AP
          </div>
          <span className="text-sm font-semibold text-white hidden sm:block">
            Ashen Perera
          </span>
        </Link>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10" />

        {/* Nav links */}
        <div className="flex items-center gap-0.5">
          {links.map(({ label, href, desktopOnly }) => {
            const isActive =
              href.startsWith("/") && !href.startsWith("/#")
                ? pathname === href
                : false;
            return (
              <Link
                key={label}
                href={href}
                className={`px-2.5 py-1.5 text-sm rounded-xl transition-all ${
                  desktopOnly ? "hidden lg:block" : ""
                } ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10" />

        {/* CTA */}
        <Link
          href="https://www.linkedin.com/in/ashen-perera-834747195/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-4 py-1.5 bg-white hover:bg-violet-300 text-[#050510] text-sm font-semibold rounded-xl transition-colors duration-200 shrink-0"
        >
          Work with me
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </Link>

      </div>
    </nav>
  );
}

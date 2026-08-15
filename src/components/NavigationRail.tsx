"use client";

import { ArrowUpRight, GitFork, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const sections = [
  { id: "home", label: "HOME", href: "/" },
  { id: "profile", label: "PROFILE", href: "/resume#profile" },
  { id: "services", label: "SERVICES", href: "/resume#services" },
  { id: "experience", label: "EXPERIENCE", href: "/resume#experience" },
  { id: "projects", label: "PROJECTS", href: "/resume#projects" },
  { id: "honors", label: "HONORS", href: "/resume#honors" },
  { id: "contact", label: "CONTACT", href: "/resume#contact" },
];

export default function NavigationRail() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isResume = pathname.startsWith("/resume");

  return (
    <>
      <aside className="fixed left-0 top-0 z-[200] hidden h-screen w-[76px] flex-col items-center border-r border-white/10 bg-black/20 py-7 backdrop-blur-sm lg:flex">
        <Link href="/" aria-label="Aether home" className="font-mono text-[10px] font-bold tracking-[0.28em] text-white/80 [writing-mode:vertical-rl]">
          AETHER
        </Link>
        <div className="mt-auto flex flex-col items-center gap-4">
          <span className="h-12 w-px bg-white/15" aria-hidden="true" />
          <span className="font-mono text-[9px] tracking-[0.24em] text-white/35 [writing-mode:vertical-rl]">{isResume ? "RESUME" : "SYSTEM"}</span>
        </div>
        <nav aria-label="Portfolio sections" className="mt-auto flex flex-col items-center gap-4">
          {sections.map((section, index) => {
            const active = section.id === "home" ? !isResume : isResume;
            return (
              <Link key={section.id} href={section.href} aria-current={active ? "page" : undefined} className="group relative flex h-7 w-7 items-center justify-center font-mono text-[9px] tracking-[0.08em] text-white/35 transition-colors hover:text-white">
                <span className={`absolute left-[-22px] h-1 w-1 rounded-full transition-all ${active ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" : "bg-white/20 group-hover:bg-white/70"}`} />
                {String(index).padStart(2, "0")}
                <span className="pointer-events-none absolute left-8 hidden whitespace-nowrap border border-white/10 bg-black/90 px-2 py-1 text-[9px] tracking-[0.2em] text-white/70 group-hover:block">{section.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-4">
          <a href="https://github.com/cf080725/my-portfolio" target="_blank" rel="noreferrer" aria-label="Open GitHub repository" className="text-white/35 transition-colors hover:text-white">
            <GitFork size={15} strokeWidth={1.5} />
          </a>
          <ArrowUpRight size={14} className="text-white/25" aria-hidden="true" />
        </div>
      </aside>

      <div className="fixed inset-x-4 top-4 z-[210] flex items-center justify-between lg:hidden">
        <Link href="/" className="border border-white/15 bg-black/65 px-3 py-2 font-mono text-[10px] tracking-[0.3em] text-white/80 backdrop-blur-md">AETHER</Link>
        <button type="button" onClick={() => setIsOpen(true)} aria-label="Open portfolio navigation" className="flex h-10 w-10 items-center justify-center border border-white/20 bg-black/65 text-white backdrop-blur-md">
          <Menu size={17} strokeWidth={1.5} />
        </button>
      </div>

      <div className={`fixed inset-0 z-[220] bg-black/75 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
        <nav aria-label="Mobile portfolio sections" className={`absolute right-0 top-0 flex h-full w-[min(88vw,360px)] flex-col border-l border-white/15 bg-[#050505] px-7 pb-8 pt-7 transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div><div className="font-mono text-[10px] tracking-[0.35em] text-white/35">NAVIGATION</div><div className="mt-2 text-xl font-light tracking-[0.18em] text-white">AETHER</div></div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close portfolio navigation" className="text-white/65 hover:text-white"><X size={20} strokeWidth={1.5} /></button>
          </div>
          <div className="mt-8 flex flex-col gap-2">
            {sections.map((section, index) => (
              <Link key={section.id} href={section.href} onClick={() => setIsOpen(false)} className="flex items-center justify-between border-b border-white/10 py-4 font-mono text-xs tracking-[0.25em] text-white/65 transition-colors hover:text-white">
                <span><span className="mr-4 text-white/25">{String(index).padStart(2, "0")}</span>{section.label}</span><ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            ))}
          </div>
          <div className="mt-auto border-t border-white/10 pt-6"><a href="https://github.com/cf080725/my-portfolio" target="_blank" rel="noreferrer" className="flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-white/55 hover:text-white"><GitFork size={15} strokeWidth={1.5} />OPEN GITHUB</a></div>
        </nav>
      </div>
    </>
  );
}

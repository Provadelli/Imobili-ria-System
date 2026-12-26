"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { navLinks, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const wordmark = "inline-flex min-h-11 items-center text-lg font-semibold tracking-[0.28em]";

/** Transparente sobre o hero; material translúcido no restante da página. */
export function SiteHeader({ overHero = false }: { overHero?: boolean }) {
  const [clear, setClear] = useState(overHero);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const hero = overHero && document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setClear(entry.isIntersecting), {
      rootMargin: "-60px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [overHero]);

  return (
    <header data-clear={clear} className={cn("site-header fixed inset-x-0 top-0 z-50", clear && "on-dark")}>
      <div className="shell flex h-(--header-h) items-center justify-between gap-6">
        <Link href="/" className={wordmark}>
          {site.shortName}
          <span className="sr-only">, página inicial</span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  className="flex min-h-11 items-center px-4 text-[0.9375rem] font-medium transition-opacity hover:opacity-65"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contato" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Agendar visita
          </Link>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label="Abrir menu"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Modal
        open={menuOpen}
        onClose={closeMenu}
        labelledBy="menu-title"
        className="on-dark h-dvh max-h-none w-screen max-w-none bg-ink"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-(--header-h) shrink-0 items-center justify-between">
            <h2 id="menu-title" className={wordmark}>
              {site.shortName}
              <span className="sr-only">, menu</span>
            </h2>
            <button type="button" className="icon-btn" aria-label="Fechar menu" onClick={closeMenu}>
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu" className="flex-1 pt-8">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={`/${link.href}`}
                    onClick={closeMenu}
                    className="block py-4 text-2xl font-semibold tracking-tight"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 grid gap-3">
            <Link href="/#contato" onClick={closeMenu} className="btn btn-primary">
              Agendar visita
            </Link>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="btn btn-secondary">
              Ligar para {site.phone}
            </a>
          </div>
        </div>
      </Modal>
    </header>
  );
}

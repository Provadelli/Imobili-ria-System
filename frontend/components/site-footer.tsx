import type { CSSProperties } from "react";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/cookie-preferences-button";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { navLinks, site } from "@/lib/content";

const socialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
  { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
];

/* Área de toque de 32 px por linha, sem abrir demais a lista. */
const item =
  "inline-flex min-h-8 items-center text-left text-fg-2 underline decoration-transparent underline-offset-4 transition-colors hover:text-fg hover:decoration-current";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-sand text-caption">
      <div className="shell pt-16 pb-10 lg:pt-24">
        <p data-reveal="letters" className="wordmark mb-14 border-b border-line pb-10 lg:mb-16">
          <span className="sr-only">{site.shortName}</span>
          <span aria-hidden="true" className="flex justify-between">
            {[...site.shortName].map((letter, i) => (
              <span key={i} className="word">
                <span style={{ "--i": i } as CSSProperties}>{letter}</span>
              </span>
            ))}
          </span>
        </p>
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr_1.4fr]">
          <div>
            <p className="max-w-[32ch] text-fg-2">{site.tagline}</p>
            <ul className="mt-6 flex gap-2">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (abre em nova aba)`}
                    className="icon-btn"
                  >
                    <s.icon className="size-[1.125rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="rodape-nav">
            <h2 id="rodape-nav">Navegação</h2>
            <ul className="mt-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${link.href}`} className={item}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contato</h2>
            <address className="mt-3 not-italic">
              <p className="py-1.5 text-fg-2">{site.address}</p>
              <p>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={item}>
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className={item}>
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2>Privacidade</h2>
            <ul className="mt-3">
              <li>
                <Link href="/privacidade" className={item}>
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <CookiePreferencesButton className={item} />
              </li>
              <li className="pt-1.5 text-fg-2">
                Encarregado de dados (DPO)
                <a href={`mailto:${site.dpo.email}`} className={item}>
                  {site.dpo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 space-y-3 border-t border-line pt-6 text-[0.8125rem] text-fg-2">
          <p className="max-w-[90ch]">
            Reserva Imperiale é um empreendimento fictício, criado para demonstração. Imagens
            meramente ilustrativas; CNPJ, CRECI, telefones e endereço são dados de exemplo.
          </p>
          <p>
            © {new Date().getFullYear()} {site.legalName} CNPJ {site.cnpj}. {site.creci}.
          </p>
        </div>
      </div>
    </footer>
  );
}

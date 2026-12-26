import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { ConsentProvider } from "@/hooks/use-consent";
import { CookieConsent } from "@/components/cookie-consent";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "Atelier Residences | Reserva Imperiale",
    template: "%s | Atelier Residences",
  },
  description:
    "Imobiliária de alto padrão em São Paulo. Conheça o Reserva Imperiale: coberturas, gardens e andares inteiros com arquitetura autoral e atendimento sob medida.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Atelier Residences",
    title: "Atelier Residences | Reserva Imperiale",
    description: "Arquitetura autoral e atendimento sob medida. Agende sua visita privativa.",
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "Atelier Residences | Reserva Imperiale" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#17110e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[100] focus:px-6 focus:py-3"
        >
          Pular para o conteúdo
        </a>
        <ConsentProvider>
          {children}
          <CookieConsent />
        </ConsentProvider>
        <JsonLd />
      </body>
    </html>
  );
}

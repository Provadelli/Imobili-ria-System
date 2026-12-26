<div align="center">

# Atelier Residences

**Site institucional de uma imobiliária de alto padrão, com o empreendimento fictício Reserva Imperiale como vitrine.** Reúne imóveis, planta isométrica em 3D, comodidades, localização e contato direto por WhatsApp.

![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[Destaques](#destaques) · [Estrutura](#estrutura) · [Como executar](#como-executar) · [Editar o conteúdo](#editar-o-conteúdo) · [Roadmap](#roadmap-e-limitações)

</div>

---

> O Reserva Imperiale é um projeto fictício, criado para demonstração. CNPJ, CRECI, telefones, e-mail e endereço são dados de exemplo e as imagens são de banco de imagens. Troque tudo em `frontend/lib/content.ts` antes de usar em produção.

## Destaques

| Recurso | O que faz |
|---|---|
| Hero imersivo | Foto em tela cheia que percorre fachada e tipologias, com seletor e botão de pausa; ao rolar, a imagem se recolhe em moldura (CSS puro). |
| Comparação de imóveis | Cobertura, Garden e Sky lado a lado, com área, suítes, vagas e diferenciais alinhados. |
| Planta em 3D | Isométrica em SVG puro, calculada no cliente: monta-se ao entrar na tela, gira arrastando, separa os ambientes em camadas e mostra a área de cada cômodo. Só é baixada quando está perto da tela. |
| Comodidades | Trilho com rolagem nativa: toque, trackpad, teclado e botões. |
| Mapa de tempo | Pontos de interesse em anéis de 5, 10 e 15 minutos. SVG próprio, sem iframe de terceiros. |
| Contato por WhatsApp | O formulário valida os campos e abre `wa.me` com a mensagem pronta. Não há backend nem coleta no servidor. |
| Privacidade | Banner de cookies com preferências e política de privacidade. |
| SEO | Metadata, Open Graph com imagem própria, `robots.txt`, `sitemap.xml` e JSON-LD (`RealEstateAgent` e `FAQPage`). |

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16.3 (Turbopack), React 19 |
| Linguagem | TypeScript 5 |
| Estilo | Tailwind CSS 4 com tokens semânticos em `app/globals.css` |
| Interação | CSS nativo (scroll-driven, `@starting-style`) e um `IntersectionObserver` em `components/motion.tsx` para as entradas, `<dialog>` e `<details>`. Sem biblioteca de animação ou de componentes |
| Tipografia | Manrope (`next/font`) |
| Imagens | `next/image` (AVIF/WebP), fotos do Unsplash |
| Hospedagem | Vercel |

## Estrutura

```text
.
├── frontend/
│   ├── app/                 # layout, página, privacidade, robots, sitemap
│   ├── components/
│   │   ├── sections/        # hero, imóveis, planta 3D, comodidades, contato...
│   │   ├── floor-plan-3d.tsx  # planta isométrica em SVG
│   │   └── ui/modal.tsx     # diálogo nativo
│   └── lib/
│       ├── content.ts       # textos e dados do site
│       ├── floor-plans.ts   # ambientes de cada planta
│       └── site-url.ts      # URL base para SEO
└── docs/                    # briefing e referências de design
```

## Como executar

Requer **Node.js 20 ou superior**.

```bash
git clone https://github.com/Provadelli/Imobili-ria-System.git
cd Imobili-ria-System/frontend
npm install
npm run dev          # http://localhost:3000
```

| Script | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build |
| `npm run lint` | ESLint |

| Variável | Onde vai | Observação |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `.env.local` / Vercel | Opcional. URL pública usada em canonical, Open Graph e sitemap. Na Vercel usa `VERCEL_PROJECT_PRODUCTION_URL` se ausente. |

Arquivos `.env*` não vão para o git.

## Sistema de design

Tudo parte de `frontend/app/globals.css`:

- **Superfícies:** `paper`, `sand` e `ink`. A classe `.on-dark` troca os tokens (`fg`, `fg-2`, `line`, `accent`...), então o mesmo componente serve em fundo claro e escuro.
- **Layout:** toda seção usa `.section` (ritmo vertical) e `.shell` (largura e margens).
- **Títulos:** `SectionHeading`, com a segunda frase em `<em>`.
- **Controles:** `.btn`, `.icon-btn`, `.segmented`, `.link` e `.field`.
- **Preferências do sistema:** movimento, transparência e contraste (`prefers-*`) são respeitados.

## Editar o conteúdo

- Textos, contatos, imóveis, comodidades e FAQ: `frontend/lib/content.ts`.
- Ambientes da planta 3D (posição, tamanho e descrição): `frontend/lib/floor-plans.ts`. A unidade é a célula; as áreas por cômodo são proporcionais ao total de cada tipologia.
- Número do WhatsApp: `whatsappDigits` / `whatsappLink` em `content.ts`.

## Roadmap e limitações

- ✅ Redesign institucional, carrossel, planta 3D, SEO técnico e CI (lint e build).
- Limitação: a planta 3D é esquemática, serve para entender a distribuição e não para medir o projeto.
- Limitação: as fotos não representam um empreendimento real.
- Lighthouse 13 local, build de produção (25/12/2026, uma rodada por formato):

| Formato | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Mobile | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

  No mobile: LCP de 0,9 s, TBT de 40 ms e CLS 0. A nota de Performance oscila entre rodadas; repita a medição no deploy.

Próximos passos:

1. Trocar dados e imagens de exemplo por reais.
2. Apontar os links de redes sociais para os perfis da marca.

## Autor

| | |
|---|---|
| <img src="https://github.com/Provadelli.png" width="48" alt="Avatar de Provadelli" /> | [Provadelli](https://github.com/Provadelli) |

## Licença

Sem licença definida.

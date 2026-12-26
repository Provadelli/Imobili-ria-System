import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Atelier Residences trata seus dados pessoais, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
};

const sections = [
  {
    id: "controlador",
    title: "1. Quem é o controlador",
    body: (
      <p>
        {site.legalName}, CNPJ {site.cnpj}, com sede em {site.address}, é a controladora dos
        dados pessoais tratados neste site, nos termos da Lei nº 13.709/2018 (LGPD).
      </p>
    ),
  },
  {
    id: "dados",
    title: "2. Quais dados coletamos",
    body: (
      <ul>
        <li>
          <strong>Formulário de contato:</strong> nome, e-mail, telefone, residência de interesse
          e mensagem opcional. O formulário só monta o texto no seu navegador: os dados chegam até
          nós quando você envia a mensagem pelo WhatsApp.
        </li>
        <li>
          <strong>Cookies necessários:</strong> registro da sua escolha de cookies (armazenado
          no seu navegador).
        </li>
        <li>
          <strong>Cookies de análise e marketing:</strong> somente se você autorizar.
        </li>
      </ul>
    ),
  },
  {
    id: "finalidade",
    title: "3. Para que usamos e com qual base legal",
    body: (
      <ul>
        <li>
          Responder à sua solicitação e agendar visitas — base legal: procedimentos
          preliminares a contrato, a pedido do titular (art. 7º, V) e consentimento (art. 7º, I).
        </li>
        <li>
          Enviar novidades sobre lançamentos — somente com consentimento específico, que pode
          ser revogado a qualquer momento (art. 8º, § 5º).
        </li>
        <li>Medir o uso do site de forma agregada — somente com consentimento.</li>
      </ul>
    ),
  },
  {
    id: "compartilhamento",
    title: "4. Compartilhamento",
    body: (
      <p>
        Não vendemos dados pessoais. Podemos compartilhá-los apenas com operadores que nos
        prestam serviços (hospedagem, e-mail, CRM e WhatsApp), sob contrato e com as mesmas garantias
        desta política, ou quando exigido por lei ou autoridade competente.
      </p>
    ),
  },
  {
    id: "retencao",
    title: "5. Por quanto tempo guardamos",
    body: (
      <p>
        Os dados de contato são mantidos por até 24 meses após o último atendimento ou até
        que você peça a exclusão, exceto quando a lei exigir prazo maior (por exemplo,
        obrigações fiscais em caso de compra).
      </p>
    ),
  },
  {
    id: "direitos",
    title: "6. Seus direitos (art. 18 da LGPD)",
    body: (
      <>
        <p>Você pode, a qualquer momento e gratuitamente:</p>
        <ul>
          <li>confirmar se tratamos seus dados e acessá-los;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>pedir a portabilidade dos dados;</li>
          <li>revogar o consentimento e saber as consequências da revogação;</li>
          <li>saber com quem compartilhamos seus dados;</li>
          <li>apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "7. Cookies",
    body: (
      <p>
        Usamos apenas armazenamento necessário por padrão. Cookies de análise e marketing só
        são ativados após o seu consentimento, e você pode alterar a escolha a qualquer
        momento pelo link “Preferências de cookies” no rodapé.
      </p>
    ),
  },
  {
    id: "seguranca",
    title: "8. Segurança",
    body: (
      <p>
        Adotamos medidas técnicas e administrativas para proteger seus dados, como conexão
        criptografada (HTTPS), controle de acesso e registro de operações.
      </p>
    ),
  },
  {
    id: "contato-dpo",
    title: "9. Encarregado de dados (DPO)",
    body: (
      <p>
        Para exercer seus direitos ou tirar dúvidas, escreva para{" "}
        <a href={`mailto:${site.dpo.email}`}>{site.dpo.email}</a>. Respondemos em até 15 dias.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="pt-(--header-h) outline-none">
        <div className="section shell grid gap-x-16 gap-y-14 lg:grid-cols-[4fr_8fr]">
          <header className="lg:sticky lg:top-28 lg:self-start">
            <h1 className="text-title">Política de Privacidade</h1>
            <p className="mt-5 text-fg-2">
              Atualizada em {site.policyUpdatedAt}. Versão {site.policyVersion}.
            </p>
            <nav aria-label="Índice da política" className="mt-8 hidden lg:block">
              <ol className="text-caption">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="inline-flex min-h-8 items-center text-fg-2 hover:text-fg">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </header>

          <div className="max-w-[42rem] space-y-12 text-fg-2 [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-fg [&_ul]:space-y-2">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-8 space-y-3">
                <h2 id={`${s.id}-t`} className="text-headline text-fg">
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
            <p>
              <Link href="/">Voltar para a página inicial</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

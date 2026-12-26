const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "Atelier Residences",
  shortName: "ATELIER",
  tagline: "Arquitetura autoral e atendimento sob medida para quem vive o extraordinário.",
  phone: "+55 (11) 4002-8922",
  whatsapp: "+55 11 99999-0000",
  whatsappLink: "https://wa.me/5511999990000",
  email: "concierge@atelierresidences.com.br",
  address: "Rua Imperiale, 1000, Jardins, São Paulo, SP",
  street: "Rua Imperiale, 1000",
  neighborhood: "Jardins",
  creci: "CRECI 00000-J",
  cnpj: "00.000.000/0001-00",
  legalName: "Atelier Residences Negócios Imobiliários Ltda.",
  dpo: {
    name: "Encarregado de Dados da Atelier Residences",
    email: "privacidade@atelierresidences.com.br",
  },
  policyVersion: "2026-11",
  policyUpdatedAt: "2 de novembro de 2026",
};

export const navLinks = [
  { label: "Imóveis", href: "#imoveis" },
  { label: "Planta 3D", href: "#planta" },
  { label: "Comodidades", href: "#experiencias" },
  { label: "Localização", href: "#localizacao" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export const heroImage = {
  src: unsplash("photo-1600585154526-990dced4db0d", 2000),
  alt: "Fachada escura ao anoitecer, com brises metálicos vazados, base em ripas de madeira e luz quente no interior.",
};

/* ---------- Residências ---------- */

export const residences = [
  {
    id: "cobertura",
    tag: "Cobertura",
    name: "Penthouse Duplex",
    area: 680,
    suites: 5,
    parking: 5,
    summary: "Duplex no topo da torre, com terraço e piscina privativa.",
    description:
      "O topo do Reserva Imperiale: pé-direito duplo, terraço panorâmico e piscina privativa com borda infinita.",
    features: ["Piscina privativa", "Living em pé-direito duplo", "Cozinha gourmet com ilha"],
    image: unsplash("photo-1600607687920-4e2a09cf159d", 1600),
    alt: "Sala de jantar com mesa preta, escada metálica sobre parede de concreto e portas de vidro do piso ao teto.",
  },
  {
    id: "garden",
    tag: "Garden",
    name: "Garden Suites",
    area: 580,
    suites: 4,
    parking: 4,
    summary: "Casa suspensa, com jardim privativo e living integrado.",
    description:
      "A sensação de uma casa suspensa, com terraço privativo arborizado e living integrado ao jardim.",
    features: ["Jardim privativo com deck", "Living aberto para o jardim", "Quatro suítes"],
    image: unsplash("photo-1600210492486-724fe5c67fb0", 1600),
    alt: "Sala de estar ensolarada com sofá de couro, poltronas claras e plantas altas junto às janelas.",
  },
  {
    id: "sky",
    tag: "Andar inteiro",
    name: "Sky Residences",
    area: 520,
    suites: 4,
    parking: 4,
    summary: "Um pavimento por residência, com elevador privativo.",
    description:
      "Um pavimento inteiro por residência, com elevador privativo e automação completa.",
    features: ["Elevador privativo", "Janelas do piso ao teto", "Automação completa"],
    image: unsplash("photo-1600607687939-ce8a6c25118c", 1600),
    alt: "Living integrado à cozinha, com sofá cinza, painel de madeira e portas de vidro abertas para a varanda.",
  },
];

/* ---------- Experiências ---------- */

export const amenities = [
  {
    title: "Adega e wine bar",
    description: "Adega climatizada com nichos para 400 garrafas e sala de degustação.",
    image: unsplash("photo-1553361371-9b22f78e8b1d", 900),
    alt: "Vinho tinto sendo servido em uma taça sobre a mesa.",
  },
  {
    title: "Spa privativo",
    description: "Salas de massagem, sauna seca, vapor e hidromassagem.",
    image: unsplash("photo-1600334129128-685c5582fd35", 900),
    alt: "Massagem com pedras quentes e orquídeas brancas ao lado.",
  },
  {
    title: "Espaço wellness",
    description: "Musculação, estúdio de funcional e sala de alongamento.",
    image: unsplash("photo-1571902943202-507ec2618e8f", 900),
    alt: "Academia com esteiras e equipamentos diante de janelas amplas, em preto e branco.",
  },
  {
    title: "Heliponto",
    description: "Pouso e decolagem conforme a regulamentação da aviação civil, com lounge de embarque.",
    image: unsplash("photo-1543059080-f9b1272213d5", 900),
    alt: "Vista aérea de São Paulo em dia claro, com prédios e antenas ao longo da avenida.",
  },
];

/* ---------- Números do empreendimento ---------- */

export const facts = [
  { value: "48", label: "residências" },
  { value: "40", label: "pavimentos" },
  { value: "3", label: "tipologias" },
  { value: "2028", label: "entrega prevista, no 4º trimestre" },
];

/* ---------- Sobre ---------- */

export const aboutImage = {
  src: unsplash("photo-1497366811353-6870744d04b2", 1600),
  alt: "Sala de reunião envidraçada, com mesa de madeira e piso de concreto polido.",
};

/* ---------- Atendimento ---------- */

export const services = [
  {
    title: "Consultoria de vendas",
    description:
      "Um consultor acompanha você da primeira visita à assinatura do contrato, com plantas, memorial descritivo e condições por escrito.",
  },
  {
    title: "Crédito e financiamento",
    description:
      "Simulamos as condições com os principais bancos e explicamos cada etapa do financiamento antes de você decidir.",
  },
  {
    title: "Personalização da unidade",
    description:
      "Revestimentos, marcenaria e automação são definidos em conjunto com a equipe de arquitetura, dentro do memorial de personalização.",
  },
];

/* ---------- Localização ---------- */

/** `angle` em graus, no sentido horário a partir do norte; `label` é o lado do rótulo. */
export const locationPoints = [
  { id: "gastronomia", label: "Polo gastronômico", minutes: 3, angle: 340, side: "left" },
  { id: "parque", label: "Parque do Ibirapuera", minutes: 5, angle: 160, side: "bottom" },
  { id: "hospital", label: "Hospital de referência", minutes: 7, angle: 60, side: "top" },
  { id: "escola", label: "Escola internacional", minutes: 8, angle: 265, side: "bottom" },
  { id: "aeroporto", label: "Aeroporto de Congonhas", minutes: 15, angle: 185, side: "bottom" },
] as const;

/* ---------- FAQ ---------- */

export const faqs = [
  {
    question: "Quais documentos são necessários para reservar uma unidade?",
    answer:
      "Para a reserva inicial pedimos apenas um documento de identificação e comprovante de residência. A documentação completa é solicitada na etapa de contrato, com acompanhamento do nosso time jurídico.",
  },
  {
    question: "Qual a previsão de entrega do Reserva Imperiale?",
    answer:
      "A entrega está prevista para o quarto trimestre de 2028, com relatórios de obra trimestrais enviados a todos os proprietários.",
  },
  {
    question: "É possível personalizar o acabamento da unidade?",
    answer:
      "Sim. Há um memorial de personalização com opções de revestimentos, marcenaria e automação, definido com nossa arquiteta de personalização.",
  },
  {
    question: "A Atelier oferece consultoria de financiamento?",
    answer:
      "Sim. Nossa mesa de crédito negocia condições exclusivas com os principais bancos e fintechs imobiliárias do país.",
  },
  {
    question: "Como meus dados pessoais são tratados?",
    answer:
      "Usamos seus dados apenas para responder à sua solicitação, conforme a LGPD (Lei nº 13.709/2018). Você pode pedir acesso, correção ou exclusão a qualquer momento pelo e-mail do nosso Encarregado de Dados.",
  },
];

export const contactTopics = [
  "Penthouse Duplex (680 m²)",
  "Garden Suites (580 m²)",
  "Sky Residences (520 m²)",
  "Outra dúvida",
];

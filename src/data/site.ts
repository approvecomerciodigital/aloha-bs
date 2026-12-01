/* Dados da Aloha Beach Sports — extraídos do Instagram @aloha.bs */

const wa = (n: string, msg: string) => `https://wa.me/55${n}?text=${encodeURIComponent(msg)}`;

export const SITE = {
  name: "Aloha Beach Sports",
  tagline: "Arena Beach Sports",
  instagram: "https://www.instagram.com/aloha.bs",
  handle: "@aloha.bs",
  followers: 7390,
  address: {
    street: "Rua da França, 226",
    district: "Eldorado",
    city: "Contagem – MG",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+da+Fran%C3%A7a%2C+226%2C+Eldorado%2C+Contagem+MG",
    embed: "https://www.google.com/maps?q=Rua+da+Fran%C3%A7a,+226,+Eldorado,+Contagem+-+MG&output=embed",
  },
  phones: {
    aulas: { label: "Aulas e horários", display: "31 98239-7541", href: wa("31982397541", "Olá, Aloha! Quero agendar uma aula experimental 🏐") },
    festas: { label: "Festas e aniversários", display: "31 99580-3135", href: wa("31995803135", "Olá, Aloha! Quero fazer uma festa/evento aí 🎉") },
    delivery: { label: "Delivery", display: "31 98235-3191", href: wa("31982353191", "Olá, Aloha! Quero pedir um almoço 🍽️") },
  },
  /** cardápio digital / pedidos online (link da bio do Instagram) */
  pedidos: "https://alohabeach.saipos.com/" as string,
  ifood:
    "https://www.ifood.com.br/delivery/contagem-mg/aloha-restaurante---comida-brasileira-almoco-e-pratos-executivos-gloria/db6245b3-f462-434f-8f4c-ff92083f5ec4",
} as const;

export const NAV = [
  { href: "#esportes", label: "Esportes" },
  { href: "#dayuse", label: "Day Use" },
  { href: "#aulas", label: "Aulas" },
  { href: "#cozinha", label: "Almoço" },
  { href: "#restaurante", label: "Bar & Restaurante" },
  { href: "#contato", label: "Visite" },
] as const;

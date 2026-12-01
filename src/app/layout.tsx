import type { Metadata, Viewport } from "next";
import { Montserrat, Oswald, Yellowtail } from "next/font/google";

import { SmoothScroll } from "@/components/SmoothScroll";

import "./globals.css";

/* Títulos — Oswald: o grotesco condensado das artes da Aloha ("DAY USE"),
   usado em caixa alta com pesos variáveis para hierarquia "Apple". */
const oswald = Oswald({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-oswald" });
/* Texto — Montserrat, a mesma das legendas e endereços nas artes. */
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-montserrat" });
/* Script — Yellowtail ecoa o "Aloha" do logo e o "Que tal"/"Novo" dos posts. */
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-yellowtail" });

export const metadata: Metadata = {
  metadataBase: new URL("https://alohabeachsports.com.br"),
  title: "Aloha Beach Sports — Arena de areia em Contagem | Futevôlei, Beach Tennis, Vôlei",
  description:
    "4 quadras de areia no Eldorado, Contagem: aulas de futevôlei, beach tennis, vôlei e funcional, Day Use todos os dias, bar, cozinha, delivery e eventos.",
  openGraph: {
    title: "Aloha Beach Sports — Viva essa energia",
    description: "Day Use todos os dias nas 4 quadras. Aulas, bar, cozinha e a melhor resenha do Eldorado.",
    images: ["/media/og.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#120c08",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${oswald.variable} ${montserrat.variable} ${yellowtail.variable}`}>
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

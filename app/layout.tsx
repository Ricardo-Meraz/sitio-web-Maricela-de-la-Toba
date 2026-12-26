import type { Metadata } from "next";
import localFont from "next/font/local";
import { urlSitio } from "@/lib/seo";
import "./globals.css";

const firma = localFont({
  src: "../public/fonts/allura-regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-allura",
  display: "swap",
});

const titulos = localFont({
  src: "../public/fonts/cormorant-garamond-medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-cormorant",
  display: "swap",
});

const texto = localFont({
  src: "../public/fonts/source-sans-3.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: urlSitio,
  title: {
    default: "Maricela de la Toba · Portafolio",
    template: "%s · Maricela de la Toba",
  },
  description:
    "Portafolio de Maricela de la Toba, pintora y poeta. Explora su obra figurativa y abstracta y conoce sus proyectos desde Monterrey.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${firma.variable} ${titulos.variable} ${texto.variable}`} data-tema="oscuro" suppressHydrationWarning>
      <head>
        {/* Se ejecuta antes del primer pintado, también con las rutas estáticas. */}
        <script id="tema-inicial" dangerouslySetInnerHTML={{ __html:
          'try{document.documentElement.dataset.tema=localStorage.getItem("delatoba-tema-v1")==="claro"?"claro":"oscuro"}catch{}',
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

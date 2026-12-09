import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
    <html lang="es-MX" data-tema="oscuro" suppressHydrationWarning>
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

import type { ReactNode } from "react";

export const metadata = {
  title: "Sistema Advogado",
  description: "Sistema jurídico com integração DataJud"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "system-ui", margin: 0, padding: 24 }}>
        {children}
      </body>
    </html>
  );
}

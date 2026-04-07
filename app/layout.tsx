import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dice Roller",
  description: "Rolador de dados com animações",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

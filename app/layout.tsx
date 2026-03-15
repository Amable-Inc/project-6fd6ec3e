import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PagoLoop - One app for payments, savings, and local commerce",
  description: "Send money instantly, pay in stores via QR, manage bills, save automatically, and unlock promotions — the financial super-app for Spain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

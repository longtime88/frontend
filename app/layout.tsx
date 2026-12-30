import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from '@/app/components/Header';
import Footer from "@/app/components/Footer";
import CartDrawer from "@/app/components/CartDrawer";
import StorefrontLayout from "@/app/components/StorefrontLayout";






const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Molinka — Digitale Produkte & Shopware",
  description: "Digitale Produkte, Shopware-Lösungen und persönlicher Support für moderne Projekte.",
  manifest: "./app/manifest.json",
  
};






export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body suppressHydrationWarning className={`${manrope.variable} ${fraunces.variable} flex min-h-screen flex-col antialiased`}>
        <StorefrontLayout header={<Header />} footer={<Footer />} cart={<CartDrawer />}>
          {children}
        </StorefrontLayout>
        <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

"use client";

import type { ReactNode } from "react";
import { useSelectedLayoutSegment } from "next/navigation";

export default function StorefrontLayout({
  children,
  header,
  footer,
  cart,
}: Readonly<{
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
  cart: ReactNode;
}>) {
  const isMaison = useSelectedLayoutSegment() === "maison";

  return (
    <>
      {!isMaison && header}
      <main className="mx-auto w-full flex-1">{children}</main>
      {!isMaison && footer}
      {!isMaison && cart}
    </>
  );
}

import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ChatWidget from "@/app/components/ChatWidget";
import HeroCarousel from "@/app/components/HeroCarousel";
import { getMediaUrl, getShopwareApiBase } from "@/lib/shopwareStorefront";

export const dynamic = "force-dynamic";


export default function HomePage() {
  return <>
    <div className="bg-[#f7f5f2]">
      <ChatWidget />
      <HeroCarousel />
      <section id="featured" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-16 sm:px-6"><div className="mb-8 flex items-end justify-between"><div><p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#c8a97e]">Unsere Auswahl</p><h2 className="font-display text-3xl font-medium text-[#0d0d0d]">Featured Products</h2></div><span className="text-sm text-[#888888]">4 Produkte</span></div><div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {/* Übergibt jedes Produkt einzeln an die Produktkarten-Komponente. */}
      </div></section>

      <section id="sale" className="mx-4 mb-16 max-w-7xl overflow-hidden bg-[#0d0d0d] sm:mx-6 lg:mx-auto"><div className="grid lg:grid-cols-2"><div className="flex flex-col justify-center px-10 py-14 lg:py-16"><p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#c8a97e]">Limitierte Auswahl</p><h2 className="font-display text-4xl font-medium text-white">Weniger suchen.<br /><em>Mehr umsetzen.</em></h2><p className="mt-4 max-w-xs text-sm leading-relaxed text-[#888888]">Starte mit Lösungen, die nicht nur funktionieren, sondern sich auch richtig anfühlen.</p><Link href="/shoppen" className="mt-6 self-start bg-[#c8a97e] px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition hover:bg-[#a8895e]">Shop entdecken</Link></div><div className="hidden min-h-64 bg-cover bg-center opacity-60 lg:block" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop&auto=format)" }} /></div></section>

      <section className="mx-auto mb-16 max-w-7xl border-y border-[#e5e1dc] px-4 py-8 sm:px-6"><div className="grid grid-cols-2 gap-8 lg:grid-cols-4"><div className="text-center"><div className="mb-2 text-2xl">↗</div><p className="text-sm font-semibold">Schneller Start</p><p className="text-xs text-[#888888]">Direkt einsetzbare Lösungen</p></div><div className="text-center"><div className="mb-2 text-2xl">↩</div><p className="text-sm font-semibold">Faire Rückgabe</p><p className="text-xs text-[#888888]">30 Tage Zeit zum Prüfen</p></div><div className="text-center"><div className="mb-2 text-2xl">◇</div><p className="text-sm font-semibold">Sicher bezahlen</p><p className="text-xs text-[#888888]">Geschützter Checkout</p></div><div className="text-center"><div className="mb-2 text-2xl">✦</div><p className="text-sm font-semibold">Persönlicher Support</p><p className="text-xs text-[#888888]">Mo–Fr, 9–18 Uhr</p></div></div></section>

      <section className="bg-[#ede9e4] px-4 py-16 text-center"><div className="mx-auto max-w-xl"><p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#c8a97e]">Bleib auf dem Laufenden</p><h2 className="font-display text-3xl font-medium">Die Molinka Community</h2><p className="mt-3 text-sm leading-relaxed text-[#888888]">Neue Produkte, praktische Tipps und Inspiration direkt in dein Postfach.</p><form className="mx-auto mt-6 flex max-w-sm gap-2"><input type="email" required placeholder="deine@email.de" className="min-w-0 flex-1 bg-white px-4 py-3 text-sm outline-none placeholder:text-[#888888] focus:ring-1 focus:ring-[#0d0d0d]" /><button type="submit" className="bg-[#0d0d0d] px-5 py-3 text-xs font-medium uppercase tracking-wider text-white transition hover:bg-[#3a3a3a]">Anmelden</button></form><p className="mt-3 text-xs text-[#888888]">Kein Spam. Jederzeit abbestellbar.</p></div></section>
    </div>
    <Analytics /><SpeedInsights />
  </>;
}


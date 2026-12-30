import Link from "next/link";
import type { ReactNode } from "react";

export const accountAction = {
  minHeight: 48,
  borderRadius: "12px",
  backgroundColor: "#27211c",
  color: "#fff",
  boxShadow: "none",
  fontFamily: "inherit",
  fontWeight: 700,
  textTransform: "none",
  "&:hover": { backgroundColor: "#47382c", boxShadow: "none" },
  "&.Mui-focusVisible": { outline: "2px solid #8a5b30", outlineOffset: "3px" },
  "&.Mui-disabled": { backgroundColor: "#e7ded4", color: "#615347" },
} as const;

const accountRoutes = [
  { href: "/anmelden", label: "Anmelden", mode: "login" },
  { href: "/registrieren", label: "Registrieren", mode: "register" },
] as const;

export default function AccountEntry({
  mode,
  title,
  description,
  children,
}: Readonly<{
  mode: (typeof accountRoutes)[number]["mode"];
  title: string;
  description: string;
  children: ReactNode;
}>) {
  return (
    <section aria-labelledby="account-title" className="px-4 pb-10 pt-3 sm:px-6 sm:pb-16 sm:pt-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#655448] hover:underline sm:mb-4">
          <span aria-hidden="true">←</span> Zur Startseite
        </Link>
        <div className="grid overflow-hidden rounded-2xl border border-[#ded4c8] bg-[#fffdfa] shadow-[0_16px_48px_rgba(38,28,20,0.07)] lg:grid-cols-[0.78fr_1.22fr]">
          <aside className="relative hidden overflow-hidden bg-linear-to-br from-[#231c17] to-[#453426] px-8 py-10 text-white lg:block xl:px-10">
            <svg aria-hidden="true" viewBox="0 0 300 300" className="pointer-events-none absolute -bottom-22 -left-24 size-96 text-[#c8a97e]" fill="none" stroke="currentColor" strokeOpacity=".27">
              <circle cx="150" cy="150" r="72" />
              <circle cx="150" cy="150" r="96" />
              <circle cx="150" cy="150" r="120" />
              <circle cx="150" cy="150" r="144" />
            </svg>
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#e3c7a4]">Molinka · Kundenkonto</p>
              <p className="mt-6 max-w-xs font-display text-4xl leading-tight">Alles Wichtige an einem Ort.</p>
              <ul className="mt-8 divide-y divide-white/20 border-y border-white/20 text-sm text-[#f1e4d7]">
                {["Bestellungen im Überblick", "Gespeicherte Rechnungsadresse", "Schnellerer Checkout"].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 py-3">
                    <span aria-hidden="true" className="text-[#e3c7a4]">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="min-w-0 px-4 py-5 sm:p-8 lg:p-10">
            <nav aria-label="Kundenkonto" className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-[#e1d7cb] bg-[#f3eee7] p-1">
              {accountRoutes.map((route) => (
                <Link
                  key={route.mode}
                  href={route.href}
                  aria-current={mode === route.mode ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-lg px-2 text-center text-sm font-bold ${mode === route.mode ? "bg-[#fffdfa] text-[#25201b] shadow-sm" : "text-[#655448] hover:bg-[#e9e0d5]"}`}
                >
                  {route.label}
                </Link>
              ))}
            </nav>
            <h1 id="account-title" className="font-display text-3xl leading-tight tracking-tight text-[#25201b] sm:text-4xl">{title}</h1>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-[#655448]">{description}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    eyebrow: "Shopware, neu gedacht",
    title: "Dein Projekt.",
    accent: "Schön gelöst.",
    description:
      "Durchdachte Shopware-Lösungen und digitale Produkte, die deinen Alltag leichter machen.",
    image: "/hero/hero-shopware.svg",
    imageAlt: "Illustration eines digitalen Shopware-Produktshops auf einem Bildschirm",
  },
  {
    eyebrow: "Mehr Zeit fürs Wesentliche",
    title: "Weniger Routine.",
    accent: "Mehr Fokus.",
    description:
      "Entdecke clevere Erweiterungen und Automationen für deinen nächsten Schritt.",
    image: "/hero/hero-automation.svg",
    imageAlt: "Illustration eines übersichtlichen Automations-Dashboards",
  },
  {
    eyebrow: "Persönlich an deiner Seite",
    title: "Ideen werden.",
    accent: "Digitale Lösungen.",
    description:
      "Finde die passende Unterstützung für dein Shopware- oder Frontend-Projekt.",
    image: "/hero/hero-mentoring.svg",
    imageAlt: "Illustration eines digitalen Mentoring-Arbeitsplatzes",
  },
];

const slideInterval = 1600;

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideInterval);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function showPreviousSlide() {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % slides.length);
  }

  function handleTouchEnd(touchEndX: number | null) {
    if (touchStartX.current === null || touchEndX === null) return;

    const swipeDistance = touchEndX - touchStartX.current;
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        showPreviousSlide();
      } else {
        showNextSlide();
      }
    }
    touchStartX.current = null;
  }

  return (
    <section
      aria-label="Ausgewählte Molinka-Lösungen"
      aria-roledescription="Karussell"
      className="relative overflow-hidden bg-[#111111] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto grid min-h-[620px] max-w-7xl grid-cols-1 lg:grid-cols-2">
        <div
          className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20"
          aria-live="off"
        >
          <div className="min-h-[255px] sm:min-h-[290px]">
            {slides.map((slide, index) => (
              <div
                key={slide.eyebrow}
                aria-hidden={activeSlide !== index}
                className={`transition-opacity duration-700 ${
                  activeSlide === index
                    ? "relative opacity-100"
                    : "pointer-events-none absolute opacity-0"
                }`}
              >
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#c8a97e]">
                  {slide.eyebrow}
                </p>
                <h1 className="font-display text-5xl font-medium leading-[1.04] sm:text-6xl">
                  {slide.title}
                  <br />
                  <em>{slide.accent}</em>
                </h1>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-[#a8a8a8]">
                  {slide.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/shoppen"
                    className="bg-[#c8a97e] px-7 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#a8895e]"
                  >
                    Jetzt entdecken
                  </Link>
                  <Link
                    href="/#featured"
                    className="border border-white/30 px-7 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:border-white/70"
                  >
                    Produkte ansehen
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex items-center gap-2" aria-label="Karussell-Folien">
            {slides.map((slide, index) => (
              <button
                key={slide.eyebrow}
                type="button"
                aria-label={`Folie ${index + 1}: ${slide.eyebrow}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
                className="group flex h-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a97e]"
              >
                <span
                  className={`h-1 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-10 bg-[#c8a97e]"
                      : "w-4 bg-white/35 group-hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs tabular-nums text-white/55">
              0{activeSlide + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        <div
          className="relative min-h-[300px] overflow-hidden sm:min-h-[440px] lg:min-h-[620px]"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            handleTouchEnd(event.changedTouches[0]?.clientX ?? null);
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              aria-hidden={activeSlide !== index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                activeSlide === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={activeSlide === index ? slide.imageAlt : ""}
                fill
                priority={index === 0}
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/20 via-transparent to-[#111111]/10" />
            </div>
          ))}

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#111111]/55 to-transparent px-5 pb-5 pt-14 sm:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/75">
              Molinka · Digitale Lösungen
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Vorherige Folie"
                onClick={showPreviousSlide}
                className="flex size-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a97e]"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Nächste Folie"
                onClick={showNextSlide}
                className="flex size-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a97e]"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

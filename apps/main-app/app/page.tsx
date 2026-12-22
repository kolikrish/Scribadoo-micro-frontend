"use client";

import Link from "next/link";
import Image from "next/image";
import { SiteFooter } from "@repo/ui";
import { SmoothScrollProvider } from "@/components/landing/smooth-scroll-provider";
import { LandingMotionSections } from "@/components/landing/landing-motion-sections";

const NAV_LINKS = [
  { href: "#start", label: "Start Here", active: true },
  { href: "#benefits", label: "Benefits", active: false },
  { href: "#workflow", label: "Process", active: false },
  { href: "#compare", label: "Compare", active: false },
  { href: "#faqs", label: "FAQs", active: false },
];

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Scribadoo",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Digital attendance register, monthly fee ledger, digital receipt generator, and WhatsApp reminder tool built for tuition teachers and coaching classes.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen flex flex-col bg-[#F3F5F9] text-[#111315] selection:bg-[#4C6FFF]/15">
        {/* Floating Centered Pill Navbar */}
        <header className="sticky top-0 z-40 w-full pt-4 pb-2 px-4 sm:px-6 pointer-events-none">
          <div className="pointer-events-auto max-w-4xl mx-auto h-14 px-3 sm:px-4 rounded-full bg-white/95 backdrop-blur-md border border-[#E5E9F0] shadow-[0_8px_28px_rgba(15,23,42,0.05)] flex items-center justify-between gap-3">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 pl-0.5 hover:opacity-85 transition-opacity"
            >
              <span className="w-8 h-8 rounded-full bg-[#8CE0DF] border border-[#5CCED6]/40 flex items-center justify-center shrink-0">
                <Image
                  src="/dark-app-icon.webp"
                  alt="Scribadoo"
                  width={18}
                  height={18}
                  priority
                  className="h-[18px] w-[18px] object-contain"
                />
              </span>
              <span className="font-heading text-sm font-medium tracking-tight text-[#111315]">
                Scribadoo
              </span>
            </Link>

            {/* Center links */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-5 lg:gap-6"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm transition-colors py-1 ${
                    item.active
                      ? "text-[#111315] font-medium"
                      : "text-[#64748B] hover:text-[#111315] font-medium"
                  }`}
                >
                  {item.label}
                  {item.active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#111315]"
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Right CTA — opens dashboard directly */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="/dashboard"
                className="h-9 inline-flex items-center px-4 rounded-full bg-[#4C6FFF] bg-gradient-to-r from-[#5B77FF] to-[#3552F2] hover:from-[#3F5DF5] hover:to-[#2843D6] text-white text-[13px] font-medium transition-colors shadow-xs shadow-[#4C6FFF]/25"
              >
                Open Dashboard
              </a>
            </div>
          </div>
        </header>

        {/* Main Landing Content */}
        <main className="flex-1 w-full">
          <LandingMotionSections />
        </main>

        {/* Footer */}
        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  );
}


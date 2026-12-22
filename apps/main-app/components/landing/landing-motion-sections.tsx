"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  ChevronRight,
  ChevronDown,
  Check,
  Wallet,
  Calendar,
  Users,
  Plus,
} from "lucide-react";
import { PointerFillLink } from "./pointer-fill-link";

const TEACHING_BEATS = [
  {
    numeral: "6:59",
    unit: "pm",
    label: "Start of class",
    title: "Take attendance before picking up the marker.",
    body: "Every student in the batch starts marked present. Tap only the absentees, save the roll call, and optionally notify absent students' parents on WhatsApp.",
  },
  {
    numeral: "01",
    unit: "st",
    label: "Start of the month",
    title: "Monthly fee bills are ready automatically.",
    body: "Scribadoo calculates each student's monthly fee across their enrolled batches, applies any custom sibling or scholarship fee, and separates paid from pending dues.",
  },
  {
    numeral: "8:45",
    unit: "pm",
    label: "After the last batch",
    title: "Follow up on pending fees without phone calls.",
    body: "Open your pending dues list and tap Remind. WhatsApp opens with a polite, pre-written message containing the student's name, billing month, and exact balance due.",
  },
];

const COMPARE_ROWS = [
  {
    task: "Daily attendance",
    paper: "Calling out every name from a notebook",
    scribadoo: "Tap only absent or late students and save",
  },
  {
    task: "Monthly fee totals",
    paper: "Calculating batch fees and sibling discounts by hand",
    scribadoo: "Auto-calculated on the 1st for active students",
  },
  {
    task: "Partial & pending dues",
    paper: "Flipping back through pages to check who paid half",
    scribadoo: "Instant ledger showing paid, partial, and overdue",
  },
  {
    task: "Parent follow-ups",
    paper: "Awkward phone calls or typing texts manually",
    scribadoo: "One-tap WhatsApp draft with exact balance",
  },
  {
    task: "Payment receipts",
    paper: "Handwritten slips that easily get lost",
    scribadoo: "Numbered digital receipt ready to share anytime",
  },
];

const FAQS = [
  {
    q: "Do I need to sign up or create an account to use Scribadoo?",
    a: "No. Open the dashboard directly from the homepage — there is no login or server setup. Your batches, students, attendance, and fee records save directly in your browser's IndexedDB.",
  },
  {
    q: "Is my student and parent data sent to an external database?",
    a: "No. All records stay locally inside your browser workspace on your device. WhatsApp reminder links only open when you click them.",
  },
  {
    q: "Does Scribadoo come with sample data so I can explore?",
    a: "Yes. On your first visit, starter batches, students, attendance records, fee entries, and payment receipts are automatically seeded so you can explore the full dashboard immediately.",
  },
  {
    q: "How much does Scribadoo cost?",
    a: "Scribadoo is completely free for independent tuition teachers and coaching classes.",
  },
];

const MINI_BARS = [36, 56, 44, 72, 50, 92, 62, 84, 46, 68, 58, 42];

export function LandingMotionSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".hero-tilt-card", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        delay: 0.22,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentBeat = TEACHING_BEATS[activeBeat];

  return (
    <div ref={containerRef} className="w-full flex flex-col">
      {/* SECTION 1: Centered Hero matching download (1).jpg layout in design.jpg light palette */}
      <section
        id="start"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20 flex flex-col items-center text-center"
      >
        {/* Top Announcement Pill */}
        <a
          href="#benefits"
          className="hero-stagger inline-flex items-center gap-2 p-1 pr-3.5 rounded-full bg-white border border-[#E5E9F0] shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-[#CBD5E1] transition-colors mb-7"
        >
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#111315] text-white text-[11px] font-medium">
            <span>New</span>
          </span>
          <span className="text-xs text-[#64748B]">
            Runs offline in your browser ·{" "}
            <span className="text-[#111315] underline underline-offset-2 font-medium">
              IndexedDB
            </span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
        </a>

        {/* Centered 2-line Headline with Aqua/Cobalt Highlighted Pill Word */}
        <h1
          className="hero-stagger font-heading font-light tracking-[-0.035em] leading-[1.12] text-[#111315] max-w-4xl"
          style={{ fontSize: "clamp(2.35rem, 5.4vw, 4.4rem)" }}
        >
          <span className="block">A class register that</span>
          <span className="block mt-1">
            works like an{" "}
            <span className="inline-flex items-center px-3.5 sm:px-5 py-0.5 sm:py-1 rounded-2xl bg-[#E8F7F7] border border-[#7BD9DC]/45 text-[#3552F2] font-light shadow-2xs">
              Assistant
            </span>
          </span>
        </h1>

        {/* Centered Subtitle */}
        <p className="hero-stagger mt-5 text-sm sm:text-base text-[#64748B] leading-relaxed max-w-xl">
          Great tuition classes deserve a tool that does it all, from fast daily roll calls and automatic fee ledgers to WhatsApp parent reminders.
        </p>

        {/* Centered Dual Pill CTAs */}
        <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3">
          <PointerFillLink href="/dashboard" variant="cobalt">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Dashboard</span>
          </PointerFillLink>
          <PointerFillLink href="/batches" variant="secondary">
            <span>View Batches</span>
          </PointerFillLink>
        </div>

        {/* 3 Tilted Floating Bento Showcase Cards (exact download (1).jpg visual rhythm) */}
        <div className="mt-14 sm:mt-16 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch text-left">
          {/* Card 1 — Tilted Left */}
          <div className="hero-tilt-card bg-white border border-[#E5E9F0] rounded-[28px] p-5 shadow-[0_14px_38px_rgba(15,23,42,0.06)] flex flex-col justify-between gap-6 transition-transform duration-300 md:-rotate-[2.5deg] hover:rotate-0 hover:-translate-y-1">
            <div className="h-36 rounded-2xl bg-[#F3F5F9] border border-[#E5E9F0] p-4 flex items-center justify-end overflow-hidden">
              <div className="flex items-center gap-2.5 bg-white border border-[#E5E9F0] rounded-full py-2 pl-4 pr-2 shadow-sm -mr-1">
                <span className="text-xs text-[#94A3B8] whitespace-nowrap">
                  Math 10th · 6 PM
                </span>
                <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#4C6FFF] bg-gradient-to-r from-[#5B77FF] to-[#3552F2] text-white text-xs font-medium whitespace-nowrap">
                  <Plus className="w-3 h-3" />
                  Create Batch
                </span>
              </div>
            </div>

            <div className="space-y-1.5 px-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                We make it easy
              </span>
              <p className="text-sm text-[#64748B] leading-relaxed">
                <span className="text-[#111315] font-medium">
                  Click. Type. Your batch is live.
                </span>{" "}
                No spreadsheets or paper registers.
              </p>
            </div>
          </div>

          {/* Card 2 — Center Upright Elevated */}
          <div className="hero-tilt-card bg-white border border-[#E5E9F0] rounded-[28px] p-5 shadow-[0_18px_46px_rgba(15,23,42,0.08)] flex flex-col justify-between gap-6 transition-transform duration-300 md:-translate-y-3 hover:-translate-y-4">
            <div className="h-36 rounded-2xl bg-[#F3F5F9] border border-[#E5E9F0] p-3.5 flex flex-col justify-center gap-2.5 overflow-hidden relative">
              <div className="ml-8 bg-white/80 border border-[#E5E9F0] rounded-2xl p-2.5 flex items-center gap-2 opacity-80">
                <span className="w-6 h-6 rounded-full bg-[#4C6FFF] text-white text-[10px] font-semibold flex items-center justify-center shrink-0">
                  P
                </span>
                <span className="text-[11px] text-[#64748B] truncate">
                  Reminder drafted for Priya Sharma
                </span>
              </div>

              <div className="mr-3 bg-white border border-[#E5E9F0] rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#7BD9DC] text-[#111315] text-[10px] font-semibold flex items-center justify-center shrink-0">
                    A
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#111315] truncate">
                      Aryan Patel
                    </div>
                    <div className="text-[10px] text-[#64748B] truncate">
                      ₹2,500 received · Receipt ready
                    </div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#111315] text-white text-[9px] font-medium shrink-0">
                  Paid
                </span>
              </div>
            </div>

            <div className="space-y-1.5 px-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                Built for parents
              </span>
              <p className="text-sm text-[#64748B] leading-relaxed">
                <span className="text-[#111315] font-medium">
                  Polite updates in one tap.
                </span>{" "}
                Clear WhatsApp drafts with exact dues.
              </p>
            </div>
          </div>

          {/* Card 3 — Tilted Right */}
          <div className="hero-tilt-card bg-white border border-[#E5E9F0] rounded-[28px] p-5 shadow-[0_14px_38px_rgba(15,23,42,0.06)] flex flex-col justify-between gap-6 transition-transform duration-300 md:rotate-[2.5deg] hover:rotate-0 hover:-translate-y-1">
            <div className="h-36 rounded-2xl bg-[#F3F5F9] border border-[#E5E9F0] p-4 relative overflow-hidden flex items-end justify-center gap-3">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-1/2 border-t border-dashed border-[#CBD5E1]"
              />
              <div className="w-7 h-14 rounded-t-lg bg-[#E2E8F0] relative z-10" />
              <div className="w-7 h-20 rounded-t-lg bg-[#CBD5E1]/80 relative z-10" />
              <div className="w-8 h-28 rounded-t-lg bg-[#7BD9DC] bg-gradient-to-b from-[#A2EAE7] to-[#58C8CE] shadow-md shadow-[#58C8CE]/30 relative z-10" />
              <div className="w-7 h-16 rounded-t-lg bg-[#CBD5E1]/80 relative z-10" />
              <div className="w-7 h-12 rounded-t-lg bg-[#E2E8F0] relative z-10" />
            </div>

            <div className="space-y-1.5 px-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                We give you tools
              </span>
              <p className="text-sm text-[#64748B] leading-relaxed">
                <span className="text-[#111315] font-medium">
                  See who&apos;s present and what&apos;s due.
                </span>{" "}
                Clear turnout trends every week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Benefits Cards in design.jpg's Exact Dark / Aqua / Cobalt Mini-Visual Style */}
      <section
        id="benefits"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3552F2]">
              Benefits
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-light text-[#111315] tracking-tight mt-1">
              Built like your dashboard.
            </h2>
          </div>
          <p className="text-sm text-[#64748B] max-w-md">
            Clean light surfaces, clear visual summaries, and zero clutter across attendance, fees, and student profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Benefit 1 — Dark Sparkline Preview */}
          <div className="bg-white border border-[#E5E9F0] rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                <Wallet className="w-3.5 h-3.5" />
              </span>
              <h3 className="font-heading text-lg font-light text-[#111315]">
                Monthly fee ledger
              </h3>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Dues calculate automatically from batch fees and sibling discounts—separating paid, partial, and pending accounts.
            </p>
            <div className="h-24 rounded-2xl bg-[#16181B] p-3 relative overflow-hidden flex items-end justify-end">
              <svg
                viewBox="0 0 180 64"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="landingDarkArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7BD9DC" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#7BD9DC" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,48 L30,40 L60,46 L90,22 L120,30 L150,18 L180,22 L180,64 L0,64 Z"
                  fill="url(#landingDarkArea)"
                />
                <path
                  d="M0,48 L30,40 L60,46 L90,22 L120,30 L150,18 L180,22"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.6"
                />
                <circle cx="150" cy="18" r="3" fill="#FFFFFF" />
              </svg>
              <span className="relative z-10 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] text-white font-medium">
                Auto-calculated
              </span>
            </div>
          </div>

          {/* Benefit 2 — Aqua Histogram Preview */}
          <div className="bg-white border border-[#E5E9F0] rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                <Users className="w-3.5 h-3.5" />
              </span>
              <h3 className="font-heading text-lg font-light text-[#111315]">
                Daily attendance
              </h3>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Everyone starts marked present. Mark only absentees or late arrivals, add optional notes, and track weekly turnout.
            </p>
            <div className="h-24 rounded-2xl bg-[#7BD9DC] bg-gradient-to-br from-[#A2EAE7] via-[#7BD9DC] to-[#58C8CE] p-3 flex items-end gap-1.5">
              <div className="flex-1 h-full flex items-end gap-1">
                {MINI_BARS.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${
                      i === 5 ? "bg-white" : "bg-white/45"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-[#181A1D] text-white text-[10px] font-medium shrink-0">
                92% avg
              </span>
            </div>
          </div>

          {/* Benefit 3 — Cobalt Curve Preview */}
          <div className="bg-white border border-[#E5E9F0] rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                <Calendar className="w-3.5 h-3.5" />
              </span>
              <h3 className="font-heading text-lg font-light text-[#111315]">
                WhatsApp reminders
              </h3>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Send polite, pre-filled fee reminders and absence updates directly through WhatsApp with the student&apos;s exact balance.
            </p>
            <div className="h-24 rounded-2xl bg-[#4C6FFF] bg-gradient-to-br from-[#748DFF] via-[#4C6FFF] to-[#3552F2] p-3 relative overflow-hidden flex items-start justify-end">
              <svg
                viewBox="0 0 180 64"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0,56 C38,54 58,28 96,28 L180,28"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <circle cx="128" cy="28" r="3.5" fill="#FFFFFF" />
              </svg>
              <span className="relative z-10 px-2.5 py-0.5 rounded-full bg-white text-[#3552F2] text-[10px] font-semibold">
                1-tap draft
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Interactive Teaching Day Process */}
      <section
        id="workflow"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
      >
        <div className="bg-white border border-[#E5E9F0] rounded-[28px] p-6 sm:p-10 lg:p-12 flex flex-col gap-8 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3552F2]">
                Process
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-light text-[#111315] mt-1">
                A normal teaching day with Scribadoo
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-[#F3F5F9] border border-[#E5E9F0] self-start sm:self-auto">
              {TEACHING_BEATS.map((beat, idx) => (
                <button
                  key={beat.numeral}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  className={`h-8 px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activeBeat === idx
                      ? "bg-[#111315] text-white"
                      : "text-[#64748B] hover:text-[#111315]"
                  }`}
                >
                  {beat.numeral} {beat.unit}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#EEF2F6] overflow-hidden">
            <div
              className="h-full bg-[#4C6FFF] bg-gradient-to-r from-[#748DFF] to-[#3552F2] rounded-full transition-all duration-300"
              style={{ width: `${((activeBeat + 1) / TEACHING_BEATS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center py-2">
            <div className="lg:col-span-4 flex items-baseline gap-2">
              <span
                className="font-heading font-light text-[#111315] tracking-[-0.04em] leading-none font-mono"
                style={{ fontSize: "clamp(4rem, 8vw, 6.2rem)" }}
              >
                {currentBeat.numeral}
              </span>
              <span className="font-heading text-xl font-light text-[#4C6FFF]">
                {currentBeat.unit}
              </span>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-[#E8F7F7] text-[#0E7490] text-xs font-medium">
                {currentBeat.label}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-light text-[#111315] tracking-tight leading-snug">
                {currentBeat.title}
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-2xl">
                {currentBeat.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Paper vs Scribadoo Comparison */}
      <section
        id="compare"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
      >
        <div className="flex flex-col gap-2 max-w-2xl mb-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3552F2]">
            Compare
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-light text-[#111315] tracking-tight">
            Why teachers switch from paper registers.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B]">
            Every feature replaces a slow manual habit with a fast browser-first workflow.
          </p>
        </div>

        <div className="bg-white border border-[#E5E9F0] rounded-[24px] overflow-hidden">
          <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 bg-[#F8FAFC] border-b border-[#E5E9F0] text-xs font-semibold text-[#64748B]">
            <div className="md:col-span-3">Routine task</div>
            <div className="md:col-span-4">Paper notebook</div>
            <div className="md:col-span-5 text-[#111315]">With Scribadoo</div>
          </div>

          <div className="divide-y divide-[#F1F4F8]">
            {COMPARE_ROWS.map((row) => (
              <div
                key={row.task}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 hover:bg-[#F8FAFC] transition-colors items-center"
              >
                <div className="md:col-span-3 text-sm font-medium text-[#111315]">
                  {row.task}
                </div>
                <div className="md:col-span-4 text-xs sm:text-sm text-[#64748B]">
                  <span className="md:hidden font-medium text-[#94A3B8]">Paper: </span>
                  {row.paper}
                </div>
                <div className="md:col-span-5 flex items-center gap-2 text-xs sm:text-sm text-[#111315]">
                  <span className="w-5 h-5 rounded-full bg-[#E8F7F7] text-[#0E7490] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{row.scribadoo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs + Cobalt-Glow Final CTA */}
      <section
        id="faqs"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left: FAQs Accordion */}
        <div className="lg:col-span-7 bg-white border border-[#E5E9F0] rounded-[24px] p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3552F2]">
              FAQs
            </span>
            <h2 className="font-heading text-2xl font-light text-[#111315] mt-1">
              Common questions
            </h2>
          </div>

          <div className="divide-y divide-[#F1F4F8]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#111315]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#3552F2]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Cobalt-Glow Final CTA Card (matching design.jpg's glowing left bento card) */}
        <div className="lg:col-span-5 bg-[#DCE4FF] bg-gradient-to-b from-white via-[#E5EBFF] to-[#5D79FF] border border-[#E5E9F0] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[300px]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5E9F0] text-[11px] font-medium text-[#111315] shadow-2xs relative z-10">
            <Sparkles className="w-3 h-3 text-[#4C6FFF]" />
            <span>Free for teachers</span>
          </div>

          <div className="space-y-3 relative z-10 my-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-light text-[#111315] tracking-tight leading-snug">
              Ready to organize your classes?
            </h2>
            <p className="text-xs sm:text-sm text-[#1E293B]/80 max-w-sm mx-auto leading-relaxed">
              Launch your local teacher workspace, explore starter data, and manage attendance and fees in one clean dashboard.
            </p>
          </div>

          <div className="relative z-10 w-full max-w-xs">
            <PointerFillLink
              href="/dashboard"
              variant="primary"
              className="w-full h-11"
            >
              <span>Open Dashboard</span>
            </PointerFillLink>
          </div>
        </div>
      </section>
    </div>
  );
}

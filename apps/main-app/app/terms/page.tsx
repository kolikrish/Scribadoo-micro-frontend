import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@repo/ui";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for using Scribadoo to manage tuition batches, attendance, and monthly fee records.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F9] text-[#111315]">
      <header className="sticky top-0 z-40 w-full pt-4 pb-2 px-4 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-4xl mx-auto h-14 px-3 sm:px-4 rounded-full bg-white/95 backdrop-blur-md border border-[#E5E9F0] shadow-[0_8px_28px_rgba(15,23,42,0.05)] flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity pl-0.5"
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
            <span className="font-heading text-sm font-medium text-[#111315]">
              Scribadoo
            </span>
          </Link>

          <Link
            href="/"
            className="h-9 flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#111315] font-medium px-3.5 rounded-full hover:bg-[#F3F5F9] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <article className="bg-white border border-[#E5E9F0] rounded-[28px] p-6 sm:p-10 flex flex-col gap-8 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
          <header className="flex flex-col gap-3 pb-6 border-b border-[#F1F4F8]">
            <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
              Last updated: November 26, 2026
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-[#111315]">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              By accessing or using Scribadoo, you agree to these Terms of Service. Please read them carefully before creating a teacher workspace.
            </p>
          </header>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              1. Use of the Service
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Scribadoo provides a digital register for tuition teachers, tutors, and coaching classes to organize batches, record daily attendance, track monthly fee payments, and prepare parent reminders. You may use the service only for lawful educational and administrative purposes.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              2. Account &amp; Workspace Responsibility
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              You are responsible for maintaining access to the device and browser profile used for your Scribadoo workspace and for backing up any records stored locally in your browser.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              3. Student &amp; Parent Data
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              When you add student profiles or parent phone numbers to Scribadoo, you confirm that you have the necessary permission from the parent, guardian, or institution to maintain those records and contact them regarding attendance and tuition fees.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              4. Acceptable Use
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              <li>Do not attempt to access, probe, or disrupt workspaces belonging to other teachers.</li>
              <li>Do not use automated bots, scrapers, or abusive traffic against the application or database.</li>
              <li>Do not use WhatsApp reminder links to send spam or unsolicited commercial messages unrelated to your classes.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              5. Financial Records &amp; Disclaimers
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Scribadoo is a record-keeping and fee-tracking tool—it does not process payments, hold funds, or act as a payment gateway. You are responsible for verifying actual Cash, UPI, or bank transfers received and for any tax or accounting obligations applicable to your teaching practice.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              6. Availability &amp; Updates
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Scribadoo is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We continuously improve the platform and may update features or these Terms from time to time. Continued use after an update constitutes acceptance of the revised Terms. For questions, contact us via{" "}
              <a
                href="https://iamkrishh.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#111315] hover:text-[#3552F2]"
              >
                krishh
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

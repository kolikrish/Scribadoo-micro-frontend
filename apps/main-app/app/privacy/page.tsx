import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@repo/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Scribadoo collects, stores, and protects teacher, student, attendance, and fee records.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Scribadoo is built for independent tuition teachers and coaching classes. This policy explains what data we collect, how it is stored, and how your class records remain private to your workspace.
            </p>
          </header>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              1. Information We Collect
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              We collect only the information needed to run your digital tuition register:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              <li>
                <strong className="text-[#111315] font-medium">Workspace profile:</strong> When you sign in locally, we save the display name and email you enter in your browser&apos;s local storage to personalize your teacher workspace.
              </li>
              <li>
                <strong className="text-[#111315] font-medium">Class &amp; student records:</strong> Information you choose to enter, including batch names, schedules, student names, grades, parent names, parent phone numbers, attendance statuses, notes, fee cycles, and payment receipts.
              </li>
              <li>
                <strong className="text-[#111315] font-medium">Local session storage:</strong> Browser storage used to keep your workspace session active across pages and zones.
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              2. How We Use Your Data
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              <li>To display and manage your batches, daily attendance roll calls, and student profiles.</li>
              <li>To automatically calculate monthly fee ledgers, custom sibling/fee overrides, and numbered payment receipts.</li>
              <li>To pre-fill WhatsApp message drafts when you explicitly click a reminder or absence notification button. Scribadoo never sends automated messages on your behalf.</li>
            </ul>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              We do not sell, rent, or share your student or parent contact data with advertisers, data brokers, or third parties for marketing.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              3. Local Browser Storage &amp; Isolation
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Your workspace data is stored locally in your browser via IndexedDB and scoped to your local workspace identifier. Records remain on your device and are not transmitted to external authentication or database servers.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              4. External Integrations
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Scribadoo operates locally in your browser and only opens external links when you request them:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              <li><strong className="text-[#111315] font-medium">Browser IndexedDB &amp; localStorage:</strong> Local persistence for batches, students, attendance, fees, receipts, and session state.</li>
              <li><strong className="text-[#111315] font-medium">WhatsApp:</strong> Opened via standard links only when you initiate a message from your device.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-light tracking-tight text-[#111315]">
              5. Your Control &amp; Data Deletion
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              You own the records you enter into Scribadoo. You can edit, archive, or permanently delete students, batches, and fee entries directly inside your dashboard at any time. To request full deletion of your account and associated workspace data, please reach out via the contact details on{" "}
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

export function SiteFooter() {
  return (
    <footer className="w-full bg-white mt-14 py-10 px-6 sm:px-10 lg:px-14 border-t border-[#E5E9F0] text-sm text-[#64748B]">
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
            <a href="/" className="flex items-center gap-2 hover:opacity-85 transition-opacity">
              <span className="w-7 h-7 rounded-full bg-[#8CE0DF] border border-[#5CCED6]/40 flex items-center justify-center shrink-0">
                <img
                  src="/dark-app-icon.webp"
                  alt="Scribadoo"
                  width={16}
                  height={16}
                  className="h-4 w-4 object-contain"
                />
              </span>
              <span className="font-heading text-sm font-medium text-[#111315]">
                Scribadoo
              </span>
            </a>
            <span className="text-xs sm:text-sm text-[#64748B]">
              Attendance and fee management for tuition teachers.
            </span>
          </div>

          <nav aria-label="Legal" className="flex items-center gap-5 text-xs sm:text-sm">
            <a
              href="/privacy"
              className="hover:text-[#111315] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-[#111315] transition-colors"
            >
              Terms of Service
            </a>
          </nav>
        </div>

        <div className="pt-5 border-t border-[#F1F4F8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <span>
            Built &amp; designed by{" "}
            <a
              href="https://iamkrishh.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[#111315] hover:text-[#3552F2] transition-colors font-medium"
            >
              Krishh
            </a>
          </span>
          <span className="text-[#94A3B8]">&copy; 2026 Scribadoo</span>
        </div>
      </div>
    </footer>
  );
}

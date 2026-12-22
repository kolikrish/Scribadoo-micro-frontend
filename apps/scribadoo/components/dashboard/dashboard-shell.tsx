"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@repo/local-db";
import { useDashboard } from "@/context/dashboard-context";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Search,
  CheckSquare,
  CreditCard,
  ArrowRight,
  ExternalLink,
  Plus,
} from "lucide-react";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile } = useUser();
  const { students, batches } = useDashboard();

  const [searchOpen, setSearchOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { fullName, email, initials } = useMemo(() => {
    const name = profile?.fullName || user?.email?.split("@")[0] || "Tuition Teacher";
    const mail = profile?.email || user?.email || "";
    const inits =
      name
        .split(" ")
        .map((w) => w[0])
        .filter(Boolean)
        .join("")
        .toUpperCase()
        .slice(0, 2) || "TT";
    return { fullName: name, email: mail, initials: inits };
  }, [profile, user]);

  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard");
  const isBatches = pathname.startsWith("/batches");
  const isStudents = pathname.startsWith("/students");
  const isAttendance = pathname.startsWith("/attendance");
  const isFees = pathname.startsWith("/fees");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        batches: batches.slice(0, 4),
        students: students.slice(0, 6),
      };
    }
    return {
      batches: batches.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.subject?.toLowerCase().includes(q)
      ),
      students: students.filter(
        (s) =>
          s.full_name.toLowerCase().includes(q) ||
          s.parent_name?.toLowerCase().includes(q) ||
          s.parent_phone?.includes(q) ||
          s.grade?.toLowerCase().includes(q)
      ),
    };
  }, [batches, students, searchQuery]);

  const navItems = [
    { href: "/dashboard", label: "Dashboard", active: isDashboard, icon: LayoutDashboard },
    { href: "/batches", label: "Batches", active: isBatches, icon: BookOpen },
    { href: "/attendance", label: "Attendance", active: isAttendance, icon: CheckSquare },
    { href: "/students", label: "Students", active: isStudents, icon: Users },
    { href: "/fees", label: "Fees", active: isFees, icon: CreditCard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F9] text-[#111315] antialiased">
      {/* Top Horizontal Bar (matching design.jpg light top-nav) */}
      <header className="sticky top-0 z-30 bg-[#F3F5F9]/90 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-[1440px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8 min-w-0">
            {/* Aqua circular brand badge */}
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 shrink-0"
              title="Scribadoo Dashboard"
            >
              <div className="w-9 h-9 rounded-full bg-[#8CE0DF] flex items-center justify-center border border-[#5CCED6]/40 shadow-2xs">
                <Image
                  src="/dark-app-icon.webp"
                  alt="Scribadoo"
                  width={20}
                  height={20}
                  priority
                  className="h-5 w-5 object-contain"
                />
              </div>
              <span className="font-heading text-base font-light tracking-tight text-[#111315] hidden sm:inline md:hidden lg:inline">
                Scribadoo
              </span>
            </Link>

            {/* Horizontal navigation items with bottom active underline */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-6 h-16">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`h-full inline-flex items-center gap-1.5 text-xs border-b-2 transition-colors px-0.5 ${
                      item.active
                        ? "border-[#111315] text-[#111315] font-semibold"
                        : "border-transparent text-[#64748B] hover:text-[#111315] font-medium"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right action pills + avatar */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/attendance"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#111315] hover:bg-[#24292F] text-white text-xs font-medium transition-colors shadow-2xs"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Roll Call</span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-white border border-[#E5E9F0] hover:bg-[#F1F4F8] text-[#111315] text-xs font-medium transition-colors cursor-pointer"
              title="Search students or batches (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-[#64748B]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 rounded-full bg-[#F3F5F9] text-[10px] font-mono text-[#64748B]">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/batches"
              className="hidden lg:inline-flex w-9 h-9 rounded-full bg-white border border-[#E5E9F0] hover:bg-[#F1F4F8] text-[#111315] items-center justify-center transition-colors"
              title="Manage Batches"
              aria-label="Manage Batches"
            >
              <Plus className="w-4 h-4" />
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className="h-9 w-9 sm:w-auto sm:pl-1 sm:pr-3 rounded-full bg-white border border-[#E5E9F0] hover:border-[#CBD5E1] flex items-center justify-center sm:justify-start gap-2 shrink-0 transition-colors cursor-pointer"
                title="Account options"
              >
                <div className="w-7 h-7 rounded-full bg-[#4C6FFF] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                  {initials}
                </div>
                <span className="hidden sm:inline text-xs font-medium text-[#111315] max-w-[120px] truncate">
                  {fullName}
                </span>
              </button>

              {profileMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-11 z-50 w-56 rounded-2xl bg-white border border-[#E5E9F0] p-1.5 flex flex-col gap-1 shadow-xl">
                    <div className="px-3 py-2 flex flex-col">
                      <span className="text-xs font-semibold text-[#111315] truncate">
                        {fullName}
                      </span>
                      <span className="text-xs text-[#64748B] truncate">
                        {email}
                      </span>
                    </div>

                    <div className="h-px bg-[#F1F4F8] my-0.5" />

                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        window.location.assign("/");
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#111315] hover:bg-[#F3F5F9] transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>Landing Page</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content container */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 md:pb-10">
        {children}
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E9F0] px-1.5 py-1 flex items-center justify-around shadow-lg"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const label = item.label === "Attendance" ? "Roll Call" : item.label;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-colors ${
                item.active
                  ? "text-[#111315] font-semibold"
                  : "text-[#64748B] hover:text-[#111315]"
              }`}
            >
              <div
                className={`p-1.5 rounded-full ${
                  item.active
                    ? item.label === "Attendance"
                      ? "bg-[#111315] text-white"
                      : "bg-[#E8EEFF] text-[#3552F2]"
                    : ""
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Quick search modal (Cmd+K) */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/35 backdrop-blur-[2px]"
        >
          <div
            className="w-full max-w-lg bg-white rounded-[24px] border border-[#E5E9F0] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F1F4F8]">
              <Search className="w-4 h-4 text-[#94A3B8] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Type a student name, parent phone, or batch..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#111315] placeholder-[#94A3B8] outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#64748B] hover:text-[#111315] px-2 py-0.5 rounded-full border border-[#E5E9F0] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 flex flex-col gap-3">
              {searchResults.batches.length > 0 && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] px-2.5 pt-1">
                    Batches ({searchResults.batches.length})
                  </span>
                  {searchResults.batches.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        router.push(`/students?batchId=${b.id}`);
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-[#F3F5F9] flex items-center justify-between text-xs transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#111315]">{b.name}</span>
                        {b.subject && <span className="text-[#64748B]">{b.subject}</span>}
                      </div>
                      <span className="font-mono text-[#3552F2] font-semibold">
                        ₹{Number(b.default_monthly_fee).toLocaleString("en-IN")}/mo
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.students.length > 0 && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] px-2.5 pt-1">
                    Students ({searchResults.students.length})
                  </span>
                  {searchResults.students.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        router.push(`/students/${s.id}`);
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-[#F3F5F9] flex items-center justify-between text-xs transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#111315]">{s.full_name}</span>
                        <span className="text-[#64748B]">
                          {s.parent_name ? `${s.parent_name} • ` : ""}
                          {s.parent_phone}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#3552F2]" />
                    </button>
                  ))}
                </div>
              )}

              {searchResults.batches.length === 0 && searchResults.students.length === 0 && (
                <div className="p-6 text-center text-xs text-[#64748B]">
                  No matching batches or students found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

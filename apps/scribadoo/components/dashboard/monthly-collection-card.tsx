"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MonthlyCollectionCardProps {
  month: string;
  totalBilled: number;
  totalCollected: number;
  totalPending: number;
  clearanceRate: number;
  totalStudents: number;
  paidStudentsCount: number;
  pendingStudentsCount: number;
}

function formatMonthLabel(monthStr: string) {
  try {
    const [y, m] = monthStr.split("-").map(Number);
    const date = new Date(y, m - 1, 1);
    return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  } catch {
    return monthStr;
  }
}

export function MonthlyCollectionCard({
  month,
  totalBilled,
  totalCollected,
  totalPending,
  clearanceRate,
  totalStudents,
  paidStudentsCount,
  pendingStudentsCount,
}: MonthlyCollectionCardProps) {
  return (
    <section className="bg-white border border-[#E5E9F0] rounded-[24px] overflow-hidden flex flex-col justify-between h-full">
      <div className="px-5 py-4 border-b border-[#F1F4F8] flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h2 className="text-base font-heading font-light text-[#111315] truncate">
            Monthly Collections
          </h2>
          <span className="hidden sm:inline text-xs text-[#64748B] shrink-0">
            {formatMonthLabel(month)}
          </span>
        </div>

        <Link
          href="/fees"
          className="text-xs font-medium text-[#64748B] hover:text-[#111315] inline-flex items-center gap-1 shrink-0 group"
        >
          <span>Full ledger</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 divide-x divide-[#F1F4F8] border-b border-[#F1F4F8]">
        <div className="px-5 py-4">
          <div className="text-xs font-medium text-[#64748B]">Collected</div>
          <div className="font-heading text-xl sm:text-2xl font-light tracking-tight text-[#111315] mt-1 tabular-nums truncate">
            ₹{totalCollected.toLocaleString("en-IN")}
          </div>
          <div className="text-xs text-[#16A368] mt-0.5 tabular-nums">
            {paidStudentsCount} of {totalStudents} cleared
          </div>
        </div>

        <div className="px-5 py-4">
          <div className="text-xs font-medium text-[#64748B]">Pending</div>
          <div className="font-heading text-xl sm:text-2xl font-light tracking-tight text-[#111315] mt-1 tabular-nums truncate">
            ₹{totalPending.toLocaleString("en-IN")}
          </div>
          <div className="text-xs text-[#64748B] mt-0.5 tabular-nums">
            {pendingStudentsCount} students due
          </div>
        </div>
      </div>

      <div className="px-5 py-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#64748B]">Clearance progress</span>
          <span className="font-semibold text-[#111315] tabular-nums">
            {clearanceRate}%{" "}
            <span className="font-normal text-[#64748B]">
              of ₹{totalBilled.toLocaleString("en-IN")}
            </span>
          </span>
        </div>

        <div className="w-full h-2 rounded-full bg-[#EEF2F6] overflow-hidden">
          <div
            className="h-full cobalt-gradient-card rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, clearanceRate)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

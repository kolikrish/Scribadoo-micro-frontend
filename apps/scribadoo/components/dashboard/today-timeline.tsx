"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, BookOpen } from "lucide-react";
import type { TodayBatchSchedule } from "@repo/local-db";
import { formatTime12 } from "@/lib/utils";

interface TodayTimelineProps {
  todayBatches: TodayBatchSchedule[];
  onMarkAllPresent: (batchId: string) => Promise<void>;
}

const BADGE_TINTS = [
  "bg-[#E8F7F7] text-[#0E7490]",
  "bg-[#EEF2FF] text-[#3552F2]",
  "bg-[#F1F4F8] text-[#111315]",
];

export function TodayTimeline({
  todayBatches,
  onMarkAllPresent,
}: TodayTimelineProps) {
  const [loadingBatchId, setLoadingBatchId] = useState<string | null>(null);

  const handle1TapPresent = async (batchId: string) => {
    try {
      setLoadingBatchId(batchId);
      await onMarkAllPresent(batchId);
    } finally {
      setLoadingBatchId(null);
    }
  };

  return (
    <section className="bg-white border border-[#E5E9F0] rounded-[24px] overflow-hidden flex flex-col h-full">
      <div className="px-5 py-4 border-b border-[#F1F4F8] flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h2 className="text-base font-heading font-light text-[#111315] truncate">
            Today&apos;s Schedule
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums shrink-0">
            {todayBatches.length} {todayBatches.length === 1 ? "class" : "classes"}
          </span>
        </div>

        <Link
          href="/attendance"
          className="text-xs font-medium text-[#64748B] hover:text-[#111315] inline-flex items-center gap-1 transition-colors shrink-0 group"
        >
          <span>Open register</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {todayBatches.length === 0 ? (
        <div className="px-5 py-9 text-center">
          <p className="text-xs font-medium text-[#64748B]">
            No batches scheduled for today.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#F1F4F8]">
          {todayBatches.map((batch, idx) => {
            const isLoading = loadingBatchId === batch.id;
            const badgeTint = BADGE_TINTS[idx % BADGE_TINTS.length];

            return (
              <Link
                key={batch.id}
                href={`/attendance?batchId=${batch.id}`}
                className="px-5 py-3.5 hover:bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${badgeTint}`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#111315] group-hover:underline truncate">
                      {batch.name}
                    </div>
                    <div className="text-xs text-[#64748B] truncate tabular-nums">
                      {batch.startTime ? formatTime12(batch.startTime) : "Flexible"}
                      {batch.subject ? ` · ${batch.subject}` : ""}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 shrink-0 pl-11 sm:pl-0">
                  {batch.isRecordedToday ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8F7F7] text-[#0E7490] text-xs font-medium tabular-nums">
                      <Check className="w-3 h-3" />
                      <span>
                        {batch.attendanceStats
                          ? `${batch.attendanceStats.present} present`
                          : "Recorded"}
                      </span>
                    </span>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handle1TapPresent(batch.id);
                      }}
                      disabled={isLoading}
                      className="h-7 px-3 rounded-full bg-[#111315] hover:bg-[#24292F] text-white text-xs font-medium transition-colors active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                      title="Mark all active students as present for today"
                    >
                      {isLoading ? "Saving..." : "Mark all"}
                    </button>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

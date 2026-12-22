"use client";

import React from "react";
import { Plus, Megaphone, CheckSquare } from "lucide-react";

interface DashboardHeaderProps {
  teacherName: string;
  todayFormatted: string;
  activeTab: "overview" | "schedule";
  onChangeTab: (tab: "overview" | "schedule") => void;
  onOpenQuickRollCall: () => void;
  onOpenBroadcastNotice: () => void;
  onOpenQuickCollect: () => void;
}

export function DashboardHeader({
  teacherName,
  todayFormatted,
  activeTab,
  onChangeTab,
  onOpenQuickRollCall,
  onOpenBroadcastNotice,
  onOpenQuickCollect,
}: DashboardHeaderProps) {
  const firstName = teacherName.split(" ")[0] || "Teacher";

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-light tracking-tight text-[#111315]">
            Dashboard
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            {firstName} · {todayFormatted}
          </p>
        </div>

        {/* Segmented pill tabs matching Overview | Holding in design.jpg */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E5E9F0]">
          <button
            type="button"
            onClick={() => onChangeTab("overview")}
            className={`h-8 px-4 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "overview"
                ? "bg-[#111315] text-white"
                : "text-[#64748B] hover:text-[#111315]"
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onChangeTab("schedule")}
            className={`h-8 px-4 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "schedule"
                ? "bg-[#111315] text-white"
                : "text-[#64748B] hover:text-[#111315]"
            }`}
          >
            Schedule & Alerts
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap shrink-0">
        <button
          onClick={onOpenBroadcastNotice}
          className="h-9 px-4 rounded-full bg-white border border-[#E5E9F0] hover:bg-[#F1F4F8] text-[#111315] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
        >
          <Megaphone className="w-3.5 h-3.5 text-[#64748B]" />
          <span>Broadcast</span>
        </button>

        <button
          onClick={onOpenQuickRollCall}
          className="h-9 px-4 rounded-full bg-white border border-[#E5E9F0] hover:bg-[#F1F4F8] text-[#111315] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
        >
          <CheckSquare className="w-3.5 h-3.5 text-[#4C6FFF]" />
          <span>Roll Call</span>
        </button>

        <button
          onClick={onOpenQuickCollect}
          className="h-9 px-4 rounded-full bg-[#111315] hover:bg-[#24292F] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Quick Collect</span>
        </button>
      </div>
    </div>
  );
}

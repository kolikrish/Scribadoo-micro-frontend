import React from "react";
import { Check, X, Clock, Calendar } from "lucide-react";

export type StatusType =
  | "paid"
  | "pending"
  | "partially_paid"
  | "overdue"
  | "present"
  | "absent"
  | "late"
  | "holiday"
  | "recorded";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  className?: string;
}

export function StatusBadge({
  status,
  label,
  className = "",
}: StatusBadgeProps) {
  switch (status) {
    case "paid":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E8F7F7] text-[#0E7490] border border-[#7BD9DC]/40 ${className}`}
        >
          <Check className="w-3 h-3" />
          <span>{label || "Paid"}</span>
        </span>
      );

    case "partially_paid":
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EEF2FF] text-[#3552F2] border border-[#4C6FFF]/25 ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#4C6FFF]" />
          <span>{label || "Partial"}</span>
        </span>
      );

    case "pending":
    case "overdue":
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FDECEC] text-[#C43434] border border-[#DC2626]/15 ${className}`}
        >
          <span>{label || "Pending"}</span>
        </span>
      );

    case "recorded":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E8F7F7] text-[#0E7490] border border-[#7BD9DC]/40 ${className}`}
        >
          <Check className="w-3 h-3" />
          <span>{label || "Recorded"}</span>
        </span>
      );

    case "present":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E8F7F7] text-[#0E7490] border border-[#7BD9DC]/40 ${className}`}
        >
          <Check className="w-3 h-3" />
          <span>{label || "Present"}</span>
        </span>
      );

    case "absent":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FDECEC] text-[#C43434] border border-[#DC2626]/15 ${className}`}
        >
          <X className="w-3 h-3" />
          <span>{label || "Absent"}</span>
        </span>
      );

    case "late":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FEF5E6] text-[#B4690E] border border-[#D97706]/20 ${className}`}
        >
          <Clock className="w-3 h-3" />
          <span>{label || "Late"}</span>
        </span>
      );

    case "holiday":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-subtle text-muted border border-black/[0.08] ${className}`}
        >
          <Calendar className="w-3 h-3" />
          <span>{label || "Holiday"}</span>
        </span>
      );

    default:
      return null;
  }
}

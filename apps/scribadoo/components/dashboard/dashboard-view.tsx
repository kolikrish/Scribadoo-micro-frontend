"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  useUser,
  markBatchAllPresentToday,
  type ExecutiveDashboardData,
  type OverdueStudentItem,
  type StudentFeeEntry,
  type PaymentMethod,
} from "@repo/local-db";

import { DashboardHeader } from "./dashboard-header";
import { TodayTimeline } from "./today-timeline";
import { ActionQueue } from "./action-queue";
import { AttendanceAnalyticsCard } from "./attendance-analytics-card";
import { MonthlyCollectionCard } from "./monthly-collection-card";
import { BroadcastNoticeModal } from "./broadcast-notice-modal";
import { QuickRollCallModal } from "./quick-roll-call-modal";
import { QuickCollectModal } from "./quick-collect-modal";
import { WhatsappReminderModal } from "./whatsapp-reminder-modal";
import { RecordPaymentModal } from "@/components/fees/record-payment-modal";
import { ReceiptModal } from "@/components/fees/receipt-modal";
import {
  CreditCard,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  CheckSquare,
  Wallet,
  Users,
  Calendar,
} from "lucide-react";

interface DashboardViewProps {
  initialData: ExecutiveDashboardData;
}

const MINI_BAR_HEIGHTS = [35, 58, 42, 74, 52, 88, 66, 94, 48, 70, 62, 44];

export function DashboardView({ initialData }: DashboardViewProps) {
  const { profile, user } = useUser();
  const fullName = profile?.fullName || user?.email?.split("@")[0] || "Teacher";

  const [activeTab, setActiveTab] = useState<"overview" | "schedule">("overview");
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
  const [broadcastTemplate, setBroadcastTemplate] = useState<"timing" | "fees">("timing");
  const [isQuickRollCallOpen, setIsQuickRollCallOpen] = useState(false);
  const [isQuickCollectOpen, setIsQuickCollectOpen] = useState(false);
  const [reminderStudent, setReminderStudent] = useState<OverdueStudentItem | null>(null);

  const [paymentModalEntry, setPaymentModalEntry] = useState<StudentFeeEntry | null>(null);
  const [receiptModalData, setReceiptModalData] = useState<{
    receiptNumber: string;
    studentName: string;
    parentName?: string | null;
    parentPhone?: string | null;
    amount: number;
    paymentMethod: PaymentMethod;
    paymentDate?: string;
    month: string;
    teacherName?: string;
  } | null>(null);

  const {
    todayFormatted,
    todayBatches,
    allBatchesList,
    actionQueue,
    financials,
    overdueStudents,
    attendanceAnalytics,
  } = initialData;

  const todayBatchIds = todayBatches.map((b) => b.id);

  const overviewStats = useMemo(() => {
    const recordedToday = todayBatches.filter((b) => b.isRecordedToday).length;
    const totalPresentToday = todayBatches.reduce(
      (sum, b) => sum + (b.attendanceStats?.present || 0),
      0
    );
    const nextUnrecorded =
      todayBatches.find((b) => !b.isRecordedToday) || todayBatches[0] || null;
    return {
      recordedToday,
      totalToday: todayBatches.length,
      totalPresentToday,
      nextUnrecorded,
    };
  }, [todayBatches]);

  const handleMarkAllPresent = async (batchId: string) => {
    await markBatchAllPresentToday(batchId);
  };

  const handleOpenPayment = (student: OverdueStudentItem) => {
    const entry: StudentFeeEntry = {
      fee_record_id: student.feeRecordId,
      student_id: student.studentId,
      student_name: student.studentName,
      grade: student.grade,
      parent_name: student.parentName,
      parent_phone: student.parentPhone,
      enrolled_batches: student.enrolledBatchNames.map((name) => ({
        batch_id: "",
        batch_name: name,
        fee: 0,
      })),
      month: student.month,
      amount_due: student.amountDue,
      amount_paid: Math.max(0, student.amountDue - student.balanceRemaining),
      discount: 0,
      balance_remaining: student.balanceRemaining,
      status: "pending",
      due_date: null,
    };
    setPaymentModalEntry(entry);
  };

  const handlePaymentSuccess = (
    receiptNumber: string,
    studentName: string,
    amount: number,
    method: PaymentMethod,
    month: string
  ) => {
    const student = overdueStudents.find((s) => s.studentName === studentName);
    setReceiptModalData({
      receiptNumber,
      studentName,
      parentName: student?.parentName,
      parentPhone: student?.parentPhone,
      amount,
      paymentMethod: method,
      month,
      teacherName: fullName,
    });
  };

  return (
    <div className="space-y-5">
      <DashboardHeader
        teacherName={fullName}
        todayFormatted={todayFormatted}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onOpenQuickRollCall={() => setIsQuickRollCallOpen(true)}
        onOpenBroadcastNotice={() => {
          setBroadcastTemplate("timing");
          setIsBroadcastOpen(true);
        }}
        onOpenQuickCollect={() => setIsQuickCollectOpen(true)}
      />

      {activeTab === "overview" && (
        <>
          {/* Row 1: 4 Signature Cards with Dark / Aqua / Cobalt Inner Chart Previews */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Card 1: Collected (Dark Sparkline Card) */}
            <Link
              href="/fees"
              className="bg-white border border-[#E5E9F0] hover:border-[#CBD5E1] rounded-[24px] p-4 flex flex-col justify-between gap-3 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                  <Wallet className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-[#111315]">Collected</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-heading text-2xl font-light tracking-tight text-[#111315] tabular-nums truncate">
                    ₹{financials.totalCollected.toLocaleString("en-IN")}
                  </span>
                  <span className="inline-flex items-center text-[11px] font-medium text-[#16A368] shrink-0">
                    <ArrowUpRight className="w-3 h-3" />
                    {financials.clearanceRate}%
                  </span>
                </div>
                <span className="text-[11px] text-[#94A3B8] shrink-0">cleared</span>
              </div>

              <div className="h-24 rounded-2xl bg-[#16181B] p-3 relative overflow-hidden flex items-end justify-between">
                <svg
                  viewBox="0 0 180 64"
                  className="absolute inset-0 w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="darkCardArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7BD9DC" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#7BD9DC" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,48 L28,44 L52,50 L78,24 L106,34 L134,26 L156,30 L180,18 L180,64 L0,64 Z"
                    fill="url(#darkCardArea)"
                  />
                  <path
                    d="M0,48 L28,44 L52,50 L78,24 L106,34 L134,26 L156,30 L180,18"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="1.6"
                  />
                  <circle cx="134" cy="26" r="3" fill="#FFFFFF" />
                </svg>
                <div className="relative z-10 ml-auto mb-0.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[11px] text-white tabular-nums">
                  {financials.paidStudentsCount}/{financials.totalStudents} paid
                </div>
              </div>
            </Link>

            {/* Card 2: Pending Dues (Aqua Cyan Histogram Card) */}
            <Link
              href="/fees"
              className="bg-white border border-[#E5E9F0] hover:border-[#CBD5E1] rounded-[24px] p-4 flex flex-col justify-between gap-3 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                  <CreditCard className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-[#111315]">Pending Dues</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-heading text-2xl font-light tracking-tight text-[#111315] tabular-nums truncate">
                    ₹{financials.totalPending.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[11px] font-medium text-[#0E7490] shrink-0">
                    {financials.pendingStudentsCount} due
                  </span>
                </div>
                <span className="text-[11px] text-[#94A3B8] shrink-0">this month</span>
              </div>

              <div className="h-24 rounded-2xl aqua-gradient-card p-3 relative overflow-hidden flex items-end gap-1.5">
                <div className="flex-1 h-full flex items-end gap-1">
                  {MINI_BAR_HEIGHTS.map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-sm ${
                        i === 7 ? "bg-white" : "bg-white/45"
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="px-2.5 py-1 rounded-xl bg-[#181A1D] text-white text-[10px] font-medium shrink-0 tabular-nums">
                  {financials.pendingStudentsCount} students
                </div>
              </div>
            </Link>

            {/* Card 3: Attendance (Dark Progress Ticker Card) */}
            <Link
              href="/attendance"
              className="bg-white border border-[#E5E9F0] hover:border-[#CBD5E1] rounded-[24px] p-4 flex flex-col justify-between gap-3 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-[#111315]">Attendance</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-heading text-2xl font-light tracking-tight text-[#111315] tabular-nums">
                    {attendanceAnalytics.totalSessions > 0
                      ? `${attendanceAnalytics.overallRate}%`
                      : "—"}
                  </span>
                  <span className="text-[11px] font-medium text-[#16A368] shrink-0">
                    {attendanceAnalytics.totalSessions} logs
                  </span>
                </div>
                <span className="text-[11px] text-[#94A3B8] shrink-0">turnout</span>
              </div>

              <div className="h-24 rounded-2xl bg-[#16181B] p-3 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[11px] text-white/80 font-mono text-right tabular-nums">
                  {attendanceAnalytics.totalSessions > 0
                    ? `${attendanceAnalytics.overallRate}% overall`
                    : "No sessions"}
                </div>
                <div className="flex items-center gap-1 h-10">
                  <div className="h-full w-10 rounded-lg bg-[#D8DFFE] shrink-0" />
                  <div className="flex-1 h-full flex items-center gap-[3px]">
                    {Array.from({ length: 18 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex-1 h-7 rounded-full bg-white/20"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Link>

            {/* Card 4: Today's Roll Call (Royal Cobalt Blue Curve Card) */}
            <Link
              href="/attendance"
              className="bg-white border border-[#E5E9F0] hover:border-[#CBD5E1] rounded-[24px] p-4 flex flex-col justify-between gap-3 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#111315] text-white flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-[#111315]">
                  Today&apos;s Classes
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-heading text-2xl font-light tracking-tight text-[#111315] tabular-nums">
                    {overviewStats.totalToday === 0
                      ? "0"
                      : overviewStats.recordedToday === overviewStats.totalToday
                      ? `${overviewStats.totalPresentToday}P`
                      : `${overviewStats.recordedToday}/${overviewStats.totalToday}`}
                  </span>
                  <span className="text-[11px] font-medium text-[#16A368] shrink-0">
                    {overviewStats.totalToday} scheduled
                  </span>
                </div>
                <span className="text-[11px] text-[#94A3B8] shrink-0">today</span>
              </div>

              <div className="h-24 rounded-2xl cobalt-gradient-card p-3 relative overflow-hidden flex items-start justify-end">
                <svg
                  viewBox="0 0 180 64"
                  className="absolute inset-0 w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,56 C35,54 55,28 90,28 L180,28"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <line
                    x1="126"
                    y1="28"
                    x2="126"
                    y2="64"
                    stroke="#FFFFFF"
                    strokeOpacity="0.45"
                    strokeDasharray="2 2"
                  />
                  <circle cx="126" cy="28" r="3.5" fill="#FFFFFF" />
                </svg>
                <span className="relative z-10 px-2.5 py-0.5 rounded-full bg-white text-[#3552F2] text-[10px] font-semibold shadow-sm tabular-nums">
                  {overviewStats.recordedToday}/{overviewStats.totalToday} marked
                </span>
              </div>
            </Link>
          </section>

          {/* Row 2: 3-Column Bento — Cobalt Focus + Turnout Balance Chart + Dark Ledger Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left (3 cols): Cobalt Glow Class Focus Card (matching Question of the day in design.jpg) */}
            <section className="lg:col-span-3 assistant-glow-card border border-[#E5E9F0] rounded-[24px] p-5 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[320px]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5E9F0] text-[11px] font-medium text-[#111315] shadow-2xs relative z-10">
                <Sparkles className="w-3 h-3 text-[#4C6FFF]" />
                <span>Class of the day</span>
              </div>

              {/* Stylized radial cobalt bloom matching reference */}
              <svg
                viewBox="0 0 160 90"
                className="w-36 h-20 my-2 opacity-90"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="petalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D87FF" />
                    <stop offset="100%" stopColor="#2D48E8" />
                  </linearGradient>
                </defs>
                {[-65, -40, -15, 15, 40, 65].map((deg, idx) => (
                  <ellipse
                    key={idx}
                    cx="80"
                    cy="52"
                    rx="9"
                    ry="34"
                    fill="url(#petalGrad)"
                    opacity={idx % 2 === 0 ? "0.9" : "0.75"}
                    transform={`rotate(${deg} 80 78)`}
                  />
                ))}
              </svg>

              <div className="space-y-3 relative z-10 w-full mt-auto">
                <p className="font-heading text-base font-light text-white drop-shadow-xs leading-snug px-2">
                  {overviewStats.nextUnrecorded &&
                  !overviewStats.nextUnrecorded.isRecordedToday
                    ? `Ready to mark roll call for ${overviewStats.nextUnrecorded.name}?`
                    : overviewStats.totalToday > 0
                    ? `All ${overviewStats.totalToday} classes today are on track.`
                    : `Open daily roll call or broadcast a class notice.`}
                </p>

                <div className="flex items-center justify-center gap-2">
                  <Link
                    href="/batches"
                    className="w-7 h-7 rounded-full bg-white/25 border border-white/40 text-white text-[10px] font-semibold flex items-center justify-center hover:bg-white/35 transition-colors"
                    title="Batches"
                  >
                    B
                  </Link>
                  <Link
                    href="/students"
                    className="w-7 h-7 rounded-full bg-white text-[#3552F2] text-[10px] font-semibold flex items-center justify-center shadow-xs"
                    title="Students"
                  >
                    S
                  </Link>
                  <Link
                    href="/fees"
                    className="w-7 h-7 rounded-full bg-white/25 border border-white/40 text-white text-[10px] font-semibold flex items-center justify-center hover:bg-white/35 transition-colors"
                    title="Fees"
                  >
                    ₹
                  </Link>
                </div>

                {overviewStats.nextUnrecorded &&
                !overviewStats.nextUnrecorded.isRecordedToday ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleMarkAllPresent(overviewStats.nextUnrecorded!.id)
                    }
                    className="w-full h-11 rounded-full bg-[#111315] hover:bg-[#24292F] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Mark All Present</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsQuickRollCallOpen(true)}
                    className="w-full h-11 rounded-full bg-[#111315] hover:bg-[#24292F] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Start Roll Call</span>
                  </button>
                )}
              </div>
            </section>

            {/* Center (5 cols): Attendance Turnout Balance Chart */}
            <div className="lg:col-span-5">
              <AttendanceAnalyticsCard
                points={attendanceAnalytics?.points || []}
                allBatches={allBatchesList}
              />
            </div>

            {/* Right (4 cols): Dark Contrast Pending Fees Panel (matching Holding card in design.jpg) */}
            <section className="lg:col-span-4 bg-white border border-[#E5E9F0] rounded-[24px] p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-heading text-base font-light text-[#111315]">
                  Pending Fees
                </h2>
                <Link
                  href="/fees"
                  className="text-xs font-medium text-[#64748B] hover:text-[#111315] inline-flex items-center gap-0.5 transition-colors"
                >
                  <span>See all fees</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-[#131518] text-white rounded-[24px] p-4 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
                  <span className="text-[11px] font-medium text-[#8E95A2]">
                    Due Balances ({overdueStudents.length})
                  </span>
                  <span className="text-[11px] font-mono text-[#7BD9DC] tabular-nums">
                    ₹{financials.totalPending.toLocaleString("en-IN")} total
                  </span>
                </div>

                {overdueStudents.length === 0 ? (
                  <div className="py-10 text-center text-xs text-[#8E95A2]">
                    All enrolled students are cleared for {financials.month}.
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.07] max-h-[250px] overflow-y-auto pr-0.5">
                    {overdueStudents.slice(0, 5).map((student, idx) => (
                      <div
                        key={student.studentId}
                        className="py-3 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                              idx % 2 === 0
                                ? "bg-[#7BD9DC] text-[#111315]"
                                : "bg-[#4C6FFF] text-white"
                            }`}
                          >
                            {student.studentName
                              .split(" ")
                              .map((w) => w[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <Link
                              href={`/students/${student.studentId}`}
                              className="text-xs font-medium text-white hover:underline truncate block capitalize"
                            >
                              {student.studentName}
                            </Link>
                            <div className="text-[11px] text-[#8E95A2] truncate">
                              {student.enrolledBatchNames.join(", ") || "Batch"}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-medium text-white tabular-nums">
                            ₹{student.balanceRemaining.toLocaleString("en-IN")}
                          </span>
                          <button
                            type="button"
                            onClick={() => setReminderStudent(student)}
                            className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            title="WhatsApp Reminder"
                          >
                            <MessageCircle className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenPayment(student)}
                            className="h-7 px-2.5 rounded-full bg-white text-[#111315] hover:bg-[#E2E8F0] text-[11px] font-medium transition-colors cursor-pointer"
                            title="Collect Fee"
                          >
                            Collect
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </>
      )}

      {/* Row 3 (or primary view when "Schedule & Alerts" tab selected): Schedule, Collections, and Action Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-4">
          <TodayTimeline
            todayBatches={todayBatches}
            onMarkAllPresent={handleMarkAllPresent}
          />
          <ActionQueue
            unrecordedBatches={actionQueue.unrecordedTodayBatches}
            consecutiveAbsences={actionQueue.consecutiveAbsences}
            overdueSummary={actionQueue.overdueSummary}
            teacherName={fullName}
            onMarkAllPresent={handleMarkAllPresent}
            onOpenBroadcastFeeReminder={() => {
              setBroadcastTemplate("fees");
              setIsBroadcastOpen(true);
            }}
          />
        </div>

        <div className="lg:col-span-5">
          <MonthlyCollectionCard
            month={financials.month}
            totalBilled={financials.totalBilled}
            totalCollected={financials.totalCollected}
            totalPending={financials.totalPending}
            clearanceRate={financials.clearanceRate}
            totalStudents={financials.totalStudents}
            paidStudentsCount={financials.paidStudentsCount}
            pendingStudentsCount={financials.pendingStudentsCount}
          />
        </div>
      </div>

      {/* Action modals */}
      <BroadcastNoticeModal
        isOpen={isBroadcastOpen}
        onClose={() => setIsBroadcastOpen(false)}
        batches={allBatchesList}
        teacherName={fullName}
        initialTemplate={broadcastTemplate}
      />

      <QuickRollCallModal
        isOpen={isQuickRollCallOpen}
        onClose={() => setIsQuickRollCallOpen(false)}
        batches={allBatchesList}
        todayBatchIds={todayBatchIds}
      />

      <QuickCollectModal
        isOpen={isQuickCollectOpen}
        onClose={() => setIsQuickCollectOpen(false)}
        overdueStudents={overdueStudents}
        onSelectStudent={handleOpenPayment}
      />

      {reminderStudent && (
        <WhatsappReminderModal
          isOpen={Boolean(reminderStudent)}
          onClose={() => setReminderStudent(null)}
          student={reminderStudent}
          teacherName={fullName}
        />
      )}

      {paymentModalEntry && (
        <RecordPaymentModal
          isOpen={Boolean(paymentModalEntry)}
          onClose={() => setPaymentModalEntry(null)}
          entry={paymentModalEntry}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {receiptModalData && (
        <ReceiptModal
          isOpen={Boolean(receiptModalData)}
          onClose={() => setReceiptModalData(null)}
          receiptData={receiptModalData}
        />
      )}
    </div>
  );
}

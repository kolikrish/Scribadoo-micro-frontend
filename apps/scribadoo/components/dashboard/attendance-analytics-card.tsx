"use client";

import React, { useState, useMemo, useEffect } from "react";
import { BarChart2, LineChart as LineChartIcon } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import type { AttendanceDayPoint } from "@repo/local-db";

interface AttendanceAnalyticsCardProps {
  points: AttendanceDayPoint[];
  allBatches: Array<{ id: string; name: string }>;
}

type TimeRangeOption = "7d" | "14d" | "30d";
type ChartTypeOption = "area" | "bar";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomChartTooltip({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0].payload;
  if (!data.hasSession) {
    return (
      <div className="px-3 py-2 rounded-xl bg-[#181A1D] text-white text-xs pointer-events-none shadow-lg">
        <div className="font-semibold">{data.fullDate}</div>
        <div className="text-white/70 mt-0.5">No class scheduled</div>
      </div>
    );
  }

  return (
    <div className="p-3 rounded-xl bg-[#181A1D] text-white text-xs pointer-events-none space-y-1 shadow-xl">
      <div className="flex items-center justify-between gap-4 font-semibold">
        <span>{data.rate}% turnout</span>
      </div>
      <div className="text-[11px] text-white/70">{data.fullDate} · {data.batchName}</div>
      <div className="text-[11px] text-white/85 tabular-nums pt-1 border-t border-white/10 flex items-center gap-2">
        <span>{data.present} present</span>
        <span>·</span>
        <span>{data.absent} absent</span>
        {data.late > 0 && (
          <>
            <span>·</span>
            <span>{data.late} late</span>
          </>
        )}
      </div>
    </div>
  );
}

export function AttendanceAnalyticsCard({
  points,
  allBatches,
}: AttendanceAnalyticsCardProps) {
  const [mounted, setMounted] = useState(false);
  const [range, setRange] = useState<TimeRangeOption>("14d");
  const [chartType, setChartType] = useState<ChartTypeOption>("area");
  const [selectedBatchId, setSelectedBatchId] = useState<string>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const batchFilteredPoints = useMemo(() => {
    if (selectedBatchId === "all") return points;
    return points.filter((p) => p.batchId === selectedBatchId);
  }, [points, selectedBatchId]);

  const chartData = useMemo(() => {
    const dayCount = range === "7d" ? 7 : range === "14d" ? 14 : 30;
    const now = new Date();
    const result = [];

    for (let i = dayCount - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayNum = d.getDate();
      const monthShort = d.toLocaleDateString("en-IN", { month: "short" });
      const formattedDate = i === 0 ? "Today" : `${dayNum} ${monthShort}`;
      const fullDate = d.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });

      const matching = batchFilteredPoints.filter((p) => p.date === dateStr);

      if (matching.length > 0) {
        const totalPresent = matching.reduce((sum, p) => sum + p.present, 0);
        const totalAbsent = matching.reduce((sum, p) => sum + p.absent, 0);
        const totalLate = matching.reduce((sum, p) => sum + p.late, 0);
        const totalHoliday = matching.reduce((sum, p) => sum + p.holiday, 0);
        const totalActive = totalPresent + totalAbsent + totalLate;
        const rate =
          totalActive > 0
            ? Math.round(((totalPresent + totalLate) / totalActive) * 100)
            : totalHoliday > 0
            ? 100
            : 0;

        const batchNames = Array.from(new Set(matching.map((p) => p.batchName))).join(
          ", "
        );

        result.push({
          date: dateStr,
          formattedDate,
          fullDate,
          hasSession: true,
          present: totalPresent,
          absent: totalAbsent,
          late: totalLate,
          holiday: totalHoliday,
          total: totalActive,
          rate,
          barRate: Math.max(rate, 12),
          batchName: batchNames,
          isToday: i === 0,
        });
      } else {
        result.push({
          date: dateStr,
          formattedDate,
          fullDate,
          hasSession: false,
          present: 0,
          absent: 0,
          late: 0,
          holiday: 0,
          total: 0,
          rate: null as number | null,
          barRate: 14,
          batchName: "",
          isToday: i === 0,
        });
      }
    }

    return result;
  }, [batchFilteredPoints, range]);

  const summary = useMemo(() => {
    const activeSessions = chartData.filter((d) => d.hasSession && d.total > 0);
    if (activeSessions.length === 0) {
      return { avgRate: 0, sessionCount: 0, peakPresent: 0 };
    }

    const totalRate = activeSessions.reduce((sum, d) => sum + (d.rate ?? 0), 0);
    const peak = Math.max(...activeSessions.map((d) => d.present + d.late));

    return {
      avgRate: Math.round(totalRate / activeSessions.length),
      sessionCount: activeSessions.length,
      peakPresent: peak,
    };
  }, [chartData]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderCustomTick = (props: any) => {
    const { x, y, payload } = props;
    const item = chartData[payload.index];
    if (!item) return null;
    const isToday = item.isToday;

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={12}
          textAnchor="middle"
          fontSize={10}
          fontWeight={isToday ? 600 : 400}
          fill={isToday ? "#111315" : "#94A3B8"}
        >
          {isToday ? "Today" : item.formattedDate.split(" ")[0]}
        </text>
      </g>
    );
  };

  return (
    <section className="bg-white border border-[#E5E9F0] rounded-[24px] p-5 flex flex-col justify-between h-full">
      {/* Top metric + circular chart toggle buttons (matching Total balance card in design.jpg) */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-medium text-[#64748B]">
            Average Turnout
          </span>
          <div className="flex items-baseline gap-3 mt-1">
            <h2 className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-[#111315] tabular-nums">
              {summary.sessionCount > 0 ? `${summary.avgRate}%` : "—"}
            </h2>
            <span className="text-xs font-medium text-[#16A368] tabular-nums">
              {summary.sessionCount} sessions · Peak {summary.peakPresent}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setChartType("bar")}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              chartType === "bar"
                ? "bg-[#111315] text-white border-[#111315]"
                : "bg-white text-[#64748B] border-[#E5E9F0] hover:text-[#111315]"
            }`}
            title="Bar Chart"
          >
            <BarChart2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setChartType("area")}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              chartType === "area"
                ? "bg-[#111315] text-white border-[#111315]"
                : "bg-white text-[#64748B] border-[#E5E9F0] hover:text-[#111315]"
            }`}
            title="Area Chart"
          >
            <LineChartIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Aqua/slate chart body */}
      <div className="h-52 w-full my-3">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "bar" ? (
              <BarChart
                data={chartData}
                barCategoryGap="24%"
                margin={{ top: 10, right: 6, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#EEF2F6"
                />
                <XAxis
                  dataKey="formattedDate"
                  tickLine={false}
                  axisLine={false}
                  tick={renderCustomTick}
                  interval={range === "30d" ? 3 : range === "14d" ? 1 : 0}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  content={<CustomChartTooltip />}
                  cursor={{ fill: "#F1F5F9" }}
                />
                <Bar
                  dataKey="barRate"
                  radius={[6, 6, 0, 0]}
                  isAnimationActive={true}
                  animationDuration={550}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        !entry.hasSession
                          ? "#EEF2F6"
                          : entry.isToday
                          ? "#4C6FFF"
                          : "#7BD9DC"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            ) : (
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 6, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="aquaBalanceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7BD9DC" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#7BD9DC" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#EEF2F6"
                />
                <XAxis
                  dataKey="formattedDate"
                  tickLine={false}
                  axisLine={false}
                  tick={renderCustomTick}
                  interval={range === "30d" ? 3 : range === "14d" ? 1 : 0}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<CustomChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  connectNulls={true}
                  stroke="#5CCED6"
                  strokeWidth={2.2}
                  fillOpacity={1}
                  fill="url(#aquaBalanceFill)"
                  dot={{
                    r: 3,
                    strokeWidth: 1.5,
                    fill: "#FFFFFF",
                    stroke: "#5CCED6",
                  }}
                  activeDot={{
                    r: 5,
                    strokeWidth: 2,
                    fill: "#111315",
                    stroke: "#FFFFFF",
                  }}
                  isAnimationActive={true}
                  animationDuration={600}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#94A3B8]">
            Loading chart...
          </div>
        )}
      </div>

      {/* Bottom range selector + batch filter (matching 1W [1M] 3M 6M YTD in design.jpg) */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F1F4F8] flex-wrap">
        <div className="flex items-center gap-1">
          {(
            [
              { id: "7d", label: "7D" },
              { id: "14d", label: "14D" },
              { id: "30d", label: "30D" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              onClick={() => setRange(opt.id)}
              className={`h-7 px-3 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                range === opt.id
                  ? "bg-[#111315] text-white"
                  : "text-[#64748B] hover:text-[#111315] hover:bg-[#F3F5F9]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <select
          value={selectedBatchId}
          onChange={(e) => setSelectedBatchId(e.target.value)}
          className="h-7 px-3 rounded-full bg-[#F3F5F9] border border-[#E5E9F0] text-[11px] font-medium text-[#111315] focus:outline-none cursor-pointer max-w-[170px] truncate"
        >
          <option value="all">All Batches</option>
          {allBatches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

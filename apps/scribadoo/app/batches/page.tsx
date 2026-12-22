"use client";

import { LoadingSpinner } from "@repo/ui";
import { useDashboard } from "@/context/dashboard-context";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { BatchesView } from "@/components/batches/batches-view";

export default function BatchesPage() {
  const { batches, isLoaded } = useDashboard();

  return (
    <DashboardShell>
      {!isLoaded ? (
        <div className="flex min-h-[50vh] items-center justify-center">
          <LoadingSpinner size={28} />
        </div>
      ) : (
        <BatchesView initialBatches={batches} />
      )}
    </DashboardShell>
  );
}

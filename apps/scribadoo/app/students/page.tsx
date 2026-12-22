"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LoadingSpinner, PageLoadingFallback } from "@repo/ui";
import { useDashboard } from "@/context/dashboard-context";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StudentsView } from "@/components/students/students-view";

function StudentsContent() {
  const searchParams = useSearchParams();
  const initialBatchId = searchParams.get("batchId") || undefined;
  const { students, batches, isLoaded } = useDashboard();

  return (
    <DashboardShell>
      {!isLoaded ? (
        <div className="flex min-h-[50vh] items-center justify-center">
          <LoadingSpinner size={28} />
        </div>
      ) : (
        <StudentsView
          initialStudents={students}
          initialBatches={batches}
          initialBatchId={initialBatchId}
        />
      )}
    </DashboardShell>
  );
}

export default function StudentsPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <StudentsContent />
    </Suspense>
  );
}

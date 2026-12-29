import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, ChartColumn, CircleCheck, FileText } from "lucide-react";
import { FormList } from "@/components/dashboard/form-list";
import { NewFormButton } from "@/components/dashboard/new-form-button";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { getUser } from "@/lib/auth";
import { getDashboard } from "@/lib/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  const data = await getDashboard(user.id);

  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Hi ${user.name}, here are your forms`}>
        <NewFormButton />
      </PageHeader>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          icon={FileText}
          tint="bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
          value={data.forms.length}
          label="Total forms"
        />
        <StatCard
          icon={ChartColumn}
          tint="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
          value={data.responses}
          label="Total responses"
        />
        <StatCard
          icon={CircleCheck}
          tint="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
          value={`${data.completionRate}%`}
          label="Completion rate"
        />
        <StatCard
          icon={CalendarDays}
          tint="bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
          value={data.thisWeek}
          label={`Last 7 days (${data.lastWeek} the week before)`}
        />
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[1fr_320px]">
        <section className="min-w-0 rounded-xl border bg-card p-4 pb-1 sm:p-5 sm:pb-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Your forms</h2>
            <Link
              href="/forms"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <FormList
            forms={data.forms.slice(0, 5)}
            emptyText="Create your first form to get started."
          />
        </section>
        <RecentActivity activity={data.activity} />
      </div>
    </>
  );
}

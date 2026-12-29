import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChartColumn, FileText, Radio, Users } from "lucide-react";
import { UserTable } from "@/components/admin/user-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { DayChart } from "@/components/shared/day-chart";
import { PageHeader } from "@/components/shared/page-header";
import { getAdminStats } from "@/lib/admin";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const user = await getUser();
  if (!user?.isAdmin) notFound();

  const { users, forms, liveForms, responses } = await getAdminStats();

  return (
    <>
      <PageHeader title="Admin" subtitle="Everyone who uses FormNest" />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          icon={Users}
          tint="bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
          value={users.length}
          label="Users"
        />
        <StatCard
          icon={FileText}
          tint="bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
          value={forms}
          label="Forms"
        />
        <StatCard
          icon={Radio}
          tint="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
          value={liveForms}
          label="Live forms"
        />
        <StatCard
          icon={ChartColumn}
          tint="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
          value={responses}
          label="Responses"
        />
      </div>

      <div className="mt-4 space-y-4">
        <DayChart
          title="New users by day"
          label="New users"
          dates={users.map((item) => item.joinedAt)}
        />
        <UserTable users={users} />
      </div>
    </>
  );
}

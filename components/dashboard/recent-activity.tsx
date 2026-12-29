import Link from "next/link";
import { TimeText } from "@/components/shared/time-text";
import type { Activity } from "@/lib/dashboard";

export function RecentActivity({ activity }: { activity: Activity }) {
  return (
    <section className="rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="font-semibold">Recent activity</h2>
      {activity.length === 0 && (
        <p className="mt-3 text-sm text-muted-foreground">
          New responses will show up here.
        </p>
      )}
      <ol className="mt-4">
        {activity.map((item) => (
          <li
            key={item.id}
            className="relative border-l-2 pb-5 pl-5 text-sm last:border-transparent last:pb-0"
          >
            <span className="absolute top-1 -left-[7px] size-3 rounded-full bg-primary ring-3 ring-card" />
            <Link
              href={`/forms/${item.slug}/responses`}
              className="hover:text-primary"
            >
              New response on <span className="font-medium">{item.title}</span>
            </Link>
            <p className="text-muted-foreground">
              <TimeText value={item.createdAt} ago />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

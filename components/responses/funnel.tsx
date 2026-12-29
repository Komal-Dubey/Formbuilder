type Props = { views: number; starts: number; submits: number };

export function Funnel({ views, starts, submits }: Props) {
  const steps = [
    { label: "Opened", total: views },
    { label: "Started", total: starts },
    { label: "Submitted", total: submits },
  ];
  const top = Math.max(views, starts, submits, 1);

  return (
    <section className="rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="font-semibold">Where people drop off</h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        {steps.map(({ label, total }) => {
          const percent = Math.round((total / top) * 100);
          return (
            <div key={label}>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-2xl font-semibold">
                {total}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {percent}%
                </span>
              </dd>
              <div className="mt-2 h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

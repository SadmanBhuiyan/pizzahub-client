import { Badge } from "@/components/ui/badge";
import { STATUS_STYLES } from "@/lib/constants";
import { titleCase } from "@/lib/format";

export function DashboardHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm text-ink-soft">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

const tones = {
  primary: "bg-tomato-soft text-primary",
  basil: "bg-basil-soft text-basil",
  amber: "bg-amber-soft text-[#8a5b00] dark:text-amber",
  plain: "bg-muted text-ink-soft",
};

export function StatCard({ label, value, hint, icon: Icon, tone = "plain" }) {
  return (
    <div className="rounded-2xl bg-card p-5 ring-1 ring-foreground/8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-bold">{value}</p>
        </div>
        {Icon && (
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tones[tone] || tones.plain}`}
          >
            <Icon className="size-5" />
          </span>
        )}
      </div>
      {hint && <p className="mt-3 text-xs text-ink-soft">{hint}</p>}
    </div>
  );
}

export function StatusBadge({ status }) {
  return (
    <Badge className={STATUS_STYLES[status] || STATUS_STYLES.pending}>
      {titleCase(status)}
    </Badge>
  );
}

export function Panel({ title, description, action, children, className = "" }) {
  return (
    <section className={`rounded-2xl bg-card p-5 ring-1 ring-foreground/8 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          {description && <p className="mt-1 text-xs text-ink-soft">{description}</p>}
        </div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function EmptyState({ title, description, action, icon: Icon }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border p-8 text-center">
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-full bg-muted">
          <Icon className="size-5 text-ink-soft" />
        </span>
      )}
      <p className="font-semibold">{title}</p>
      {description && (
        <p className="max-w-sm text-sm text-ink-soft">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Panel } from "@/components/dashboard/ui";

/**
 * Simple vertical bar chart for status/count breakdowns.
 * `data` is [{ name, value }].
 */
export function BarBreakdown({
  title,
  description,
  data = [],
  color = "var(--color-chart-1)",
}) {
  const config = { value: { label: title, color } };

  return (
    <Panel title={title} description={description}>
      <ChartContainer config={config} className="aspect-auto h-64 w-full">
        <BarChart data={data} margin={{ left: -18, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            width={30}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar dataKey="value" fill="var(--color-value)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </Panel>
  );
}

const DONUT_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

/**
 * Donut chart for a share breakdown.
 * `data` is [{ name, value }] and each slice gets its own colour.
 */
export function DonutBreakdown({ title, description, data = [] }) {
  const config = Object.fromEntries(
    data.map((entry, index) => [
      entry.name,
      { label: entry.name, color: DONUT_COLORS[index % DONUT_COLORS.length] },
    ])
  );

  return (
    <Panel title={title} description={description}>
      <ChartContainer config={config} className="mx-auto aspect-square h-64">
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent nameKey="name" hideLabel />}
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={92}
            paddingAngle={3}
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={DONUT_COLORS[index % DONUT_COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>

      <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs">
        {data.map((entry, index) => (
          <li key={entry.name} className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-[3px]"
              style={{
                backgroundColor: DONUT_COLORS[index % DONUT_COLORS.length],
              }}
            />
            <span className="text-ink-soft">
              {entry.name}{" "}
              <span className="font-semibold text-ink">{entry.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

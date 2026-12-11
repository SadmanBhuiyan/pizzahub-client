"use client";

import { useEffect, useMemo, useState } from "react";
import { Receipt } from "lucide-react";
import { getAdminTransactions } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { DashboardHeading, EmptyState, StatCard } from "@/components/dashboard/ui";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAdminTransactions()
      .then((data) => {
        if (active) setTransactions(data.transactions || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const totals = useMemo(() => {
    const paid = transactions.filter((entry) => entry.status === "paid");
    return {
      count: paid.length,
      amount: paid.reduce((sum, entry) => sum + Number(entry.amount || 0), 0),
    };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Transactions"
        title="Premium subscriptions"
        description="Every verified Stripe payment for vendor Premium plans."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Paid transactions"
          value={totals.count}
          icon={Receipt}
          tone="basil"
        />
        <StatCard
          label="Subscription revenue"
          value={formatPrice(totals.amount)}
          icon={Receipt}
          tone="amber"
          hint="Recorded from Stripe webhooks"
        />
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="When a vendor upgrades to Premium, the payment will appear here."
          icon={Receipt}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-foreground/8">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Reference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((entry) => (
                <TableRow key={entry._id}>
                  <TableCell>
                    <p className="font-semibold">{entry.userName}</p>
                    <p className="text-xs text-ink-soft">{entry.userEmail}</p>
                  </TableCell>
                  <TableCell className="capitalize">{entry.plan}</TableCell>
                  <TableCell className="font-semibold">
                    {formatPrice(entry.amount)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        entry.status === "paid"
                          ? "bg-basil-soft text-basil"
                          : "bg-tomato-soft text-destructive"
                      }
                    >
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-ink-soft">
                    {formatDate(entry.createdAt)}
                  </TableCell>
                  <TableCell className="max-w-48 truncate text-xs text-ink-soft">
                    {entry.stripeSessionId || entry.reference || "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

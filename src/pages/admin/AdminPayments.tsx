import { Download, DollarSign, CreditCard, RefreshCcw, ArrowDownToLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "MRR", value: "$48,290", icon: DollarSign },
  { label: "Transactions (30d)", value: "1,284", icon: CreditCard },
  { label: "Refund rate", value: "1.8%", icon: RefreshCcw },
  { label: "Pending payouts", value: "$12,540", icon: ArrowDownToLine },
];

const txns = [
  { id: "TXN-3920", user: "Joeddy Moody", course: "Pro plan", amount: 19, status: "succeeded", date: "Apr 24" },
  { id: "TXN-3919", user: "Andrea Yates", course: "Educator plan", amount: 49, status: "succeeded", date: "Apr 24" },
  { id: "TXN-3918", user: "Robert Martin", course: "AWS Cloud Practitioner", amount: 22, status: "refunded", date: "Apr 23" },
  { id: "TXN-3917", user: "Pele Cataldi", course: "Python Bootcamp", amount: 18, status: "succeeded", date: "Apr 23" },
  { id: "TXN-3916", user: "Kenji Tanaka", course: "Pro plan", amount: 19, status: "succeeded", date: "Apr 22" },
  { id: "TXN-3915", user: "Maria Lopez", course: "Graphic Design Masterclass", amount: 19, status: "failed", date: "Apr 22" },
];

const statusStyles: Record<string, string> = {
  succeeded: "bg-success-soft text-success",
  refunded: "bg-warning-soft text-warning",
  failed: "bg-destructive/10 text-destructive",
};

const AdminPayments = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Payments &amp; subscriptions</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track revenue, manage subscriptions, and process refunds.
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <s.icon className="h-5 w-5" />
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold">Recent transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">ID</th>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {txns.map((t) => (
                <tr key={t.id} className="transition-base hover:bg-secondary/40">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{t.id}</td>
                  <td className="px-5 py-4 font-semibold">{t.user}</td>
                  <td className="px-5 py-4 text-muted-foreground">{t.course}</td>
                  <td className="px-5 py-4 font-bold">${t.amount}.00</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize ${statusStyles[t.status]}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPayments;

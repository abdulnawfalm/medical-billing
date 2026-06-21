import type { ReactNode } from "react";
import {
  DollarSign,
  CreditCard,
  Receipt,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  ChevronDown,
  Download,
  Plus,
  Send,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";

/* ---------------- Types ---------------- */

type GoodDirection = "up" | "down";

interface Stat {
  label: string;
  value: string;
  change: number;
  goodDirection: GoodDirection;
  icon: LucideIcon;
  series: number[];
}

interface BillingPoint {
  month: string;
  billed: number;
  collected: number;
}

interface RingStat {
  label: string;
  value: string;
}

interface BarDatum {
  label: string;
  amount: number;
  color: string;
}

interface Activity {
  icon: LucideIcon;
  tint: string;
  text: string;
  time: string;
}

/* ---------------- Dummy data ---------------- */

const stats: Stat[] = [
  { label: "Total Revenue", value: "$1.24M", change: 12.5, goodDirection: "up", icon: DollarSign, series: [820, 910, 880, 1010, 1180, 1240] },
  { label: "Payments Collected", value: "$982K", change: 9.4, goodDirection: "up", icon: CreditCard, series: [760, 820, 800, 890, 940, 982] },
  { label: "Outstanding A/R", value: "$486K", change: -4.2, goodDirection: "down", icon: Receipt, series: [560, 540, 520, 505, 495, 486] },
  { label: "Active Patients", value: "3,218", change: 5.1, goodDirection: "up", icon: Users, series: [2900, 2980, 3040, 3110, 3170, 3218] },
];

const billing: BillingPoint[] = [
  { month: "Jan", billed: 1020, collected: 905 },
  { month: "Feb", billed: 1150, collected: 1010 },
  { month: "Mar", billed: 1080, collected: 980 },
  { month: "Apr", billed: 1240, collected: 1095 },
  { month: "May", billed: 1190, collected: 1070 },
  { month: "Jun", billed: 1320, collected: 1180 },
];

const collectionRate = 89.4;

const ringStats: RingStat[] = [
  { label: "Billed", value: "$1.32M" },
  { label: "Collected", value: "$1.18M" },
  { label: "Outstanding", value: "$142K" },
];

const arAging: BarDatum[] = [
  { label: "Current (0–30)", amount: 286, color: "#22c55e" },
  { label: "31–60 days", amount: 112, color: "#f59e0b" },
  { label: "61–90 days", amount: 58, color: "#f97316" },
  { label: "90+ days", amount: 30, color: "#ef4444" },
];

const paymentMethods: BarDatum[] = [
  { label: "Insurance", amount: 609, color: "#2563eb" },
  { label: "Card", amount: 206, color: "#22c55e" },
  { label: "Bank Transfer", amount: 118, color: "#8b5cf6" },
  { label: "Cash", amount: 49, color: "#f59e0b" },
];

const activities: Activity[] = [
  { icon: CreditCard, tint: "bg-green-50 text-green-600", text: "Payment received — $1,240 from Aetna", time: "12m ago" },
  { icon: Send, tint: "bg-blue-50 text-blue-600", text: "Invoice INV-20472 sent to Sarah Johnson", time: "1h ago" },
  { icon: ShieldCheck, tint: "bg-violet-50 text-violet-600", text: "Eligibility verified — Michael Chen", time: "2h ago" },
  { icon: UserPlus, tint: "bg-sky-50 text-sky-600", text: "New patient registered — Olivia Martinez", time: "3h ago" },
  { icon: Receipt, tint: "bg-amber-50 text-amber-600", text: "Adjustment posted on INV-20460", time: "5h ago" },
];

/* ---------------- Pieces ---------------- */

function Sparkline({ data, className }: { data: number[]; className?: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const n = data.length;
  const pts = data.map((v, i) => {
    const x = (i / (n - 1)) * 100;
    const t = (v - min) / (max - min || 1);
    const y = 28 - t * 24;
    return { x, y };
  });
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const area = `${line} L 100 30 L 0 30 Z`;
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={className}>
      <path d={area} fill="#2563eb" fillOpacity="0.1" />
      <path d={line} fill="none" stroke="#2563eb" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function StatCard({ label, value, change, goodDirection, icon: Icon, series }: Stat) {
  const up = change >= 0;
  const good = (up && goodDirection === "up") || (!up && goodDirection === "down");
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <Icon size={18} />
          </div>
          <span className="text-sm text-slate-500 truncate">{label}</span>
        </div>
        <span className={clsx("inline-flex items-center gap-0.5 text-xs font-medium shrink-0", good ? "text-green-600" : "text-red-600")}>
          <Arrow size={13} />
          {Math.abs(change)}%
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">{value}</p>
      <Sparkline data={series} className="mt-3 w-full h-10" />
    </div>
  );
}

interface CardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

function Card({ title, subtitle, action, children, className }: CardProps) {
  return (
    <div className={clsx("bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-full", className)}>
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5 truncate">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
}

function BilledCollected({ data }: { data: BillingPoint[] }) {
  const max = Math.max(...data.flatMap((d) => [d.billed, d.collected]));
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-5 mb-5 text-xs">
        <span className="inline-flex items-center gap-2 text-slate-500">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-200" /> Billed
        </span>
        <span className="inline-flex items-center gap-2 text-slate-500">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" /> Collected
        </span>
      </div>
      <div className="flex-1 flex gap-3 sm:gap-5 min-h-0">
        {data.map((d) => (
          <div key={d.month} className="flex-1 flex flex-col gap-2">
            <div className="flex-1 flex items-end justify-center gap-1.5 min-h-0">
              <div className="w-3 rounded-t-md bg-blue-200" style={{ height: `${(d.billed / max) * 100}%` }} />
              <div className="w-3 rounded-t-md bg-blue-600" style={{ height: `${(d.collected / max) * 100}%` }} />
            </div>
            <span className="text-center text-xs text-slate-400">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CollectionRing({ rate, stats }: { rate: number; stats: RingStat[] }) {
  return (
    <div className="h-full flex flex-col items-center justify-between gap-6">
      <div className="relative w-40 h-40 mt-1">
        <svg viewBox="0 0 42 42" className="w-full h-full">
          <circle cx="21" cy="21" r="16" fill="none" stroke="#f1f5f9" strokeWidth="4" />
          <g transform="rotate(-90 21 21)">
            <circle
              cx="21"
              cy="21"
              r="16"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              pathLength={100}
              strokeDasharray={`${rate} ${100 - rate}`}
              strokeLinecap="round"
            />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900 tabular-nums">{rate}%</span>
          <span className="text-xs text-slate-400">Collection rate</span>
        </div>
      </div>
      <div className="w-full space-y-3">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center justify-between">
            <span className="text-sm text-slate-500">{s.label}</span>
            <span className="text-sm font-semibold text-slate-900 tabular-nums">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ARAging({ data }: { data: BarDatum[] }) {
  const total = data.reduce((s, d) => s + d.amount, 0);
  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-slate-600">{d.label}</span>
            <span className="text-sm font-medium text-slate-900 tabular-nums">${d.amount}K</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${(d.amount / total) * 100}%`, backgroundColor: d.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function PaymentMethods({ data }: { data: BarDatum[] }) {
  const total = data.reduce((s, d) => s + d.amount, 0);
  return (
    <div className="h-full flex flex-col justify-between gap-5">
      <div className="h-3 w-full rounded-full overflow-hidden flex">
        {data.map((d) => (
          <div key={d.label} style={{ width: `${(d.amount / total) * 100}%`, backgroundColor: d.color }} />
        ))}
      </div>
      <div className="space-y-3">
        {data.map((d) => {
          const pct = ((d.amount / total) * 100).toFixed(0);
          return (
            <div key={d.label} className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
              <span className="text-sm text-slate-600 flex-1">{d.label}</span>
              <span className="text-sm font-medium text-slate-900 tabular-nums">${d.amount}K</span>
              <span className="text-xs text-slate-400 w-8 text-right tabular-nums">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActivityFeed({ data }: { data: Activity[] }) {
  return (
    <div className="h-full flex flex-col justify-between gap-1">
      {data.map((a, i) => {
        const Icon = a.icon;
        return (
          <div key={i} className="flex items-start gap-3 py-1">
            <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", a.tint)}>
              <Icon size={15} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-700 leading-snug">{a.text}</p>
              <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

export default function Dashboard() {
  return (
    <div className="min-h-full bg-slate-50 p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back — here's your practice at a glance</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Calendar size={16} />
            Last 30 days
            <ChevronDown size={15} className="text-slate-400" />
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Download size={16} />
            Export
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            New Invoice
          </button>
        </div>
      </div>

      {/* KPI cards with sparklines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Bar chart + collection ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card title="Billed vs Collected" subtitle="Last 6 months" className="lg:col-span-2">
          <BilledCollected data={billing} />
        </Card>
        <Card title="Collection Rate" subtitle="This month">
          <CollectionRing rate={collectionRate} stats={ringStats} />
        </Card>
      </div>

      {/* Aging + methods + activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="A/R Aging" subtitle="Outstanding by age">
          <ARAging data={arAging} />
        </Card>
        <Card title="Payments by Method" subtitle="This month">
          <PaymentMethods data={paymentMethods} />
        </Card>
        <Card title="Recent Activity" subtitle="Across your practice">
          <ActivityFeed data={activities} />
        </Card>
      </div>
    </div>
  );
}
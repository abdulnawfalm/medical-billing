import { Plus, FileText } from "lucide-react";
import clsx from "clsx";
import type { Invoice, InvoiceStatus } from "./types/types";

const statusStyles: Record<InvoiceStatus, string> = {
  Paid: "bg-green-50 text-green-700 border-green-200",
  Sent: "bg-blue-50 text-blue-700 border-blue-200",
  Overdue: "bg-red-50 text-red-700 border-red-200",
  Draft: "bg-amber-50 text-amber-700 border-amber-200",
};

function formatAmount(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

interface InvoicesProps {
  invoices: Invoice[];
  onNew: () => void;
}

export default function Invoices({ invoices, onNew }: InvoicesProps) {
  const total = invoices.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="min-h-full bg-slate-50 p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>
          <p className="text-sm text-slate-500 mt-1">
            {invoices.length} {invoices.length === 1 ? "invoice" : "invoices"} · {formatAmount(total)} billed
          </p>
        </div>
        <button
          type="button"
          onClick={onNew}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          New Bill
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {invoices.length === 0 ? (
          <div className="p-12 text-center">
            <FileText size={28} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">No invoices yet — create your first bill.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <th className="font-medium px-5 py-3">Invoice</th>
                  <th className="font-medium px-5 py-3">Patient</th>
                  <th className="font-medium px-5 py-3">Provider</th>
                  <th className="font-medium px-5 py-3">Payer</th>
                  <th className="font-medium px-5 py-3 text-right">Amount</th>
                  <th className="font-medium px-5 py-3">Status</th>
                  <th className="font-medium px-5 py-3 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-700 whitespace-nowrap">{inv.id}</td>
                    <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{inv.patient}</td>
                    <td className="px-5 py-3 text-slate-500 whitespace-nowrap">{inv.provider}</td>
                    <td className="px-5 py-3 text-slate-500 whitespace-nowrap">{inv.payer}</td>
                    <td className="px-5 py-3 text-right text-slate-700 tabular-nums whitespace-nowrap">
                      {formatAmount(inv.amount)}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={clsx(
                          "inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
                          statusStyles[inv.status]
                        )}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-slate-400 whitespace-nowrap">{inv.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
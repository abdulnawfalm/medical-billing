import { useState } from "react";
import type { ReactNode } from "react";
import { FileText, Save, X } from "lucide-react";
import type { Invoice, InvoiceStatus } from "./types/types";

const providers = [
  "Dr. Aisha Patel",
  "Dr. Carlos Romero",
  "Dr. Susan Lee",
  "Dr. David Okafor",
  "Dr. Maria Gomez",
];
const payers = ["Aetna", "Blue Cross", "UnitedHealthcare", "Cigna", "Medicare", "Humana", "Self-pay"];
const statuses: InvoiceStatus[] = ["Draft", "Sent", "Paid", "Overdue"];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

interface CreateBillProps {
  onCreate: (invoice: Invoice) => void;
  onCancel: () => void;
}

export default function CreateBill({ onCreate, onCancel }: CreateBillProps) {
  const [patient, setPatient] = useState("");
  const [provider, setProvider] = useState("Dr. Aisha Patel");
  const [payer, setPayer] = useState("Aetna");
  const [service, setService] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<InvoiceStatus>("Draft");
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState("");

  const handleSubmit = (): void => {
    const amt = parseFloat(amount);
    if (!patient.trim() || !service.trim() || !amount || Number.isNaN(amt) || amt <= 0) {
      setError("Please enter a patient, a service description, and a valid amount.");
      return;
    }

    const invoice: Invoice = {
      id: "INV-" + (20000 + Math.floor(Math.random() * 9000)),
      patient: patient.trim(),
      provider,
      payer,
      service: service.trim(),
      amount: amt,
      status,
      date: new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    onCreate(invoice);
  };

  return (
    <div className="min-h-full bg-slate-50 p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Create Bill</h1>
        <p className="text-sm text-slate-500 mt-1">Generate a new patient invoice</p>
      </div>

      <div className="max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100">
          <FileText size={18} className="text-blue-600" />
          <h2 className="text-sm font-semibold text-slate-900">Bill details</h2>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Patient name">
              <input
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                placeholder="e.g. Sarah Johnson"
                className={inputClass}
              />
            </Field>

            <Field label="Provider">
              <select value={provider} onChange={(e) => setProvider(e.target.value)} className={inputClass}>
                {providers.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Payer">
              <select value={payer} onChange={(e) => setPayer(e.target.value)} className={inputClass}>
                {payers.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Amount (USD)">
              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={inputClass}
              />
            </Field>

            <Field label="Status">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
                className={inputClass}
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Date">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Service / Description">
            <textarea
              value={service}
              onChange={(e) => setService(e.target.value)}
              rows={3}
              placeholder="e.g. Office visit — 99213, lab panel"
              className={`${inputClass} resize-none`}
            />
          </Field>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <X size={16} />
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <Save size={16} />
              Create bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
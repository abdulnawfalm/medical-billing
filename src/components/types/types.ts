export type InvoiceStatus = "Paid" | "Sent" | "Overdue" | "Draft";

export interface Invoice {
  id: string;
  patient: string;
  provider: string;
  payer: string;
  service: string;
  amount: number;
  status: InvoiceStatus;
  date: string; // display date, e.g. "Jun 18, 2026"
}
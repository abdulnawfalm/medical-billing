import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Invoices from "./components/Invoices";
import CreateBill from "./components/CreateBill";
import Login from "./components/Login";
import type { User } from "./components/types/auth";
import type { Invoice } from "./components/types/types";


// Seed data so the Invoices page isn't empty on first load.
const seedInvoices: Invoice[] = [
  { id: "INV-20472", patient: "Sarah Johnson", provider: "Dr. Aisha Patel", payer: "Aetna", service: "Office visit — 99213", amount: 1240, status: "Paid", date: "Jun 18, 2026" },
  { id: "INV-20471", patient: "Michael Chen", provider: "Dr. Carlos Romero", payer: "Blue Cross", service: "Lab panel", amount: 860.5, status: "Sent", date: "Jun 18, 2026" },
  { id: "INV-20468", patient: "Emily Davis", provider: "Dr. Susan Lee", payer: "UnitedHealthcare", service: "MRI — lumbar", amount: 2310, status: "Overdue", date: "Jun 17, 2026" },
  { id: "INV-20465", patient: "David Wilson", provider: "Dr. David Okafor", payer: "Cigna", service: "Follow-up visit", amount: 540, status: "Paid", date: "Jun 17, 2026" },
  { id: "INV-20463", patient: "Olivia Martinez", provider: "Dr. Aisha Patel", payer: "Medicare", service: "Echocardiogram", amount: 1975.25, status: "Sent", date: "Jun 16, 2026" },
  { id: "INV-20460", patient: "James Anderson", provider: "Dr. Susan Lee", payer: "Humana", service: "Physical therapy", amount: 720, status: "Paid", date: "Jun 16, 2026" },
];

function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-full bg-slate-50 p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-12 text-center text-sm text-slate-400">
        This section is coming soon.
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [active, setActive] = useState<string>("Dashboard");
  const [invoices, setInvoices] = useState<Invoice[]>(seedInvoices);

  // Not signed in -> show the login screen.
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const handleCreate = (invoice: Invoice): void => {
    setInvoices((prev) => [invoice, ...prev]); // newest first
    setActive("Invoices"); // jump to the list so the new bill is visible
  };

  const handleLogout = (): void => {
    setUser(null);
    setActive("Dashboard");
  };

  const renderContent = () => {
    switch (active) {
      case "Dashboard":
        return <Dashboard />;
      case "Invoices":
        return <Invoices invoices={invoices} onNew={() => setActive("Create Bill")} />;
      case "Create Bill":
        return <CreateBill onCreate={handleCreate} onCancel={() => setActive("Invoices")} />;
      default:
        return <Placeholder title={active} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar active={active} onNavigate={setActive} user={user} onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  );
}

export default App;
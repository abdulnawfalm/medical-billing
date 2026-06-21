import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Receipt,
  CreditCard,
  ClipboardList,
  ChevronDown,
  Settings,
  ShieldCheck,
  Stethoscope,
  Activity,
  LogOut,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface NavItem {
  name: string;
  icon: LucideIcon;
  children?: string[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const sections: NavSection[] = [
  {
    title: "Overview",
    items: [{ name: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Patient Management",
    items: [
      { name: "Patients", icon: Users, children: ["All Patients", "Registration"] },
      { name: "Providers", icon: Stethoscope, children: ["Doctors"] },
    ],
  },
  {
    title: "Revenue Cycle",
    items: [
      { name: "Billing", icon: Receipt, children: ["Create Bill", "Invoices", "Adjustments"] },
      { name: "Payments", icon: CreditCard },
    ],
  },
  {
    title: "Insurance",
    items: [{ name: "Insurance", icon: ShieldCheck, children: ["Providers", "Eligibility"] }],
  },
  {
    title: "Reporting",
    items: [{ name: "Reports", icon: ClipboardList, children: ["Revenue", "Analytics"] }],
  },
  {
    title: "System",
    items: [{ name: "Settings", icon: Settings }],
  },
];

interface SidebarProps {
  active: string;
  onNavigate: (name: string) => void;
  user: { name: string; role: string };
  onLogout: () => void;
}

export default function Sidebar({ active, onNavigate, user, onLogout }: SidebarProps) {
  const [openMenus, setOpenMenus] = useState<string[]>(["Billing"]);

  const toggleMenu = (menu: string): void => {
    setOpenMenus((prev) =>
      prev.includes(menu) ? prev.filter((x) => x !== menu) : [...prev, menu]
    );
  };

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col h-screen">
      {/* Brand */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-slate-100">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0">
          <Activity size={18} strokeWidth={2.25} />
        </div>
        <div className="min-w-0">
          <h1 className="text-sm font-semibold text-slate-900 leading-tight truncate">
            MedBill Pro
          </h1>
          <p className="text-xs text-slate-400 leading-tight">Medical Billing Suite</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {sections.map((section, i) => (
          <div key={section.title} className={i === sections.length - 1 ? "mb-1" : "mb-5"}>
            <p className="px-2.5 mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {section.title}
            </p>

            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const hasActiveChild = item.children?.includes(active) ?? false;
                // Auto-open a menu whenever its child is the active view.
                const isOpen = openMenus.includes(item.name) || hasActiveChild;
                const isLeafActive = !item.children && active === item.name;

                return (
                  <div key={item.name} className="relative">
                    {isLeafActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-blue-600" />
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        item.children ? toggleMenu(item.name) : onNavigate(item.name)
                      }
                      className={clsx(
                        "w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors duration-150",
                        isLeafActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={18}
                          className={clsx(
                            "shrink-0 transition-colors",
                            isLeafActive || hasActiveChild ? "text-blue-600" : "text-slate-400"
                          )}
                        />
                        <span
                          className={clsx(
                            "truncate",
                            isLeafActive ? "font-semibold" : "font-medium",
                            hasActiveChild && "text-slate-900"
                          )}
                        >
                          {item.name}
                        </span>
                      </span>

                      {item.children && (
                        <ChevronDown
                          size={15}
                          className={clsx(
                            "shrink-0 text-slate-400 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      )}
                    </button>

                    {item.children && (
                      <div
                        className={clsx(
                          "overflow-hidden transition-all duration-300",
                          isOpen ? "max-h-60 opacity-100 mt-1" : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="ml-5 pl-3 border-l border-slate-200 space-y-0.5">
                          {item.children.map((child) => {
                            const childActive = active === child;
                            return (
                              <button
                                type="button"
                                key={child}
                                onClick={() => onNavigate(child)}
                                className={clsx(
                                  "w-full text-left block rounded-md px-2.5 py-1.5 text-sm transition-colors duration-150",
                                  childActive
                                    ? "bg-blue-50 text-blue-700 font-medium"
                                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                                )}
                              >
                                {child}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Account + logout */}
      <div className="border-t border-slate-100 p-3">
        <div className="flex items-center gap-3 px-2 py-1.5">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-semibold flex items-center justify-center shrink-0">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-800 leading-tight truncate">{user.name}</p>
            <p className="text-xs text-slate-400 leading-tight truncate">{user.role}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Log out"
            aria-label="Log out"
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}
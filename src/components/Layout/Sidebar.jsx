import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  PlusSquare,
  FileText,
  BarChart2,
  Folder,
  FileCheck,
  Settings,
  Menu,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import logo from "../../assets/logo.png";

const menuSections = [
  {
    name: "Dashboard",
    icon: <Home size={18} />,
    path: "/",
  },
  {
    name: "Create",
    icon: <PlusSquare size={18} />,
    children: [
      { name: "Building", path: "/create/building" },
      { name: "Unit", path: "/create/unit" },
      { name: "Tenant", path: "/create/tenant" },
    ],
  },
  {
    name: "Contract",
    icon: <FileText size={18} />,
    path: "/contracts",
  },
  {
    name: "Charts of Accounts",
    icon: <Folder size={18} />,
    path: "/charts",
  },
  {
    name: "Accounting Vouchers",
    icon: <FileCheck size={18} />,
    children: [
      { name: "Receipt Voucher", path: "/vouchers/receipt" },
      { name: "Payment Voucher", path: "/vouchers/payment" },
      { name: "Journal Voucher", path: "/vouchers/journal" },
      { name: "Sales Voucher", path: "/vouchers/sales" },
      { name: "Purchase Voucher", path: "/vouchers/purchase" },
      { name: "Debit Note", path: "/vouchers/debit" },
      { name: "Credit Note", path: "/vouchers/credit" },
    ],
  },
  {
    name: "VAT Report",
    icon: <BarChart2 size={18} />,
    path: "/vat",
  },
  {
    name: "Registers",
    icon: <Folder size={18} />,
    path: "/registers",
  },
  {
    name: "Reports",
    icon: <BarChart2 size={18} />,
    children: [
      { name: "Trial Balance", path: "/reports/trial-balance" },
      { name: "Cash Flow", path: "/reports/cash-flow" },
      { name: "Day Book", path: "/reports/day-book" },
      { name: "Statement of Accounts", path: "/reports/statements" },
      { name: "Balance Sheet", path: "/reports/balance-sheet" },
      { name: "Profit and Loss", path: "/reports/profit-loss" },
    ],
  },
  {
    name: "Settings",
    icon: <Settings size={18} />,
    path: "/settings",
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div
      className={`bg-black text-gold h-screen transition-all duration-300 ${
        open ? "w-64" : "w-20"
      } flex flex-col border-r border-gold/30`}
    >
      {/* --- Logo & Toggle --- */}
      <div className="flex items-center justify-between p-4 border-b border-gold/30">
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            className={`transition-all duration-300 ${
              open ? "w-24 h-24" : "w-10 h-10 mx-auto"
            }`}
          />
          {open && <span className="text-lg font-bold text-gold"></span>}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="p-1 rounded-md hover:bg-gold/10 text-gold"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* --- Menu --- */}
      <nav className="flex-1 overflow-y-auto mt-4 text-sm font-medium">
        {menuSections.map((section) => (
          <div key={section.name} className="px-2">
            {section.children ? (
              <>
                <button
                  onClick={() => toggleExpand(section.name)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-gold/10 transition ${
                    expanded[section.name] ? "bg-gold/10" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {section.icon}
                    {open && <span>{section.name}</span>}
                  </div>
                  {open &&
                    (expanded[section.name] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    ))}
                </button>

                {expanded[section.name] && open && (
                  <div className="ml-8 mt-1 space-y-1">
                    {section.children.map((child) => (
                      <NavLink
                        key={child.name}
                        to={child.path}
                        className={({ isActive }) =>
                          `block p-2 rounded-md hover:bg-gold/10 transition ${
                            isActive ? "bg-gold/20 text-gold" : "text-gray-300"
                          }`
                        }
                      >
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={section.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 p-2 rounded-lg hover:bg-gold/10 transition ${
                    isActive ? "bg-gold/20 text-gold" : "text-gray-300"
                  }`
                }
              >
                {section.icon}
                {open && <span>{section.name}</span>}
              </NavLink>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiPieChart,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: FiHome,
  },
  {
    name: "Portfolio",
    href: "/portfolio",
    icon: FiPieChart,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: FiBarChart2,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: FiSettings,
  },
];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">
        FinSight AI
      </h2>

     <nav className="space-y-2">
  {menuItems.map((item) => {
    const Icon = item.icon;

    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
          pathname === item.href
            ? "bg-blue-600 text-white"
            : "hover:bg-slate-800"
        }`}
      >
        <Icon size={18} />

        <span>{item.name}</span>
      </Link>
    );
  })}
</nav>
    </aside>
  );
}
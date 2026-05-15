"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  BarChart3,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Patients",
    icon: Users,
    href: "/patients",
  },
  {
    title: "Appointments",
    icon: Calendar,
    href: "/appointments",
  },
  {
    title: "Prescriptions",
    icon: FileText,
    href: "/prescriptions",
  },

  {
  title: "Analytics",
  icon: BarChart3,
  href: "/admin/analytics",
  },
  {
  title: "Calendar",
  icon: Calendar,
  href: "/appointments/calendar",
},
  {
    title: "Availability",
    icon: Calendar,
    href: "/doctor/availability",
  },
  {
    title: "Book Appointment",
    icon: Calendar,
    href: "/appointments/book",
  },
    {
    title: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-white">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600">
          Clinic CMS
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
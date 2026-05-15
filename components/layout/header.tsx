"use client";

import { Bell, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();

    router.push("/login");
  }

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell className="text-gray-600" />
        </button>

        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center font-semibold text-blue-600">
            D
          </div>

          <div>
            <p className="text-sm font-medium">
              Doctor
            </p>

            <p className="text-xs text-gray-500">
              Logged In
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-red-50"
        >
          <LogOut className="text-red-500" />
        </button>
      </div>
    </header>
  );
}
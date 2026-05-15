"use client";

import { supabase } from "@/lib/supabase/client";

export default function TestPage() {
  async function testConnection() {
    const { data, error } = await supabase
      .from("test")
      .select("*");

    console.log(data);
    console.log(error);
  }

  return (
    <div className="p-10">
      <button
        onClick={testConnection}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Test Supabase
      </button>
    </div>
  );
}
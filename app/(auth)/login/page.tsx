"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      alert(error.message);
      return;
    }

    const {
  data: { user },
} = await supabase.auth.getUser();

if (!user) {
  return;
}

const { data: dbUser } =
  await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

// ROLE BASED REDIRECT
if (dbUser?.role === "patient") {
  window.location.href =
    "/patient/dashboard";
} else {
  window.location.href =
    "/dashboard";
}
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
          Clinic Login
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Sign in to continue
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-3"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-lg px-4 py-3"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() =>
              router.push(
                "/patient-signup"
              )
            }
            className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg"
          >
            Create Patient Account
          </button>
        </form>
      </div>
    </div>
  );
}
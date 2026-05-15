"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";

export default function PatientSignupPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      full_name: "",
      phone: "",
      age: "",
      gender: "Male",
      email: "",
      password: "",
    });

  async function handleSignup(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    // CREATE AUTH USER
    const {
      data: authData,
      error: authError,
    } = await supabase.auth.signUp({
      email: formData.email,
      password:
        formData.password,
    });

    if (
      authError ||
      !authData.user
    ) {
      alert(
        authError?.message
      );

      setLoading(false);

      return;
    }

    // INSERT USER ROLE
    await supabase
      .from("users")
      .insert({
        id: authData.user.id,
        email: formData.email,
        role: "patient",
      });

    // CREATE PATIENT PROFILE
    await supabase
      .from("patients")
      .insert({
        user_id:
          authData.user.id,

        full_name:
          formData.full_name,

        phone:
          formData.phone,

        age: Number(
          formData.age
        ),

        gender:
          formData.gender,

        patient_id:
          `PAT-${Date.now()}`,
      });

    alert(
      "Patient account created successfully"
    );

    router.push("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-5">
      <div className="w-full max-w-2xl bg-white border rounded-2xl p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Patient Registration
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Create patient account
        </p>

        <form
          onSubmit={handleSignup}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <input
            type="text"
            placeholder="Full Name"
            className="border rounded-xl px-4 py-3"
            value={
              formData.full_name
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                full_name:
                  e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Phone"
            className="border rounded-xl px-4 py-3"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone:
                  e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Age"
            className="border rounded-xl px-4 py-3"
            value={formData.age}
            onChange={(e) =>
              setFormData({
                ...formData,
                age:
                  e.target.value,
              })
            }
          />

          <select
            className="border rounded-xl px-4 py-3"
            value={
              formData.gender
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                gender:
                  e.target.value,
              })
            }
          >
            <option>
              Male
            </option>

            <option>
              Female
            </option>

            <option>
              Other
            </option>
          </select>

          <input
            type="email"
            placeholder="Email"
            className="border rounded-xl px-4 py-3"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email:
                  e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-xl px-4 py-3"
            value={
              formData.password
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                password:
                  e.target.value,
              })
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl"
          >
            {loading
              ? "Creating Account..."
              : "Create Patient Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
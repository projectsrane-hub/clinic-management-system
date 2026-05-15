"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase/client";

import { getAvailableSlots } from "@/lib/utils/get-available-slots";

import { getCurrentUser } from "@/lib/auth/session";

export default function BookAppointmentPage() {
  const [patient, setPatient] =
    useState<any>(null);

  const [doctors, setDoctors] =
    useState<any[]>([]);

  const [selectedDoctor,
    setSelectedDoctor] =
    useState("");

  const [selectedDate,
    setSelectedDate] =
    useState("");

  const [slots, setSlots] =
    useState<string[]>([]);

  const [selectedSlot,
    setSelectedSlot] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    fetchDoctors();
    fetchPatient();
  }, []);

  async function fetchPatient() {
    const user =
      await getCurrentUser();

    setPatient(user);
  }

  async function fetchDoctors() {
  const { data, error } =
    await supabase
      .from("users")
      .select("*")
      .eq("role", "doctor");

  console.log(
    "Doctors:",
    data
  );

  console.log(
    "Doctor Error:",
    error
  );

  setDoctors(data || []);
}

  async function handleCheckSlots() {
    if (
      !selectedDoctor ||
      !selectedDate
    ) {
      alert(
        "Select doctor and date"
      );

      return;
    }

    const availableSlots =
      await getAvailableSlots(
        selectedDoctor,
        selectedDate
      );

    setSlots(availableSlots);
  }

  async function handleBook() {
    if (
      !selectedDoctor ||
      !selectedDate ||
      !selectedSlot
    ) {
      alert(
        "Please complete all fields"
      );

      return;
    }

    setLoading(true);

    // GET PATIENT RECORD
    const { data: patientRecord } =
      await supabase
        .from("patients")
        .select("*")
        .eq(
          "phone",
          patient?.email
        )
        .single();

    const { error } =
      await supabase
        .from("appointments")
        .insert({
          patient_id:
            patientRecord?.id,

          doctor_id:
            selectedDoctor,

          appointment_date:
            selectedDate,

          appointment_time:
            selectedSlot,

          reason,

          status: "Pending",
        });

    setLoading(false);

    if (error) {
      alert(error.message);

      return;
    }

    alert(
      "Appointment booked successfully"
    );

    setSelectedSlot("");
    setReason("");

    handleCheckSlots();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Book Appointment
        </h1>

        <p className="text-gray-500 mt-2">
          Schedule doctor consultation
        </p>
      </div>

      <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-6">
        {/* DOCTOR */}
        <div>
          <label className="block mb-2 font-medium">
            Select Doctor
          </label>

          <select
            className="w-full border rounded-xl px-4 py-3"
            value={
              selectedDoctor
            }
            onChange={(e) =>
              setSelectedDoctor(
                e.target.value
              )
            }
          >
            <option value="">
              Choose Doctor
            </option>

            {doctors.map(
              (doctor) => (
                <option
                  key={doctor.id}
                  value={doctor.id}
                >
                  {doctor.full_name || doctor.email}
                </option>
              )
            )}
          </select>
        </div>

        {/* DATE */}
        <div>
          <label className="block mb-2 font-medium">
            Appointment Date
          </label>

          <input
            type="date"
            className="w-full border rounded-xl px-4 py-3"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(
                e.target.value
              )
            }
          />
        </div>

        {/* CHECK */}
        <button
          onClick={
            handleCheckSlots
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Check Available Slots
        </button>

        {/* SLOTS */}
        {slots.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4">
              Available Slots
            </h2>

            <div className="flex flex-wrap gap-3">
              {slots.map((slot) => (
                <button
                  key={slot}
                  onClick={() =>
                    setSelectedSlot(
                      slot
                    )
                  }
                  className={`px-5 py-3 rounded-xl border ${
                    selectedSlot ===
                    slot
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* REASON */}
        <div>
          <label className="block mb-2 font-medium">
            Reason
          </label>

          <textarea
            rows={4}
            placeholder="Describe symptoms or reason..."
            className="w-full border rounded-xl px-4 py-3"
            value={reason}
            onChange={(e) =>
              setReason(
                e.target.value
              )
            }
          />
        </div>

        {/* BOOK */}
        <button
          onClick={handleBook}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl"
        >
          {loading
            ? "Booking..."
            : "Book Appointment"}
        </button>
      </div>
    </div>
  );
}
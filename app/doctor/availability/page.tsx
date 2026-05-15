"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase/client";

import { getCurrentUser } from "@/lib/auth/session";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function DoctorAvailabilityPage() {
  const [doctor, setDoctor] =
    useState<any>(null);

  const [availability,
    setAvailability] =
    useState<any[]>([]);

  const [formData, setFormData] =
    useState({
      day_of_week: "Monday",
      start_time: "09:00",
      end_time: "17:00",
      slot_duration: 30,
    });

  useEffect(() => {
    fetchDoctor();
  }, []);

  async function fetchDoctor() {
    const currentUser =
      await getCurrentUser();

    setDoctor(currentUser);

    fetchAvailability(
      currentUser.id
    );
  }

  async function fetchAvailability(
    doctorId: string
  ) {
    const { data } = await supabase
      .from("doctor_availability")
      .select("*")
      .eq("doctor_id", doctorId)
      .order("created_at", {
        ascending: false,
      });

    setAvailability(data || []);
  }

  async function handleSave() {
    const { error } =
      await supabase
        .from(
          "doctor_availability"
        )
        .insert({
          doctor_id: doctor.id,

          ...formData,
        });

    if (error) {
      alert(error.message);
      return;
    }

    alert(
      "Availability added"
    );

    fetchAvailability(
      doctor.id
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Doctor Availability
        </h1>

        <p className="text-gray-500 mt-2">
          Configure consultation schedule
        </p>
      </div>

      {/* FORM */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            className="border rounded-xl px-4 py-3"
            value={
              formData.day_of_week
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                day_of_week:
                  e.target.value,
              })
            }
          >
            {DAYS.map((day) => (
              <option
                key={day}
                value={day}
              >
                {day}
              </option>
            ))}
          </select>

          <input
            type="time"
            className="border rounded-xl px-4 py-3"
            value={
              formData.start_time
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                start_time:
                  e.target.value,
              })
            }
          />

          <input
            type="time"
            className="border rounded-xl px-4 py-3"
            value={
              formData.end_time
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                end_time:
                  e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Slot Duration"
            className="border rounded-xl px-4 py-3"
            value={
              formData.slot_duration
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                slot_duration:
                  Number(
                    e.target.value
                  ),
              })
            }
          />
        </div>

        <button
          onClick={handleSave}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Save Availability
        </button>
      </div>

      {/* LIST */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-5">
          Existing Schedule
        </h2>

        {availability.length ===
        0 ? (
          <p className="text-gray-500">
            No availability added yet
          </p>
        ) : (
          <div className="space-y-4">
            {availability.map(
              (item) => (
                <div
                  key={item.id}
                  className="border rounded-2xl p-5 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-bold text-lg">
                      {
                        item.day_of_week
                      }
                    </h3>

                    <p className="text-gray-500 mt-1">
                      {
                        item.start_time
                      }
                      {" - "}
                      {
                        item.end_time
                      }
                    </p>
                  </div>

                  <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl">
                    {
                      item.slot_duration
                    }{" "}
                    mins
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
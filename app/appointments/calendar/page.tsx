"use client";

import { useEffect, useState } from "react";

import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";

import { supabase } from "@/lib/supabase/client";

export default function AppointmentCalendarPage() {
  const [date, setDate] =
    useState<any>(new Date());

  const [appointments,
    setAppointments] =
    useState<any[]>([]);

  const [selectedAppointments,
    setSelectedAppointments] =
    useState<any[]>([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    filterAppointmentsByDate();
  }, [date, appointments]);

  async function fetchAppointments() {
    const { data } = await supabase
      .from("appointments")
      .select(`
        *,
        patients (
          full_name
        )
      `)
      .order("appointment_date", {
        ascending: true,
      });

    setAppointments(data || []);
  }

  function filterAppointmentsByDate() {
    const selectedDate =
      new Date(date)
        .toISOString()
        .split("T")[0];

    const filtered =
      appointments.filter(
        (appointment) =>
          appointment.appointment_date ===
          selectedDate
      );

    setSelectedAppointments(
      filtered
    );
  }

  function getStatusColor(
    status: string
  ) {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Appointment Calendar
        </h1>

        <p className="text-gray-500 mt-2">
          Manage clinic schedule
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* CALENDAR */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <Calendar
            onChange={setDate}
            value={date}
            className="w-full border-none"
          />
        </div>

        {/* APPOINTMENTS */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-5">
            Appointments
          </h2>

          {selectedAppointments.length ===
          0 ? (
            <p className="text-gray-500">
              No appointments for this day
            </p>
          ) : (
            <div className="space-y-4">
              {selectedAppointments.map(
                (appointment) => (
                  <div
                    key={appointment.id}
                    className="border rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-lg">
                          {
                            appointment
                              .patients
                              ?.full_name
                          }
                        </h3>

                        <p className="text-gray-500 mt-1">
                          {
                            appointment.reason
                          }
                        </p>

                        <p className="text-sm text-gray-500 mt-2">
                          Time:{" "}
                          {
                            appointment.appointment_time
                          }
                        </p>
                      </div>

                      <div
                        className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusColor(
                          appointment.status
                        )}`}
                      >
                        {
                          appointment.status
                        }
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
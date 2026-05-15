"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase/client";

import { Appointment } from "@/types/appointment";

import ProtectedRoute from "@/components/auth/protected-route";

export default function AppointmentsPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>([]);

  const [loading, setLoading] =
    useState(true);

    const [statusFilter,
  setStatusFilter] =
  useState("All");

  useEffect(() => {
    fetchAppointments();
  }, []);

  async function fetchAppointments() {
    const { data, error } =
      await supabase
        .from("appointments")
        .select(`
          *,
          patients (
            full_name,
            patient_id
          )
        `)
        .order("appointment_date", {
          ascending: true,
        });

    if (error) {
      console.log(error);
    } else {
      setAppointments(data || []);
    }

    setLoading(false);
  }

  async function updateStatus(
    id: string,
    status: string
  ) {
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchAppointments();
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading appointments...
      </div>
    );
  }

return (
  <ProtectedRoute
    allowedRoles={[
      "admin",
      "doctor",
    ]}
  >
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Appointments
          </h1>

          <p className="text-gray-500 mt-1">
            Manage clinic appointments
          </p>
        </div>
      </div>

<div className="bg-white border rounded-2xl p-4 shadow-sm">
  <select
    className="border rounded-xl px-4 py-3"
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(
        e.target.value
      )
    }
  >
    <option value="All">
      All Appointments
    </option>

    <option value="Pending">
      Pending
    </option>

    <option value="Approved">
      Approved
    </option>

    <option value="Completed">
      Completed
    </option>

    <option value="Cancelled">
      Cancelled
    </option>
  </select>
</div>

      {appointments.length === 0 ? (
        <div className="bg-white border rounded-2xl p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No Appointments
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first appointment.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments
            .filter((appointment) =>
              statusFilter === "All"
                ? true
                : appointment.status ===
                  statusFilter
            )
            .map(
            (appointment) => (
              <div
                key={appointment.id}
                className="bg-white border rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {
                        appointment.patients
                          ?.full_name
                      }
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {
                        appointment.patients
                          ?.patient_id
                      }
                    </p>

                    <div className="mt-4 space-y-1 text-sm">
                      <p>
                        <span className="font-medium">
                          Date:
                        </span>{" "}
                        {
                          appointment.appointment_date
                        }
                      </p>

                      <p>
                        <span className="font-medium">
                          Time:
                        </span>{" "}
                        {
                          appointment.appointment_time
                        }
                      </p>

                      <p>
                        <span className="font-medium">
                          Reason:
                        </span>{" "}
                        {appointment.reason}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div
                      className={`px-4 py-2 rounded-xl text-center text-sm font-medium ${
                        appointment.status ===
                        "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : appointment.status ===
                            "Approved"
                          ? "bg-blue-100 text-blue-700"
                          : appointment.status ===
                            "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {appointment.status}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "Approved"
                          )
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "Completed"
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Complete
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "Cancelled"
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  </ProtectedRoute>
);
}
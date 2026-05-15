"use client";

import { useEffect, useState } from "react";

import ProtectedRoute from "@/components/auth/protected-route";

import { getCurrentUser } from "@/lib/auth/session";

import { supabase } from "@/lib/supabase/client";

export default function PatientDashboardPage() {
  const [patient,
    setPatient] =
    useState<any>(null);

  const [appointments,
    setAppointments] =
    useState<any[]>([]);

  useEffect(() => {
    fetchPatientData();
  }, []);

  async function fetchPatientData() {
    const user =
      await getCurrentUser();

    if (!user) return;

    // GET PATIENT PROFILE
    const {
      data: patientProfile,
    } = await supabase
      .from("patients")
      .select("*")
      .eq("user_id", user.id)
      .single();

    setPatient(patientProfile);

    // GET APPOINTMENTS
    const {
      data: appointmentData,
    } = await supabase
      .from("appointments")
      .select(`
        *,
        users (
          full_name,
          email
        )
      `)
      .eq(
        "patient_id",
        patientProfile?.id
      )
      .order(
        "appointment_date",
        {
          ascending: false,
        }
      );

    setAppointments(
      appointmentData || []
    );
  }

  return (
    <ProtectedRoute
      allowedRoles={[
        "patient",
      ]}
    >
      <div className="space-y-8">
        {/* HEADER */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Patient Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back,
            {" "}
            {patient?.full_name}
          </p>
        </div>

        {/* PATIENT INFO */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-5">
            My Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <p className="text-gray-500">
                Full Name
              </p>

              <p className="font-medium">
                {
                  patient?.full_name
                }
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Phone
              </p>

              <p className="font-medium">
                {patient?.phone}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Age
              </p>

              <p className="font-medium">
                {patient?.age}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Gender
              </p>

              <p className="font-medium">
                {patient?.gender}
              </p>
            </div>
          </div>
        </div>

        {/* APPOINTMENTS */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">
              My Appointments
            </h2>

            <button
              onClick={() =>
                window.location.href =
                  "/appointments/book"
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              Book Appointment
            </button>
          </div>

          {appointments.length ===
          0 ? (
            <p className="text-gray-500">
              No appointments yet
            </p>
          ) : (
            <div className="space-y-4">
              {appointments.map(
                (
                  appointment
                ) => (
                  <div
                    key={
                      appointment.id
                    }
                    className="border rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-lg">
                          Doctor:
                          {" "}
                          {
                            appointment
                              .users
                              ?.email
                          }
                        </h3>

                        <p className="text-gray-500 mt-1">
                          {
                            appointment.reason
                          }
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-medium">
                          {
                            appointment.appointment_date
                          }
                        </p>

                        <p className="text-gray-500">
                          {
                            appointment.appointment_time
                          }
                        </p>

                        <div className="mt-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                          {
                            appointment.status
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
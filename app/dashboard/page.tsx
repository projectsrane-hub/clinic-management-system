"use client";

import { useEffect, useState } from "react";

import {
  Users,
  Calendar,
  FileText,
  Clock,
} from "lucide-react";

import { supabase } from "@/lib/supabase/client";

import StatsCard from "@/components/dashboard/stats-card";

import ProtectedRoute from "@/components/auth/protected-route";

import { RealtimeChannel } from "@supabase/supabase-js";

export default function DashboardPage() {
  const [patientsCount, setPatientsCount] =
    useState(0);

  const [
    appointmentsCount,
    setAppointmentsCount,
  ] = useState(0);

  const [
    consultationsCount,
    setConsultationsCount,
  ] = useState(0);

  const [
    pendingAppointments,
    setPendingAppointments,
  ] = useState(0);

  const [todayAppointments, setTodayAppointments] =
    useState<any[]>([]);

  const [recentPatients, setRecentPatients] =
    useState<any[]>([]);

useEffect(() => {
  fetchDashboardData();

  let channel: RealtimeChannel;

  async function setupRealtime() {
    channel = supabase
      .channel("dashboard-realtime")

      // PATIENTS
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "patients",
        },
        () => {
          fetchDashboardData();
        }
      )

      // APPOINTMENTS
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "appointments",
        },
        () => {
          fetchDashboardData();
        }
      )

      // CONSULTATIONS
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "consultations",
        },
        () => {
          fetchDashboardData();
        }
      )

      .subscribe();
  }

  setupRealtime();

  return () => {
    if (channel) {
      supabase.removeChannel(
        channel
      );
    }
  };
}, []);

  async function fetchDashboardData() {
    // TOTAL PATIENTS
    const { count: patientCount } =
      await supabase
        .from("patients")
        .select("*", {
          count: "exact",
          head: true,
        });

    setPatientsCount(patientCount || 0);

    // TOTAL APPOINTMENTS
    const {
      count: appointmentCount,
    } = await supabase
      .from("appointments")
      .select("*", {
        count: "exact",
        head: true,
      });

    setAppointmentsCount(
      appointmentCount || 0
    );

    // TOTAL CONSULTATIONS
    const {
      count: consultationCount,
    } = await supabase
      .from("consultations")
      .select("*", {
        count: "exact",
        head: true,
      });

    setConsultationsCount(
      consultationCount || 0
    );

    // PENDING APPOINTMENTS
    const {
      count: pendingCount,
    } = await supabase
      .from("appointments")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("status", "Pending");

    setPendingAppointments(
      pendingCount || 0
    );

    // TODAY APPOINTMENTS
    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    const {
      data: appointmentsData,
    } = await supabase
      .from("appointments")
      .select(`
        *,
        patients (
          full_name
        )
      `)
      .eq("appointment_date", today)
      .order("appointment_time");

    setTodayAppointments(
      appointmentsData || []
    );

    // RECENT PATIENTS
    const { data: recentPatientsData } =
      await supabase
        .from("patients")
        .select("*")
        .order("created_at", {
          ascending: false,
        })
        .limit(5);

    setRecentPatients(
      recentPatientsData || []
    );
  }

  return (
  <ProtectedRoute
    allowedRoles={[
      "admin",
      "doctor",
    ]}
  >
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to Clinic Management
          System
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatsCard
          title="Total Patients"
          value={patientsCount}
          icon={Users}
        />

        <StatsCard
          title="Appointments"
          value={appointmentsCount}
          icon={Calendar}
        />

        <StatsCard
          title="Consultations"
          value={consultationsCount}
          icon={FileText}
        />

        <StatsCard
          title="Pending Appointments"
          value={pendingAppointments}
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* TODAY APPOINTMENTS */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Today's Appointments
          </h2>

          {todayAppointments.length ===
          0 ? (
            <p className="text-gray-500">
              No appointments today
            </p>
          ) : (
            <div className="space-y-4">
              {todayAppointments.map(
                (appointment) => (
                  <div
                    key={appointment.id}
                    className="border rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {
                            appointment
                              .patients
                              ?.full_name
                          }
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {
                            appointment.reason
                          }
                        </p>
                      </div>

                      <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                        {
                          appointment.appointment_time
                        }
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* RECENT PATIENTS */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Recent Patients
          </h2>

          {recentPatients.length ===
          0 ? (
            <p className="text-gray-500">
              No patients added yet
            </p>
          ) : (
            <div className="space-y-4">
              {recentPatients.map(
                (patient) => (
                  <div
                    key={patient.id}
                    className="border rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {
                            patient.full_name
                          }
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {
                            patient.patient_id
                          }
                        </p>
                      </div>

                      <div className="text-sm text-gray-500">
                        {patient.gender}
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
  </ProtectedRoute>
);
}
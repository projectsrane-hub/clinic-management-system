"use client";

import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { supabase } from "@/lib/supabase/client";

export default function AnalyticsPage() {
  const [patients, setPatients] =
    useState(0);

  const [doctors, setDoctors] =
    useState(0);

  const [appointments, setAppointments] =
    useState(0);

  const [prescriptions, setPrescriptions] =
    useState(0);

  const [
    appointmentStats,
    setAppointmentStats,
  ] = useState<any[]>([]);

  const [
    monthlyStats,
    setMonthlyStats,
  ] = useState<any[]>([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    // PATIENTS
    const {
      count: patientCount,
    } = await supabase
      .from("patients")
      .select("*", {
        count: "exact",
        head: true,
      });

    setPatients(patientCount || 0);

    // DOCTORS
    const {
      count: doctorCount,
    } = await supabase
      .from("users")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("role", "doctor");

    setDoctors(doctorCount || 0);

    // APPOINTMENTS
    const {
      count: appointmentCount,
    } = await supabase
      .from("appointments")
      .select("*", {
        count: "exact",
        head: true,
      });

    setAppointments(
      appointmentCount || 0
    );

    // PRESCRIPTIONS
    const {
      count: prescriptionCount,
    } = await supabase
      .from("prescriptions")
      .select("*", {
        count: "exact",
        head: true,
      });

    setPrescriptions(
      prescriptionCount || 0
    );

    // APPOINTMENT STATUS
    const { data: appointmentData } =
      await supabase
        .from("appointments")
        .select("status");

    const pending =
      appointmentData?.filter(
        (a) => a.status === "Pending"
      ).length || 0;

    const approved =
      appointmentData?.filter(
        (a) => a.status === "Approved"
      ).length || 0;

    const completed =
      appointmentData?.filter(
        (a) =>
          a.status === "Completed"
      ).length || 0;

    const cancelled =
      appointmentData?.filter(
        (a) =>
          a.status === "Cancelled"
      ).length || 0;

    setAppointmentStats([
      {
        name: "Pending",
        value: pending,
      },
      {
        name: "Approved",
        value: approved,
      },
      {
        name: "Completed",
        value: completed,
      },
      {
        name: "Cancelled",
        value: cancelled,
      },
    ]);

    // MONTHLY MOCK DATA
    setMonthlyStats([
      {
        month: "Jan",
        patients: 12,
      },
      {
        month: "Feb",
        patients: 18,
      },
      {
        month: "Mar",
        patients: 22,
      },
      {
        month: "Apr",
        patients: 30,
      },
      {
        month: "May",
        patients: 27,
      },
      {
        month: "Jun",
        patients: 40,
      },
    ]);
  }

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#dc2626",
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Analytics Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Clinic statistics and reports
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Total Patients
          </h3>

          <p className="text-4xl font-bold mt-3">
            {patients}
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Doctors
          </h3>

          <p className="text-4xl font-bold mt-3">
            {doctors}
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Appointments
          </h3>

          <p className="text-4xl font-bold mt-3">
            {appointments}
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Prescriptions
          </h3>

          <p className="text-4xl font-bold mt-3">
            {prescriptions}
          </p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* BAR CHART */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm h-[400px]">
          <h2 className="text-2xl font-bold mb-5">
            Monthly Patients
          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart data={monthlyStats}>
              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="patients" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm h-[400px]">
          <h2 className="text-2xl font-bold mb-5">
            Appointment Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={appointmentStats}
                dataKey="value"
                outerRadius={120}
                label
              >
                {appointmentStats.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
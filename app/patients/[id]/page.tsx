"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";
import { Patient } from "@/types/patient";

import { Consultation } from "@/types/consultation";

import ConsultationCard from "@/components/consultations/consultation-card";

export default function PatientProfilePage() {
  const params = useParams();
  const router = useRouter();

  const [patient, setPatient] =
    useState<Patient | null>(null);

  const [loading, setLoading] =
    useState(true);
    const [consultations, setConsultations] =
  useState<Consultation[]>([]);

  async function fetchPatient() {
    const { data, error } =
      await supabase
        .from("patients")
        .select("*")
        .eq("id", params.id)
        .single();

    if (error) {
      console.log(error);
    } else {
      setPatient(data);
      const {
  data: consultationData,
} = await supabase
  .from("consultations")
  .select("*")
  .eq("patient_id", params.id)
  .order("created_at", {
    ascending: false,
  });

setConsultations(
  consultationData || []
);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchPatient();
  }, []);

  async function deletePatient() {
    const confirmDelete =
      confirm(
        "Are you sure you want to delete this patient?"
      );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("patients")
      .delete()
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Patient deleted");

    router.push("/patients");
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading patient...
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="p-10">
        Patient not found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              {patient.full_name}
            </h1>

            <p className="text-gray-500 mt-2">
              {patient.patient_id}
            </p>
          </div>

            <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/consultation`
              )
            }
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
          >
            New Consultation
          </button>

          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/prescription`
              )
            }
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-xl"
          >
            Generate Prescription
          </button>

          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/reports`
              )
            }
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl"
          >
            Medical Reports
          </button>

          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/edit`
              )
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
          >
            Edit Patient
          </button>

          <button
            onClick={deletePatient}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl"
          >
            Delete Patient
          </button>
          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/history`
              )
            }
            className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-3 rounded-xl"
          >
            View History
          </button>
          <button
            onClick={() =>
              router.push(
                `/patients/${params.id}/billing`
              )
            }
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-3 rounded-xl"
          >
            Billing
          </button>
        </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">
            Personal Information
          </h2>

          <div className="space-y-3">
            <p>
              <span className="font-medium">
                Age:
              </span>{" "}
              {patient.age}
            </p>

            <p>
              <span className="font-medium">
                Gender:
              </span>{" "}
              {patient.gender}
            </p>

            <p>
              <span className="font-medium">
                Phone:
              </span>{" "}
              {patient.phone}
            </p>

            <p>
              <span className="font-medium">
                Address:
              </span>{" "}
              {patient.address}
            </p>
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">
            Medical Information
          </h2>

          <div className="space-y-3">
            <p>
              <span className="font-medium">
                Blood Group:
              </span>{" "}
              {patient.blood_group}
            </p>

            <p>
              <span className="font-medium">
                Allergies:
              </span>{" "}
              {patient.allergies}
            </p>

            <p>
              <span className="font-medium">
                Existing Conditions:
              </span>{" "}
              {patient.existing_conditions}
            </p>

            <p>
              <span className="font-medium">
                Emergency Contact:
              </span>{" "}
              {patient.emergency_contact}
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-5">
  <div className="flex items-center justify-between">
    <h2 className="text-2xl font-bold text-gray-800">
      Consultation History
    </h2>
  </div>

  {consultations.length === 0 ? (
    <div className="bg-white border rounded-2xl p-10 text-center">
      <h3 className="text-xl font-semibold text-gray-700">
        No Consultations Yet
      </h3>

      <p className="text-gray-500 mt-2">
        Add first consultation for this patient.
      </p>
    </div>
  ) : (
    <div className="space-y-5">
      {consultations.map(
        (consultation) => (
          <ConsultationCard
            key={consultation.id}
            consultation={
              consultation
            }
          />
        )
      )}
    </div>
  )}
</div>
    </div>
  );
}
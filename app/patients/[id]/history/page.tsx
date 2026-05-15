"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import { supabase } from "@/lib/supabase/client";

import { generatePrescriptionPDF } from "@/services/pdf-service";

export default function PatientHistoryPage() {
  const params = useParams();

  const [patient, setPatient] =
    useState<any>(null);

  const [prescriptions,
    setPrescriptions] =
    useState<any[]>([]);

  const [consultations,
    setConsultations] =
    useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    // PATIENT
    const { data: patientData } =
      await supabase
        .from("patients")
        .select("*")
        .eq("id", params.id)
        .single();

    setPatient(patientData);

    // PRESCRIPTIONS
    const {
      data: prescriptionsData,
    } = await supabase
      .from("prescriptions")
      .select("*")
      .eq("patient_id", params.id)
      .order("created_at", {
        ascending: false,
      });

    setPrescriptions(
      prescriptionsData || []
    );

    // CONSULTATIONS
    const {
      data: consultationsData,
    } = await supabase
      .from("consultations")
      .select("*")
      .eq("patient_id", params.id)
      .order("created_at", {
        ascending: false,
      });

    setConsultations(
      consultationsData || []
    );
  }

  function downloadPrescription(
    prescription: any
  ) {
    generatePrescriptionPDF({
      patientName:
        patient.full_name,

      age: patient.age,

      gender: patient.gender,

      doctorName: "Dr. Vedang",

      diagnosis:
        prescription.diagnosis,

      medicines:
        prescription.medicines,

      notes:
        prescription.notes,

      followUpDate:
        prescription.follow_up_date,
    });
  }

  if (!patient) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800">
          Patient History
        </h1>

        <p className="text-gray-500 mt-2">
          Complete medical timeline
        </p>
      </div>

      {/* PATIENT INFO */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div>
            <p className="text-gray-500">
              Name
            </p>

            <p className="font-semibold">
              {patient.full_name}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Age
            </p>

            <p className="font-semibold">
              {patient.age}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Gender
            </p>

            <p className="font-semibold">
              {patient.gender}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Blood Group
            </p>

            <p className="font-semibold">
              {patient.blood_group ||
                "-"}
            </p>
          </div>
        </div>
      </div>

      {/* PRESCRIPTIONS */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-6">
          Prescription History
        </h2>

        {prescriptions.length ===
        0 ? (
          <p className="text-gray-500">
            No prescriptions found
          </p>
        ) : (
          <div className="space-y-5">
            {prescriptions.map(
              (prescription) => (
                <div
                  key={prescription.id}
                  className="border rounded-2xl p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        {
                          prescription.diagnosis
                        }
                      </h3>

                      <p className="text-gray-500 mt-1">
                        {
                          new Date(
                            prescription.created_at
                          ).toLocaleDateString()
                        }
                      </p>

                      <p className="text-sm text-gray-600 mt-3">
                        {
                          prescription.notes
                        }
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        downloadPrescription(
                          prescription
                        )
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
                    >
                      Download PDF
                    </button>
                  </div>

                  {/* MEDICINES */}
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full border">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-3 text-left">
                            Medicine
                          </th>

                          <th className="border p-3 text-left">
                            Dosage
                          </th>

                          <th className="border p-3 text-left">
                            Frequency
                          </th>

                          <th className="border p-3 text-left">
                            Duration
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {(
                          typeof prescription.medicines ===
                          "string"
                            ? JSON.parse(
                                prescription.medicines
                              )
                            : prescription.medicines || []
                        ).map(
                          (
                            medicine: any,
                            index: number
                          ) => (
                            <tr key={index}>
                              <td className="border px-3 py-2">
                                {medicine.name}
                              </td>

                              <td className="border px-3 py-2">
                                {medicine.dosage}
                              </td>

                              <td className="border px-3 py-2">
                                {medicine.frequency}
                              </td>

                              <td className="border px-3 py-2">
                                {medicine.duration}
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* CONSULTATIONS */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-6">
          Consultation Timeline
        </h2>

        {consultations.length ===
        0 ? (
          <p className="text-gray-500">
            No consultations found
          </p>
        ) : (
          <div className="space-y-5">
            {consultations.map(
              (consultation) => (
                <div
                  key={consultation.id}
                  className="border-l-4 border-blue-600 pl-5 py-2"
                >
                  <p className="text-sm text-gray-500">
                    {
                      new Date(
                        consultation.created_at
                      ).toLocaleString()
                    }
                  </p>

                  <h3 className="font-bold text-lg mt-1">
                    {
                      consultation.diagnosis
                    }
                  </h3>

                  <p className="text-gray-700 mt-2">
                    {
                      consultation.notes
                    }
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
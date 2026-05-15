"use client";

import { useState } from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import { supabase } from "@/lib/supabase/client";

export default function ConsultationPage() {
  const params = useParams();

  const router = useRouter();

  const [symptoms, setSymptoms] =
    useState("");

  const [diagnosis, setDiagnosis] =
    useState("");

  const [medicines, setMedicines] =
    useState("");

  const [
    testsRecommended,
    setTestsRecommended,
  ] = useState("");

  const [doctorNotes, setDoctorNotes] =
    useState("");

  const [
    followUpDate,
    setFollowUpDate,
  ] = useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const { error } = await supabase
      .from("consultations")
      .insert({
        patient_id: params.id,
        symptoms,
        diagnosis,
        medicines,
        tests_recommended:
          testsRecommended,
        doctor_notes: doctorNotes,
        follow_up_date:
          followUpDate,
      });

    if (error) {
      alert(error.message);
      return;
    }

    alert(
      "Consultation saved successfully"
    );

    router.push(
      `/patients/${params.id}`
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white border rounded-2xl p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        New Consultation
      </h1>

      <p className="text-gray-500 mb-8">
        Add consultation details below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <textarea
          placeholder="Symptoms"
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={symptoms}
          onChange={(e) =>
            setSymptoms(e.target.value)
          }
        />

        <textarea
          placeholder="Diagnosis"
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={diagnosis}
          onChange={(e) =>
            setDiagnosis(e.target.value)
          }
        />

        <textarea
          placeholder="Medicines"
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={medicines}
          onChange={(e) =>
            setMedicines(e.target.value)
          }
        />

        <textarea
          placeholder="Tests Recommended"
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={testsRecommended}
          onChange={(e) =>
            setTestsRecommended(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Doctor Notes"
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={doctorNotes}
          onChange={(e) =>
            setDoctorNotes(
              e.target.value
            )
          }
        />

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Follow-up Date
          </label>

          <input
            type="date"
            className="border rounded-xl px-4 py-3"
            value={followUpDate}
            onChange={(e) =>
              setFollowUpDate(
                e.target.value
              )
            }
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Save Consultation
        </button>
      </form>
    </div>
  );
}
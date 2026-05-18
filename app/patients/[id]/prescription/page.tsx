"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import { supabase } from "@/lib/supabase/client";

import { generatePrescriptionPDF } from "@/services/pdf-service";

import { v4 as uuidv4 } from "uuid";

export default function PrescriptionPage() {
  const params = useParams();

  const [patient, setPatient] =
    useState<any>(null);

  const [clinicSettings,
    setClinicSettings] =
    useState<any>(null);

  const [diagnosis, setDiagnosis] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [followUpDate,
    setFollowUpDate] =
    useState("");

  const [medicines,
    setMedicines] = useState([
      {
        name: "",
        dosage: "",
        frequency: "",
        duration: "",
      },
    ]);

  useEffect(() => {
    fetchPatient();
    fetchClinicSettings();
  }, []);

  async function fetchPatient() {
    const { data } = await supabase
      .from("patients")
      .select("*")
      .eq("id", params.id)
      .single();

    setPatient(data);
  }

  async function fetchClinicSettings() {
    const { data } =
      await supabase
        .from("clinic_settings")
        .select("*")
        .single();

    setClinicSettings(data);
  }

  function addMedicine() {
    setMedicines([
      ...medicines,
      {
        name: "",
        dosage: "",
        frequency: "",
        duration: "",
      },
    ]);
  }

  function updateMedicine(
    index: number,
    field: string,
    value: string
  ) {
    const updated =
      [...medicines];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setMedicines(updated);
  }

  async function handleSave() {

    // SAVE PRESCRIPTION
    const {
      data: prescriptionData,
      error,
    } = await supabase
      .from("prescriptions")
      .insert({
        patient_id: params.id,
        diagnosis,
        medicines,
        notes,
        follow_up_date:
          followUpDate,
      })
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    // GENERATE PDF
    const pdfBlob =
      await generatePrescriptionPDF({
        clinicName:
          clinicSettings?.clinic_name,

        clinicAddress:
          clinicSettings?.clinic_address,

        clinicPhone:
          clinicSettings?.clinic_phone,

        doctorName:
          clinicSettings?.doctor_name,

        doctorDegree:
          clinicSettings?.doctor_degree,

        prescriptionFooter:
          clinicSettings?.prescription_footer,

        patientName:
          patient.full_name,

        age:
          patient.age,

        gender:
          patient.gender,

        diagnosis,

        medicines,

        notes,

        followUpDate,
      });

    // FILE NAME
    const fileName =
      `${uuidv4()}.pdf`;

    // UPLOAD PDF
    const {
      error: uploadError,
    } = await supabase.storage
      .from("prescriptions")
      .upload(
        fileName,
        pdfBlob,
        {
          contentType:
            "application/pdf",
        }
      );

    if (uploadError) {
      alert(uploadError.message);
      return;
    }

    // PUBLIC URL
    const {
      data: { publicUrl },
    } = supabase.storage
      .from("prescriptions")
      .getPublicUrl(fileName);

    // SAVE URL
    await supabase
      .from("prescriptions")
      .update({
        pdf_url: publicUrl,
      })
      .eq(
        "id",
        prescriptionData.id
      );

    // WHATSAPP MESSAGE
    const message =
`Hello ${patient.full_name},

Your prescription is ready.

Clinic:
${clinicSettings?.clinic_name}

View Prescription:
${publicUrl}`;

    const phone =
      patient.phone.replace(
        /\D/g,
        ""
      );

    window.open(
      `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    alert(
      "Prescription generated successfully"
    );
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
          Prescription
        </h1>

        <p className="text-gray-500 mt-2">
          Create patient prescription
        </p>
      </div>

      {/* PATIENT INFO */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-5">
          Patient Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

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

        </div>
      </div>

      {/* DIAGNOSIS */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <label className="block text-sm font-medium mb-2">
          Diagnosis
        </label>

        <textarea
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={diagnosis}
          onChange={(e) =>
            setDiagnosis(
              e.target.value
            )
          }
        />
      </div>

      {/* MEDICINES */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">
            Medicines
          </h2>

          <button
            onClick={addMedicine}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Add Medicine
          </button>
        </div>

        <div className="space-y-5">
          {medicines.map(
            (
              medicine,
              index
            ) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-4 gap-4"
              >

                <input
                  type="text"
                  placeholder="Medicine Name"
                  className="border rounded-xl px-4 py-3"
                  value={medicine.name}
                  onChange={(e) =>
                    updateMedicine(
                      index,
                      "name",
                      e.target.value
                    )
                  }
                />

                <input
                  type="text"
                  placeholder="Dosage"
                  className="border rounded-xl px-4 py-3"
                  value={medicine.dosage}
                  onChange={(e) =>
                    updateMedicine(
                      index,
                      "dosage",
                      e.target.value
                    )
                  }
                />

                <input
                  type="text"
                  placeholder="Frequency"
                  className="border rounded-xl px-4 py-3"
                  value={
                    medicine.frequency
                  }
                  onChange={(e) =>
                    updateMedicine(
                      index,
                      "frequency",
                      e.target.value
                    )
                  }
                />

                <input
                  type="text"
                  placeholder="Duration"
                  className="border rounded-xl px-4 py-3"
                  value={
                    medicine.duration
                  }
                  onChange={(e) =>
                    updateMedicine(
                      index,
                      "duration",
                      e.target.value
                    )
                  }
                />

              </div>
            )
          )}
        </div>
      </div>

      {/* NOTES */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <label className="block text-sm font-medium mb-2">
          Doctor Notes
        </label>

        <textarea
          className="w-full border rounded-xl px-4 py-3"
          rows={4}
          value={notes}
          onChange={(e) =>
            setNotes(
              e.target.value
            )
          }
        />

        <div className="mt-5">
          <label className="block text-sm font-medium mb-2">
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

      </div>

      {/* SAVE */}
      <button
        onClick={handleSave}
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl"
      >
        Save & Generate PDF
      </button>

    </div>
  );
}
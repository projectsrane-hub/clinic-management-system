"use client";

import { generatePrescriptionPDF } from "@/services/pdf-service";

export default function TestPDFPage() {
  function handleGenerate() {
    generatePrescriptionPDF({
      patientName: "Rahul Sharma",

      age: "32",

      gender: "Male",

      doctorName: "Dr. Vedang",

      diagnosis:
        "Viral Fever and Body Pain",

      medicines: [
        {
          name: "Paracetamol",
          dosage: "500mg",
          frequency: "Twice Daily",
          duration: "5 Days",
        },

        {
          name: "Vitamin C",
          dosage: "1 Tablet",
          frequency: "Once Daily",
          duration: "7 Days",
        },
      ],

      notes:
        "Drink plenty of water and take rest.",

      followUpDate:
        "2026-05-20",
    });
  }

  return (
    <div className="p-10">
      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl"
      >
        Generate Prescription PDF
      </button>
    </div>
  );
}
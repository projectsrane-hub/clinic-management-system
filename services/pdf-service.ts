import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";

interface PrescriptionData {

  clinicName?: string;

  clinicAddress?: string;

  clinicPhone?: string;

  doctorName?: string;

  doctorDegree?: string;

  prescriptionFooter?: string;

  patientName: string;

  age: string;

  gender: string;

  diagnosis: string;

  medicines: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }[];

  notes?: string;

  followUpDate?: string;
}

export function generatePrescriptionPDF(
  data: PrescriptionData
) {

  const doc = new jsPDF();

  // =========================
  // HEADER
  // =========================

  doc.setFontSize(22);

  doc.setTextColor(0, 102, 204);

  doc.text(
    data.clinicName || "Clinic",
    14,
    20
  );

  doc.setTextColor(0, 0, 0);

  doc.setFontSize(12);

  doc.text(
    `${data.doctorName || ""} ${data.doctorDegree || ""}`,
    14,
    30
  );

  doc.text(
    data.clinicAddress || "",
    14,
    38
  );

  doc.text(
    `Phone: ${data.clinicPhone || "-"}`,
    14,
    46
  );

  // LINE
  doc.line(
    14,
    55,
    195,
    55
  );

  // =========================
  // PATIENT INFO
  // =========================

  doc.setFontSize(15);

  doc.text(
    "Patient Information",
    14,
    68
  );

  doc.setFontSize(11);

  doc.text(
    `Patient: ${data.patientName}`,
    14,
    78
  );

  doc.text(
    `Age: ${data.age}`,
    14,
    86
  );

  doc.text(
    `Gender: ${data.gender}`,
    70,
    86
  );

  doc.text(
    `Doctor: ${data.doctorName || "-"}`,
    14,
    94
  );

  // =========================
  // DIAGNOSIS
  // =========================

  doc.setFontSize(15);

  doc.text(
    "Diagnosis",
    14,
    108
  );

  doc.setFontSize(11);

  doc.text(
    data.diagnosis || "-",
    14,
    118
  );

  // =========================
  // MEDICINES TABLE
  // =========================

  autoTable(doc, {
    startY: 128,

    head: [[
      "Medicine",
      "Dosage",
      "Frequency",
      "Duration",
    ]],

    body: data.medicines.map(
      (medicine) => [
        medicine.name,
        medicine.dosage,
        medicine.frequency,
        medicine.duration,
      ]
    ),
  });

  // =========================
  // NOTES
  // =========================

  const finalY =
    (doc as any)
      .lastAutoTable
      .finalY + 15;

  doc.setFontSize(15);

  doc.text(
    "Doctor Notes",
    14,
    finalY
  );

  doc.setFontSize(11);

  doc.text(
    data.notes || "-",
    14,
    finalY + 10
  );

  // =========================
  // FOLLOW UP
  // =========================

  doc.text(
    `Follow-up Date: ${
      data.followUpDate || "-"
    }`,
    14,
    finalY + 25
  );

  // =========================
  // FOOTER
  // =========================

  doc.setFontSize(10);

  doc.setTextColor(100);

  doc.text(
    data.prescriptionFooter ||
      "",
    14,
    275
  );

  // =========================
  // SIGNATURE
  // =========================

  doc.setTextColor(0);

  doc.text(
    "Doctor Signature",
    145,
    finalY + 45
  );

  doc.line(
    140,
    finalY + 40,
    190,
    finalY + 40
  );

  // =========================
  // RETURN PDF BLOB
  // =========================

  const pdfBlob =
    doc.output("blob");

  return pdfBlob;
}
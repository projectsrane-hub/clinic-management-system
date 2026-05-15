import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";

interface PrescriptionData {
  patientName: string;
  age: string;
  gender: string;

  doctorName: string;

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

  // HEADER
  doc.setFontSize(22);

  doc.text(
    "CityCare Clinic",
    14,
    20
  );

  doc.setFontSize(11);

  doc.text(
    "123 Medical Street, Healthcare City",
    14,
    28
  );

  doc.text(
    "Phone: +91 9876543210",
    14,
    34
  );

  // LINE
  doc.line(14, 40, 195, 40);

  // PATIENT INFO
  doc.setFontSize(14);

  doc.text(
    "Patient Information",
    14,
    50
  );

  doc.setFontSize(11);

  doc.text(
    `Patient: ${data.patientName}`,
    14,
    60
  );

  doc.text(
    `Age: ${data.age}`,
    14,
    68
  );

  doc.text(
    `Gender: ${data.gender}`,
    70,
    68
  );

  doc.text(
    `Doctor: ${data.doctorName}`,
    14,
    76
  );

  // DIAGNOSIS
  doc.setFontSize(14);

  doc.text(
    "Diagnosis",
    14,
    90
  );

  doc.setFontSize(11);

  doc.text(
    data.diagnosis,
    14,
    100
  );

  // MEDICINES TABLE
  autoTable(doc, {
    startY: 110,

    head: [
      [
        "Medicine",
        "Dosage",
        "Frequency",
        "Duration",
      ],
    ],

    body: data.medicines.map(
      (medicine) => [
        medicine.name,
        medicine.dosage,
        medicine.frequency,
        medicine.duration,
      ]
    ),
  });

  // NOTES
  const finalY =
    (doc as any).lastAutoTable
      .finalY + 15;

  doc.setFontSize(14);

  doc.text("Notes", 14, finalY);

  doc.setFontSize(11);

  doc.text(
    data.notes || "-",
    14,
    finalY + 10
  );

  // FOLLOW UP
  doc.text(
    `Follow-up Date: ${
      data.followUpDate || "-"
    }`,
    14,
    finalY + 25
  );

  // SIGNATURE
  doc.text(
    "Doctor Signature",
    150,
    finalY + 45
  );

  doc.line(
    140,
    finalY + 40,
    190,
    finalY + 40
  );

  // DOWNLOAD
  // doc.save(
  //   `${data.patientName}-prescription.pdf`
  // );

  // ADD THIS:
  const pdfBlob = doc.output("blob");

  return pdfBlob;
}
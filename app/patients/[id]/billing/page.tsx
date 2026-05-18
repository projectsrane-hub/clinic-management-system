"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";

import { supabase } from "@/lib/supabase/client";

export default function BillingPage() {

  const params = useParams();

  const [patient, setPatient] =
    useState<any>(null);

  const [
    clinicSettings,
    setClinicSettings,
  ] = useState<any>(null);

  const [items, setItems] =
    useState([
      {
        name: "",
        amount: "",
      },
    ]);

  const [saving, setSaving] =
    useState(false);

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

    const { data } = await supabase
      .from("clinic_settings")
      .select("*")
      .single();

    setClinicSettings(data);
  }

  function addItem() {

    setItems([
      ...items,
      {
        name: "",
        amount: "",
      },
    ]);
  }

  function updateItem(
    index: number,
    field: string,
    value: string
  ) {

    const updated = [...items];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setItems(updated);
  }

  const totalAmount = items.reduce(
    (sum, item) =>
      sum +
      (parseFloat(item.amount) || 0),
    0
  );

  async function handleSaveInvoice() {

    setSaving(true);

    const { error } =
      await supabase
        .from("invoices")
        .insert({
          patient_id: params.id,
          items,
          total_amount:
            totalAmount,
        });

    if (error) {

      alert(error.message);

      setSaving(false);

      return;
    }

    generateInvoicePDF();

    alert(
      "Invoice generated successfully"
    );

    setSaving(false);
  }

  function generateInvoicePDF() {

    const doc = new jsPDF();

    // ======================
    // HEADER
    // ======================

    doc.setFontSize(22);

    doc.setTextColor(0, 102, 204);

    doc.text(
      clinicSettings?.clinic_name ||
        "Clinic",
      14,
      20
    );

    doc.setTextColor(0, 0, 0);

    doc.setFontSize(12);

    doc.text(
      clinicSettings?.clinic_address ||
        "",
      14,
      30
    );

    doc.text(
      `Phone: ${
        clinicSettings?.clinic_phone ||
        "-"
      }`,
      14,
      38
    );

    doc.text(
      `Doctor: ${
        clinicSettings?.doctor_name ||
        "-"
      }`,
      14,
      46
    );

    doc.line(
      14,
      55,
      195,
      55
    );

    // ======================
    // INVOICE INFO
    // ======================

    doc.setFontSize(18);

    doc.text(
      "INVOICE",
      14,
      70
    );

    doc.setFontSize(11);

    doc.text(
      `Patient: ${patient.full_name}`,
      14,
      82
    );

    doc.text(
      `Patient ID: ${patient.patient_id}`,
      14,
      90
    );

    doc.text(
      `Phone: ${patient.phone}`,
      14,
      98
    );

    doc.text(
      `Date: ${new Date().toLocaleDateString()}`,
      14,
      106
    );

    // ======================
    // ITEMS TABLE
    // ======================

    autoTable(doc, {

      startY: 120,

      head: [[
        "Item",
        "Amount",
      ]],

      body: items.map(
        (item) => [
          item.name,
          `₹${item.amount}`,
        ]
      ),
    });

    const finalY =
      (doc as any)
        .lastAutoTable
        .finalY + 15;

    // ======================
    // TOTAL
    // ======================

    doc.setFontSize(18);

    doc.text(
      `Total: ₹${totalAmount}`,
      14,
      finalY
    );

    // ======================
    // FOOTER
    // ======================

    doc.setFontSize(10);

    doc.setTextColor(120);

    doc.text(
      clinicSettings?.invoice_footer ||
        "",
      14,
      275
    );

    // ======================
    // DOWNLOAD
    // ======================

    doc.save(
      `${patient.full_name}-invoice.pdf`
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

      <div className="bg-white border rounded-2xl p-8 shadow-sm">

        <h1 className="text-3xl font-bold text-gray-800">
          Billing & Invoice
        </h1>

        <p className="text-gray-500 mt-2">
          Create patient invoice
        </p>

      </div>

      {/* PATIENT */}

      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <h2 className="text-xl font-bold mb-4">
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
              Phone
            </p>

            <p className="font-semibold">
              {patient.phone}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Patient ID
            </p>

            <p className="font-semibold">
              {patient.patient_id}
            </p>
          </div>

        </div>
      </div>

      {/* ITEMS */}

      <div className="bg-white border rounded-2xl p-6 shadow-sm">

        <div className="flex items-center justify-between mb-5">

          <h2 className="text-2xl font-bold">
            Invoice Items
          </h2>

          <button
            onClick={addItem}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Add Item
          </button>

        </div>

        <div className="space-y-4">

          {items.map(
            (item, index) => (

              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >

                <input
                  type="text"
                  placeholder="Item Name"
                  className="border rounded-xl px-4 py-3"
                  value={item.name}
                  onChange={(e) =>
                    updateItem(
                      index,
                      "name",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Amount"
                  className="border rounded-xl px-4 py-3"
                  value={item.amount}
                  onChange={(e) =>
                    updateItem(
                      index,
                      "amount",
                      e.target.value
                    )
                  }
                />

              </div>
            )
          )}

        </div>

        <div className="mt-8 text-right">

          <h3 className="text-3xl font-bold">
            Total: ₹{totalAmount}
          </h3>

        </div>
      </div>

      {/* ACTION */}

      <button
        onClick={handleSaveInvoice}
        disabled={saving}
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl"
      >

        {saving
          ? "Generating..."
          : "Generate Invoice"}

      </button>

    </div>
  );
}
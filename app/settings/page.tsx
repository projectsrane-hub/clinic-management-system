"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase/client";

export default function SettingsPage() {
  const [settings, setSettings] =
    useState<any>({
      clinic_name: "",
      doctor_name: "",
      doctor_degree: "",
      clinic_phone: "",
      clinic_email: "",
      clinic_address: "",
      whatsapp_number: "",
      clinic_logo: "",
      consultation_fee: "",
      prescription_footer: "",
      invoice_footer: "",
    });

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    const { data } = await supabase
      .from("clinic_settings")
      .select("*")
      .single();

    if (data) {
      setSettings(data);
    }
  }

  async function saveSettings() {
    setLoading(true);

    const { error } = await supabase
      .from("clinic_settings")
      .update(settings)
      .eq("id", settings.id);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Settings saved");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Clinic Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage clinic information
        </p>
      </div>

      <div className="bg-white border rounded-2xl p-8 shadow-sm space-y-5">

        {/* CLINIC NAME */}
        <input
          type="text"
          placeholder="Clinic Name"
          className="w-full border rounded-xl px-4 py-3"
          value={settings.clinic_name || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              clinic_name: e.target.value,
            })
          }
        />

        {/* DOCTOR NAME */}
        <input
          type="text"
          placeholder="Doctor Name"
          className="w-full border rounded-xl px-4 py-3"
          value={settings.doctor_name || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              doctor_name: e.target.value,
            })
          }
        />

        {/* DOCTOR DEGREE */}
        <input
          type="text"
          placeholder="Doctor Degree (MBBS, MD etc)"
          className="w-full border rounded-xl px-4 py-3"
          value={settings.doctor_degree || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              doctor_degree: e.target.value,
            })
          }
        />

        {/* PHONE */}
        <input
          type="text"
          placeholder="Clinic Phone"
          className="w-full border rounded-xl px-4 py-3"
          value={settings.clinic_phone || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              clinic_phone: e.target.value,
            })
          }
        />

        {/* EMAIL */}
        <input
          type="text"
          placeholder="Clinic Email"
          className="w-full border rounded-xl px-4 py-3"
          value={settings.clinic_email || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              clinic_email: e.target.value,
            })
          }
        />

        {/* ADDRESS */}
        <textarea
          placeholder="Clinic Address"
          className="w-full border rounded-xl px-4 py-3"
          rows={3}
          value={settings.clinic_address || ""}
          onChange={(e) =>
            setSettings({
              ...settings,
              clinic_address: e.target.value,
            })
          }
        />

        {/* WHATSAPP */}
        <input
          type="text"
          placeholder="WhatsApp Number"
          className="w-full border rounded-xl px-4 py-3"
          value={
            settings.whatsapp_number || ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              whatsapp_number:
                e.target.value,
            })
          }
        />

        {/* CONSULTATION FEE */}
        <input
          type="text"
          placeholder="Consultation Fee"
          className="w-full border rounded-xl px-4 py-3"
          value={
            settings.consultation_fee || ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              consultation_fee:
                e.target.value,
            })
          }
        />

        {/* CLINIC LOGO */}
        <input
          type="text"
          placeholder="Clinic Logo URL"
          className="w-full border rounded-xl px-4 py-3"
          value={
            settings.clinic_logo || ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              clinic_logo:
                e.target.value,
            })
          }
        />

        {/* PRESCRIPTION FOOTER */}
        <textarea
          placeholder="Prescription Footer"
          className="w-full border rounded-xl px-4 py-3"
          rows={3}
          value={
            settings.prescription_footer || ""
          }
          onChange={(e) =>
            setSettings({
              ...settings,
              prescription_footer:
                e.target.value,
            })
          }
        />

        {/* INVOICE FOOTER */}
        <textarea
            placeholder="Invoice Footer"
            className="w-full border rounded-xl px-4 py-3"
            rows={3}
            value={
                settings.invoice_footer || ""
            }
            onChange={(e) =>
                setSettings({
                ...settings,
                invoice_footer:
                    e.target.value,
                })
            }
            />

        {/* SAVE BUTTON */}
        <button
          onClick={saveSettings}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
        >
          {loading
            ? "Saving..."
            : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
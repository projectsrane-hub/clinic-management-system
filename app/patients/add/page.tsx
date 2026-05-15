"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function AddPatientPage() {
  const router = useRouter();

  const [fullName, setFullName] =
    useState("");

  const [age, setAge] = useState("");

  const [gender, setGender] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [bloodGroup, setBloodGroup] =
    useState("");

  const [allergies, setAllergies] =
    useState("");

  const [
    existingConditions,
    setExistingConditions,
  ] = useState("");

  const [
    emergencyContact,
    setEmergencyContact,
  ] = useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const patientId = `PAT-${Date.now()}`;

    const { error } = await supabase
      .from("patients")
      .insert({
        patient_id: patientId,
        full_name: fullName,
        age: Number(age),
        gender,
        phone,
        address,
        blood_group: bloodGroup,
        allergies,
        existing_conditions:
          existingConditions,
        emergency_contact:
          emergencyContact,
      });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Patient added successfully");

    router.push("/patients");
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border shadow-sm">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Add Patient
      </h1>

      <p className="text-gray-500 mb-8">
        Enter patient details below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          type="text"
          placeholder="Full Name"
          className="border rounded-lg px-4 py-3"
          value={fullName}
          onChange={(e) =>
            setFullName(e.target.value)
          }
          required
        />

        <input
          type="number"
          placeholder="Age"
          className="border rounded-lg px-4 py-3"
          value={age}
          onChange={(e) =>
            setAge(e.target.value)
          }
        />

        <select
          className="border rounded-lg px-4 py-3"
          value={gender}
          onChange={(e) =>
            setGender(e.target.value)
          }
        >
          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>
        </select>

        <input
          type="text"
          placeholder="Phone Number"
          className="border rounded-lg px-4 py-3"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Blood Group"
          className="border rounded-lg px-4 py-3"
          value={bloodGroup}
          onChange={(e) =>
            setBloodGroup(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Emergency Contact"
          className="border rounded-lg px-4 py-3"
          value={emergencyContact}
          onChange={(e) =>
            setEmergencyContact(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Address"
          className="border rounded-lg px-4 py-3 md:col-span-2"
          rows={3}
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <textarea
          placeholder="Allergies"
          className="border rounded-lg px-4 py-3 md:col-span-2"
          rows={3}
          value={allergies}
          onChange={(e) =>
            setAllergies(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Existing Conditions"
          className="border rounded-lg px-4 py-3 md:col-span-2"
          rows={3}
          value={existingConditions}
          onChange={(e) =>
            setExistingConditions(
              e.target.value
            )
          }
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg md:col-span-2"
        >
          Save Patient
        </button>
      </form>
    </div>
  );
}
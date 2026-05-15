"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Search } from "lucide-react";

import { supabase } from "@/lib/supabase/client";

import { Patient } from "@/types/patient";

export default function PatientsPage() {
  const router = useRouter();

  const [patients, setPatients] =
    useState<Patient[]>([]);

  const [filteredPatients,
    setFilteredPatients] =
    useState<Patient[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    handleSearch(search);
  }, [search, patients]);

  async function fetchPatients() {
    const { data, error } =
      await supabase
        .from("patients")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

    if (error) {
      console.log(error);
    } else {
      setPatients(data || []);
      setFilteredPatients(data || []);
    }

    setLoading(false);
  }

  function handleSearch(value: string) {
    setSearch(value);

    if (!value.trim()) {
      setFilteredPatients(patients);
      return;
    }

    const filtered =
      patients.filter((patient) =>
        patient.full_name
          ?.toLowerCase()
          .includes(
            value.toLowerCase()
          ) ||
        patient.phone
          ?.toLowerCase()
          .includes(
            value.toLowerCase()
          ) ||
        patient.patient_id
          ?.toLowerCase()
          .includes(
            value.toLowerCase()
          )
      );

    setFilteredPatients(filtered);
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading patients...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Patients
          </h1>

          <p className="text-gray-500 mt-2">
            Manage clinic patients
          </p>
        </div>

        <button
          onClick={() =>
            router.push(
              "/patients/add"
            )
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Add Patient
        </button>
        
      </div>

      {/* SEARCH */}
      <div className="bg-white border rounded-2xl p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />

          <input
            type="text"
            placeholder="Search by name, phone, or patient ID..."
            className="w-full border rounded-xl pl-12 pr-4 py-3"
            value={search}
            onChange={(e) =>
              handleSearch(
                e.target.value
              )
            }
          />
        </div>
      </div>

      {/* PATIENT LIST */}
      {filteredPatients.length ===
      0 ? (
        <div className="bg-white border rounded-2xl p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No Patients Found
          </h2>

          <p className="text-gray-500 mt-2">
            Try another search term.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredPatients.map(
            (patient) => (
              <div
                key={patient.id}
                className="bg-white border rounded-2xl p-6 shadow-sm hover:border-blue-300 transition cursor-pointer"
                onClick={() =>
                  router.push(
                    `/patients/${patient.id}`
                  )
                }
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-800">
                      {
                        patient.full_name
                      }
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {
                        patient.patient_id
                      }
                    </p>
                  </div>

                  <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                    {patient.gender}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">
                      Phone
                    </p>

                    <p className="font-medium">
                      {patient.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">
                      Age
                    </p>

                    <p className="font-medium">
                      {patient.age}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">
                      Blood Group
                    </p>

                    <p className="font-medium">
                      {
                        patient.blood_group
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">
                      Emergency
                    </p>

                    <p className="font-medium">
                      {
                        patient.emergency_contact
                      }
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
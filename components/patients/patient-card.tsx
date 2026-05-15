import Link from "next/link";
import { Patient } from "@/types/patient";

interface Props {
  patient: Patient;
}

export default function PatientCard({
  patient,
}: Props) {
  return (
    <Link href={`/patients/${patient.id}`}>
      <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition cursor-pointer">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {patient.full_name}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {patient.patient_id}
            </p>
          </div>

          <div className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
            {patient.gender}
          </div>
        </div>

        <div className="mt-5 space-y-2 text-sm">
          <p>
            <span className="font-medium">
              Age:
            </span>{" "}
            {patient.age}
          </p>

          <p>
            <span className="font-medium">
              Phone:
            </span>{" "}
            {patient.phone}
          </p>

          <p>
            <span className="font-medium">
              Blood Group:
            </span>{" "}
            {patient.blood_group}
          </p>
        </div>
      </div>
    </Link>
  );
}
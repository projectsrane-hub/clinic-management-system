import { Consultation } from "@/types/consultation";

interface Props {
  consultation: Consultation;
}

export default function ConsultationCard({
  consultation,
}: Props) {
  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold text-gray-800">
          Consultation
        </h2>

        <div className="text-sm text-gray-500">
          {new Date(
            consultation.created_at
          ).toLocaleDateString()}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-medium text-gray-700 mb-1">
            Symptoms
          </h3>

          <p className="text-gray-600">
            {consultation.symptoms}
          </p>
        </div>

        <div>
          <h3 className="font-medium text-gray-700 mb-1">
            Diagnosis
          </h3>

          <p className="text-gray-600">
            {consultation.diagnosis}
          </p>
        </div>

        <div>
          <h3 className="font-medium text-gray-700 mb-1">
            Medicines
          </h3>

          <p className="text-gray-600 whitespace-pre-line">
            {consultation.medicines}
          </p>
        </div>

        <div>
          <h3 className="font-medium text-gray-700 mb-1">
            Tests Recommended
          </h3>

          <p className="text-gray-600">
            {
              consultation.tests_recommended
            }
          </p>
        </div>

        <div>
          <h3 className="font-medium text-gray-700 mb-1">
            Doctor Notes
          </h3>

          <p className="text-gray-600">
            {consultation.doctor_notes}
          </p>
        </div>

        {consultation.follow_up_date && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <h3 className="font-medium text-blue-700 mb-1">
              Follow-up Date
            </h3>

            <p className="text-blue-600">
              {consultation.follow_up_date}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
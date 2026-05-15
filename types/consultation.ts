export interface Consultation {
  id: string;

  patient_id: string;

  symptoms: string;

  diagnosis: string;

  medicines: string;

  tests_recommended: string;

  doctor_notes: string;

  follow_up_date: string;

  created_at: string;
}
export interface Prescription {
  id: string;

  patient_id: string;

  diagnosis: string;

  medicines: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }[];

  notes: string;

  follow_up_date: string;

  created_at: string;
}
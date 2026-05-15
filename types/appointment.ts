export interface Appointment {
  id: string;

  patient_id: string;

  appointment_date: string;

  appointment_time: string;

  reason: string;

  status: string;

  created_at: string;

  patients?: {
    full_name: string;
    patient_id: string;
  };
}
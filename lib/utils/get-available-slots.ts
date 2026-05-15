import { supabase } from "@/lib/supabase/client";

import { generateSlots } from "./generate-slots";

export async function getAvailableSlots(
  doctorId: string,
  selectedDate: string
) {
  // GET DAY NAME
  const dayName =
    new Date(selectedDate)
      .toLocaleDateString(
        "en-US",
        {
          weekday: "long",
        }
      );

  // GET DOCTOR AVAILABILITY
  const {
    data: availability,
  } = await supabase
    .from("doctor_availability")
    .select("*")
    .eq("doctor_id", doctorId)
    .eq("day_of_week", dayName)
    .eq("is_available", true)
    .single();

  if (!availability) {
    return [];
  }

  // GENERATE ALL SLOTS
  const allSlots =
    generateSlots(
      availability.start_time,
      availability.end_time,
      availability.slot_duration
    );

  // GET BOOKED APPOINTMENTS
  const {
    data: appointments,
  } = await supabase
    .from("appointments")
    .select("appointment_time")
    .eq("doctor_id", doctorId)
    .eq(
      "appointment_date",
      selectedDate
    )
    .neq("status", "Cancelled");

  const bookedSlots =
    appointments?.map(
      (appointment) =>
        appointment.appointment_time
    ) || [];

  // FILTER AVAILABLE
  const availableSlots =
    allSlots.filter(
      (slot) =>
        !bookedSlots.includes(
          slot
        )
    );

  return availableSlots;
}
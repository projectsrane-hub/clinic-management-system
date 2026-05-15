export function generateSlots(
  startTime: string,
  endTime: string,
  duration: number
) {
  const slots: string[] = [];

  const start = new Date(
    `2000-01-01T${startTime}`
  );

  const end = new Date(
    `2000-01-01T${endTime}`
  );

  while (start < end) {
    const hours =
      start
        .getHours()
        .toString()
        .padStart(2, "0");

    const minutes =
      start
        .getMinutes()
        .toString()
        .padStart(2, "0");

    slots.push(
      `${hours}:${minutes}`
    );

    start.setMinutes(
      start.getMinutes() +
        duration
    );
  }

  return slots;
}
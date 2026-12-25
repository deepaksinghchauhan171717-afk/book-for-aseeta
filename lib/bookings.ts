export type Booking = {
  id: string;
  eventId: string;
  eventTitle: string;
  venue: string;
  dateISO: string;
  seats: string[];
  total: number;
  name?: string;
  email?: string;
};

export const BOOKINGS_STORAGE_KEY = "aseeta_bookings";

export function generateBookingId(bookings: Booking[]): string | null {
  const existingIds = new Set(bookings.map((booking) => booking.id));
  const startingNumber = Math.floor(Math.random() * 9000);

  for (let attempt = 0; attempt < 9000; attempt += 1) {
    const number = 1000 + ((startingNumber + attempt) % 9000);
    const id = `ASE-${number}`;
    if (!existingIds.has(id)) return id;
  }

  return null;
}

"use client";

import { Suspense, use, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { EVENTS, formatIST } from "@/lib/events";
import {
  BOOKINGS_STORAGE_KEY,
  generateBookingId,
  type Booking,
} from "@/lib/bookings";

const SEATS = [
  "A1", "A2", "A3", "A4", "A5", "A6",
  "B1", "B2", "B3", "B4", "B5", "B6",
  "C1", "C2", "C3", "C4", "C5", "C6",
];

export default function EventBookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-slate-400">Loading event...</p>}>
      <EventBookingContent params={params} />
    </Suspense>
  );
}

function EventBookingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const event = EVENTS.find((e) => e.id === id);

  const [selected, setSelected] = useState<string[]>([]);
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const saved: Booking[] = JSON.parse(
      localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]"
    );
    const taken = saved
      .filter((b) => b.eventId === id)
      .flatMap((b) => b.seats);
    setBookedSeats(taken);
  }, [id]);

  if (!event) {
    return (
      <div className="py-12">
        <p className="text-slate-400">Event not found.</p>
        <Link href="/" className="mt-4 inline-block text-amber-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  function toggleSeat(seat: string) {
    if (bookedSeats.includes(seat)) return;
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
    setStatus("");
  }

  function confirmBooking(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();

    if (!name.trim() || !email.trim()) {
      setStatus("Please enter your name and email.");
      return;
    }

    if (selected.length === 0) {
      setStatus("Please pick at least one seat.");
      return;
    }

    const existing: Booking[] = JSON.parse(
      localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]"
    );
    const bookingId = generateBookingId(existing);
    if (!bookingId) {
      setStatus("Unable to generate a booking ID. Please try again.");
      return;
    }

    const newBooking: Booking = {
      id: bookingId,
      eventId: event!.id,
      eventTitle: event!.title,
      venue: event!.venue,
      dateISO: event!.dateISO,
      seats: selected,
      total: selected.length * event!.price,
      name: name.trim(),
      email: email.trim(),
    };

    localStorage.setItem(
      BOOKINGS_STORAGE_KEY,
      JSON.stringify([newBooking, ...existing])
    );

    setBookedSeats((prev) => [...prev, ...selected]);
    setStatus(`Booking ${bookingId} confirmed. View your receipt in My Bookings.`);
    setSelected([]);
  }

  return (
    <div className="max-w-2xl">
      <Link href="/" className="text-sm text-amber-400 hover:underline">
        ← Back to events
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{event.title}</h1>
      <p className="mt-1 text-slate-400">{event.venue}</p>
      <p className="mt-1 text-sm text-slate-300">{formatIST(event.dateISO)}</p>

      <form
        onSubmit={confirmBooking}
        className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6"
      >
        <h2 className="text-lg font-semibold">Pick your seats (₹{event.price} each)</h2>

        <div className="mt-4 grid grid-cols-6 gap-2">
          {SEATS.map((seat) => {
            const isTaken = bookedSeats.includes(seat);
            const isSelected = selected.includes(seat);
            return (
              <button
                key={seat}
                type="button"
                onClick={() => toggleSeat(seat)}
                disabled={isTaken}
                className={`rounded-lg py-2 text-sm font-medium transition ${
                  isTaken
                    ? "cursor-not-allowed bg-slate-800 text-slate-500"
                    : isSelected
                    ? "bg-amber-400 text-slate-950"
                    : "bg-slate-800 text-slate-100 hover:bg-slate-700"
                }`}
              >
                {seat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-t border-slate-800 pt-4">
          <p className="text-sm text-slate-400">
            Selected: {selected.length ? selected.join(", ") : "None"}
          </p>
          <p className="text-lg font-bold">Total: ₹{selected.length * event.price}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-200">
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </label>
            <label className="text-sm font-medium text-slate-200">
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              Confirm Booking
            </button>
            <Link href="/bookings" className="text-sm text-amber-400 hover:underline">
              My Bookings
            </Link>
          </div>
        </div>

        {status && <p role="status" className="mt-4 text-sm text-amber-400">{status}</p>}
      </form>
    </div>
  );
}

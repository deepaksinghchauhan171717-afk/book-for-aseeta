"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatIST } from "@/lib/events";
import { BOOKINGS_STORAGE_KEY, type Booking } from "@/lib/bookings";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const saved: Booking[] = JSON.parse(
      localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]"
    );
    setBookings(saved);
  }, []);

  function clearBookings() {
    localStorage.removeItem(BOOKINGS_STORAGE_KEY);
    setBookings([]);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Bookings</h1>
        {bookings.length > 0 && (
          <button
            onClick={clearBookings}
            className="text-sm text-slate-400 hover:text-red-400 transition"
          >
            Clear All
          </button>
        )}
      </div>

      {bookings.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-slate-400">You have not booked any tickets yet.</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950"
          >
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Booking receipt
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">{b.eventTitle}</h2>
                  <p className="text-sm text-slate-400">{b.venue}</p>
                  <p className="text-sm text-slate-300">{formatIST(b.dateISO)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Booking ID</p>
                  <p className="font-semibold text-amber-400">{b.id}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-slate-400">Booked by</p>
                  <p>{b.name || "Guest"}</p>
                  {b.email && <p className="text-slate-300">{b.email}</p>}
                </div>
                <div>
                  <p className="text-slate-400">Seats</p>
                  <p className="text-amber-400">{b.seats.join(", ")}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
                <span className="text-sm text-slate-400">Total paid</span>
                <div className="text-right">
                  <span className="text-lg font-bold">₹{b.total}</span>
                  <p className="text-xs text-slate-400">Confirmed</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

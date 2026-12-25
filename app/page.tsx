"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { EVENTS, formatIST } from "@/lib/events";

const CATEGORIES = ["All", "Concert", "Comedy", "Workshop", "Party"];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents = EVENTS.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    const query = search.toLowerCase();
    const matchesSearch =
      event.title.toLowerCase().includes(query) ||
      event.venue.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold">Upcoming Events in Pune</h1>
        <p className="mt-2 text-slate-400">
          Pick an event, choose your seats, and reserve your spot instantly.
        </p>

        {/* Search Bar */}
        <div className="mt-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events or venues in Pune..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 placeholder-slate-400 focus:border-amber-400 focus:outline-none"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {filteredEvents.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-slate-400">No events match your search.</p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
            >
              <Image
                src={event.banner}
                alt={`${event.title} event banner`}
                width={800}
                height={320}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-400">
                    {event.category}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold">{event.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">{event.venue}</p>
                  <p className="mt-1 text-sm text-slate-300">
                    {formatIST(event.dateISO)}
                  </p>
                  <p className="mt-3 text-sm text-slate-400">{event.description}</p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-lg font-bold text-white">
                    ₹{event.price}
                  </span>
                  <Link
                    href={`/events/${event.id}`}
                    className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition"
                  >
                    Book Seats
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

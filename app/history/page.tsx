
"use client";

import ProfileNavbar from "@/components/ProfileNavbar";
import { useState } from "react";

type FishingTrip = {
  id: number;
  date: string;
  region: string;
  species: string;
  weight: number;
  duration: number;
  gear: string;
  status: "pending" | "approved" | "rejected";
};

export default function HistoryPage() {
  // Form states
  const [date, setDate] = useState("");
  const [region, setRegion] = useState("");
  const [species, setSpecies] = useState("");
  const [weight, setWeight] = useState("");
  const [duration, setDuration] = useState("");
  const [gear, setGear] = useState("");
  const [error, setError] = useState("");

  // Fishing trips
  const [trips, setTrips] = useState<FishingTrip[]>([
    {
      id: 1,
      date: "12/11/2026",
      region: "Annaba",
      species: "Sardine",
      weight: 38,
      duration: 5,
      gear: "Handline",
      status: "approved",
    },
  ]);

  // Shared input styling
  const inputClass =
    "block w-full h-12 rounded-xl border border-[#b8c7d8] bg-white px-4 text-sm text-[#142b48] placeholder:text-slate-400 outline-none transition focus:border-[#75d5df] focus:ring-2 focus:ring-[#75d5df]/30";

  // Add a fishing trip
  function handleAddTrip(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !date ||
      !region.trim() ||
      !species.trim() ||
      !weight ||
      !duration ||
      !gear.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    const parsedWeight = Number(weight);
    const parsedDuration = Number(duration);

    if (
      !Number.isFinite(parsedWeight) ||
      !Number.isFinite(parsedDuration) ||
      parsedWeight <= 0 ||
      parsedDuration <= 0
    ) {
      setError("Weight and duration must be greater than zero.");
      return;
    }

    const formattedDate = new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-GB");

    const newTrip: FishingTrip = {
      id: Date.now(),
      date: formattedDate,
      region: region.trim(),
      species: species.trim(),
      weight: parsedWeight,
      duration: parsedDuration,
      gear: gear.trim(),
      status: "pending",
    };

    // New trips always wait for monitor confirmation
    setTrips((previous) => [newTrip, ...previous]);

    // Reset form
    setDate("");
    setRegion("");
    setSpecies("");
    setWeight("");
    setDuration("");
    setGear("");
  }

  // Status styling
  function getStatusStyle(status: FishingTrip["status"]) {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
    }
  }

  function getStatusLabel(status: FishingTrip["status"]) {
    switch (status) {
      case "approved":
        return "Approved";
      case "rejected":
        return "Rejected";
      case "pending":
        return "Waiting for confirmation";
    }
  }

  return (
    <main className="min-h-screen bg-[#e7f1fb] px-4 py-5 sm:px-8">

      {/* Navigation */}
      <ProfileNavbar />

      <div className="mx-auto mt-7 max-w-6xl">

        {/* Page heading */}
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-[#142b48]">
            History
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Record your fishing trips and follow their confirmation status.
          </p>
        </section>

        {/* Add fishing trip form */}
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

          <h2 className="mb-6 text-xl font-bold text-[#142b48]">
            Add a fishing trip
          </h2>

          <form onSubmit={handleAddTrip} className="space-y-5">

            {/* Date */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Fishing Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Region and Species */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Fishing Region
                </label>

                <input
                  type="text"
                  placeholder="e.g. Annaba"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Fish Species
                </label>

                <input
                  type="text"
                  placeholder="e.g. Sardine"
                  value={species}
                  onChange={(e) => setSpecies(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Weight */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Weight (kg)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="e.g. 25"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Duration */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Duration (hours)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="e.g. 5"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className={inputClass}
                />
              </div>

            </div>

            {/* Fishing Gear */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Fishing Gear / Method
              </label>

              <input
                type="text"
                placeholder="e.g. Handline, Fishing net"
                value={gear}
                onChange={(e) => setGear(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#82dce6] to-[#75d5df] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95"
            >
              Submit for Confirmation →
            </button>

          </form>
        </section>

        {/* Fishing Trips Table */}
        <section className="mt-7 min-h-[250px] rounded-2xl bg-white p-5 shadow-sm sm:p-6">

          <h2 className="mb-6 text-lg font-bold text-[#142b48]">
            Your Fishing Trips
          </h2>

          <div className="overflow-x-auto rounded-xl border border-slate-300">

            <table className="w-full min-w-[650px] text-center text-sm">

              {/* Table header */}
              <thead className="bg-[#b3bfd0] text-[#142b48]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Region</th>
                  <th className="px-4 py-3 font-semibold">Species</th>
                  <th className="px-4 py-3 font-semibold">Weight (kg)</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              {/* Table body */}
              <tbody>
                {trips.map((trip) => (
                  <tr
                    key={trip.id}
                    className="border-t border-slate-200 bg-white transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-4">{trip.date}</td>
                    <td className="px-4 py-4">{trip.region}</td>
                    <td className="px-4 py-4">{trip.species}</td>
                    <td className="px-4 py-4">{trip.weight} kg</td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${getStatusStyle(
                          trip.status
                        )}`}
                      >
                        {getStatusLabel(trip.status)}
                      </span>
                    </td>
                  </tr>
                ))}

                {/* Empty table */}
                {trips.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-slate-400"
                    >
                      No fishing trips recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

          </div>
        </section>

      </div>
    </main>
  );
}

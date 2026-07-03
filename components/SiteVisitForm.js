"use client";

import { useMemo, useState } from "react";
import { PROJECT } from "@/lib/projectData";

const SLOTS = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

function nextDays(n) {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= n; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function SiteVisitForm({ onClose }) {
  const days = useMemo(() => nextDays(7), []);
  const [date, setDate] = useState(days[0]);
  const [slot, setSlot] = useState(SLOTS[1]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone) {
      setError("Please share your name and phone number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message: `Site visit requested for ${date.toDateString()} at ${slot}`,
          source: "site-visit-modal",
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Something went wrong.");
      setDone(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="p-8 py-16 text-center md:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-600">
          ✓
        </div>
        <h4 className="font-display text-xl text-ink-900">Site visit requested</h4>
        <p className="mx-auto mt-2 max-w-xs text-sm text-ink-500">
          We&apos;ve noted {date.toDateString()} at {slot}. Our team will call {form.name.split(" ")[0]}{" "}
          shortly to confirm.
        </p>
        <button onClick={onClose} className="btn-dark mt-6">
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 md:p-10">
      <span className="eyebrow">Free Site Visit</span>
      <h3 className="mt-2 font-display text-2xl text-ink-900">Book your visit to {PROJECT.name}</h3>
      <p className="mt-2 text-sm text-ink-500">
        Our property specialist will accompany you and confirm within 30 minutes.
      </p>

      <div className="mt-6">
        <p className="mb-3 text-xs uppercase tracking-widest2 text-stone">Choose a date</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {days.map((d) => {
            const active = d.toDateString() === date.toDateString();
            return (
              <button
                key={d.toISOString()}
                onClick={() => setDate(d)}
                className={`flex min-w-[64px] flex-none flex-col items-center rounded-sm border px-3 py-2.5 transition ${
                  active ? "border-brass-500 bg-brass-500 text-ink-900" : "border-ink-700/15 text-ink-600"
                }`}
              >
                <span className="text-[10px] uppercase">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                <span className="font-display text-lg">{d.getDate()}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-xs uppercase tracking-widest2 text-stone">Choose a time slot</p>
        <div className="flex flex-wrap gap-2">
          {SLOTS.map((s) => (
            <button
              key={s}
              onClick={() => setSlot(s)}
              className={`rounded-full border px-4 py-2 text-xs transition ${
                slot === s ? "border-brass-500 bg-brass-500 text-ink-900" : "border-ink-700/15 text-ink-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <input
          className="field"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            className="field"
            placeholder="Phone number"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
          <input
            className="field"
            placeholder="Email (optional)"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Booking…" : "Confirm Site Visit"}
        </button>
      </form>
    </div>
  );
}

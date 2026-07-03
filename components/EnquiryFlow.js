"use client";

import { useState } from "react";
import { PROJECT, SALES_WHATSAPP } from "@/lib/projectData";

const CONFIG_OPTIONS = ["3 BHK", "4 BHK", "Not sure yet"];
const PURPOSE_OPTIONS = ["Self-use / family home", "Investment", "Both"];
const TIMELINE_OPTIONS = ["Ready to buy", "Within 3 months", "Just exploring"];

function recommend({ config, purpose, timeline }) {
  if (config === "Not sure yet") {
    if (purpose === "Investment") {
      return "Based on rental demand near IICC and the Diplomatic Enclave, our specialists usually steer investors toward the 3 BHK (2,673–2,939 sq.ft.) for the stronger entry yield - but we'll model both for you.";
    }
    return "For a family home, most buyers at this stage settle on the 4 BHK (3,726–4,328 sq.ft.) for the extra study/family room - happy to walk you through both layouts on the call.";
  }
  if (config === "3 BHK") {
    return purpose === "Investment"
      ? "Good instinct - the 3 BHK is the most liquid configuration here for resale and rental yield, starting ₹7 Cr*."
      : "The 3 BHK (2,673–2,939 sq.ft.) is a strong fit for a family home, starting ₹7 Cr* - we'll share the exact tower and floor options.";
  }
  return "The 4 BHK (3,726–4,328 sq.ft.) is our most spacious layout, starting ₹10 Cr*, with the best panoramic views on higher floors.";
}

const STEPS = ["config", "purpose", "timeline", "details", "done"];

export default function EnquiryFlow({ onClose, source = "enquiry-modal" }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({ config: "", purpose: "", timeline: "" });
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const step = STEPS[stepIdx];
  const next = () => setStepIdx((i) => Math.min(i + 1, STEPS.length - 1));
  const pick = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setTimeout(next, 150);
  };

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
          configuration: answers.config,
          budget: answers.purpose,
          timeline: answers.timeline,
          source,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Something went wrong.");
      next();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const progress = ((stepIdx + 1) / STEPS.length) * 100;

  return (
    <div className="p-8 md:p-10">
      <div className="mb-8">
        <span className="eyebrow">Find Your Fit</span>
        <h3 className="mt-2 font-display text-2xl text-ink-900">
          Let&apos;s match you to the right residence
        </h3>
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-ink-700/10">
          <div
            className="h-full rounded-full bg-brass-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {step === "config" && (
        <QuestionBlock
          question="Which configuration interests you?"
          options={CONFIG_OPTIONS}
          onPick={(v) => pick("config", v)}
        />
      )}

      {step === "purpose" && (
        <QuestionBlock
          question="Is this for self-use or investment?"
          options={PURPOSE_OPTIONS}
          onPick={(v) => pick("purpose", v)}
        />
      )}

      {step === "timeline" && (
        <QuestionBlock
          question="What's your timeline?"
          options={TIMELINE_OPTIONS}
          onPick={(v) => pick("timeline", v)}
        />
      )}

      {step === "details" && (
        <div>
          <div className="mb-6 rounded-sm border border-brass-200 bg-brass-50 p-4 text-sm leading-relaxed text-ink-700">
            <span className="mb-1 block text-[10px] uppercase tracking-widest2 text-brass-600">
              Our Recommendation
            </span>
            {recommend(answers)}
          </div>
          <form onSubmit={submit} className="space-y-4">
            <input
              className="field"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <input
              className="field"
              placeholder="Phone number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            />
            <input
              className="field"
              placeholder="Email address (optional)"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? "Sending…" : "Get My Personalised Price List"}
            </button>
            <p className="text-center text-[11px] text-stone">
              100% confidential · No spam · Zero brokerage
            </p>
          </form>
        </div>
      )}

      {step === "done" && (
        <div className="py-6 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-600">
            ✓
          </div>
          <h4 className="font-display text-xl text-ink-900">Thank you, {form.name.split(" ")[0]}!</h4>
          <p className="mt-2 text-sm text-ink-500">
            A property specialist will call you within 30 minutes with pricing tailored to your
            preferences for {PROJECT.name}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(
                `Hi, I'm ${form.name}. I just enquired about ${answers.config || "a residence"} at ${PROJECT.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Continue on WhatsApp
            </a>
            <button onClick={onClose} className="btn-dark">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function QuestionBlock({ question, options, onPick }) {
  return (
    <div>
      <p className="mb-5 text-sm text-ink-600">{question}</p>
      <div className="grid grid-cols-1 gap-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onPick(opt)}
            className="rounded-sm border border-ink-700/15 px-5 py-3.5 text-left text-sm text-ink-800 transition hover:border-brass-500 hover:bg-brass-50"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

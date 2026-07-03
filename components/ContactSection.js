"use client";

import { useState } from "react";
import Image from "next/image";
import { IMAGES, PROJECT, SALES_EMAIL, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, SALES_WHATSAPP } from "@/lib/projectData";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | submitting | done | error
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone) {
      setError("Please share your name and phone number.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact-section" }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-900 py-24 md:py-32">
      <div className="absolute inset-0 opacity-20">
        <Image src={IMAGES.exterior2} alt="" fill className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/95 to-ink-900" />

      <div className="section-pad relative grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-parchment md:text-5xl">
            Speak with our sales team
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-parchment/60">
            Direct developer pricing, zero brokerage, and end-to-end support — from your first
            call to possession.
          </p>

          <div className="mt-10 space-y-5">
            <a href={`tel:${SALES_PHONE_TEL}`} className="flex items-center gap-4 group">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass-400/40 text-brass-300 transition group-hover:bg-brass-500 group-hover:text-ink-900">
                📞
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">Call Sales</p>
                <p className="font-display text-lg text-parchment">{SALES_PHONE_DISPLAY}</p>
              </div>
            </a>
            <a
              href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(
                `Hi, I'm interested in ${PROJECT.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass-400/40 text-brass-300 transition group-hover:bg-brass-500 group-hover:text-ink-900">
                💬
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">WhatsApp</p>
                <p className="font-display text-lg text-parchment">Chat instantly</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass-400/40 text-brass-300">
                ✉
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">Email</p>
                <p className="font-display text-lg text-parchment">{SALES_EMAIL}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-sm border border-parchment/10 bg-ink-800/60 p-8 backdrop-blur md:p-10">
            {status === "done" ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brass-500/15 text-brass-300">
                  ✓
                </div>
                <h3 className="font-display text-2xl text-parchment">Thank you, {form.name.split(" ")[0]}!</h3>
                <p className="mt-2 text-sm text-parchment/60">
                  Our sales team will reach out within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <input
                    className="field !border-parchment/15 !bg-ink-900 !text-parchment placeholder:!text-parchment/30"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                  <input
                    className="field !border-parchment/15 !bg-ink-900 !text-parchment placeholder:!text-parchment/30"
                    placeholder="Phone number"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <input
                  className="field !border-parchment/15 !bg-ink-900 !text-parchment placeholder:!text-parchment/30"
                  placeholder="Email address"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
                <textarea
                  className="field !border-parchment/15 !bg-ink-900 !text-parchment placeholder:!text-parchment/30"
                  placeholder="Message (optional) — tell us about your requirement"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button type="submit" disabled={status === "submitting"} className="btn-primary w-full">
                  {status === "submitting" ? "Sending…" : "Send Enquiry"}
                </button>
                <p className="text-center text-[11px] text-parchment/40">
                  100% Safe &amp; Secure · No Spam · No Hidden Charges
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

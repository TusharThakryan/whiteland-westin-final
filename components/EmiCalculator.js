"use client";

import { useMemo, useState } from "react";

function formatCr(value) {
  return `₹${(value / 1e7).toFixed(2)} Cr`;
}
function formatLakh(value) {
  if (value >= 1e7) return formatCr(value);
  return `₹${(value / 1e5).toFixed(2)} L`;
}
function formatINR(value) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(value));
}

export default function EmiCalculator() {
  const [price, setPrice] = useState(70000000); // 7 Cr default
  const [downPct, setDownPct] = useState(30);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(15);

  const { loanAmount, emi, totalInterest, downPayment } = useMemo(() => {
    const downPayment = (price * downPct) / 100;
    const loanAmount = price - downPayment;
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    const emi =
      monthlyRate === 0
        ? loanAmount / months
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    const totalInterest = emi * months - loanAmount;
    return { loanAmount, emi, totalInterest, downPayment };
  }, [price, downPct, rate, tenure]);

  return (
    <section id="calculator" className="section-pad bg-parchment py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="eyebrow">Plan Your Investment</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink-900 md:text-5xl">
            EMI &amp; Payment Calculator
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-ink-500">
            Model your monthly outgo against the 30:40:30 construction-linked plan. Figures are
            indicative and for planning purposes only - not a loan offer.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 rounded-sm border border-ink-700/10 bg-white p-8 shadow-panel md:grid-cols-2 md:p-12">
          <div className="space-y-8">
            <Slider
              label="Apartment Value"
              value={price}
              onChange={setPrice}
              min={70000000}
              max={120000000}
              step={500000}
              display={formatCr(price)}
            />
            <Slider
              label="Down Payment"
              value={downPct}
              onChange={setDownPct}
              min={10}
              max={50}
              step={5}
              display={`${downPct}% · ${formatCr(downPayment)}`}
            />
            <Slider
              label="Interest Rate"
              value={rate}
              onChange={setRate}
              min={7}
              max={11}
              step={0.1}
              display={`${rate.toFixed(1)}% p.a.`}
            />
            <Slider
              label="Loan Tenure"
              value={tenure}
              onChange={setTenure}
              min={5}
              max={25}
              step={1}
              display={`${tenure} years`}
            />
          </div>

          <div className="flex flex-col justify-between rounded-sm bg-ink-900 p-8 text-parchment">
            <div>
              <p className="text-[10px] uppercase tracking-widest2 text-parchment/40">
                Estimated Monthly EMI
              </p>
              <p className="mt-2 font-display text-5xl text-brass-300">
                ₹{formatINR(emi)}
              </p>
            </div>

            <dl className="mt-10 space-y-4 border-t border-parchment/10 pt-6">
              <Row label="Loan Amount" value={formatLakh(loanAmount)} />
              <Row label="Down Payment (on booking)" value={formatLakh(downPayment)} />
              <Row label="Total Interest Payable" value={formatLakh(totalInterest)} />
              <Row label="Total Amount Payable" value={formatLakh(loanAmount + totalInterest)} />
            </dl>

            <p className="mt-8 text-[11px] leading-relaxed text-parchment/40">
              *Indicative only, based on standard reducing-balance amortisation. Actual bank
              terms, processing fees and construction-linked schedules may vary. Speak to our
              team for a personalised plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <dt className="text-parchment/60">{label}</dt>
      <dd className="font-display text-base text-parchment">{value}</dd>
    </div>
  );
}

function Slider({ label, value, onChange, min, max, step, display }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="text-xs uppercase tracking-widest2 text-ink-500">{label}</label>
        <span className="font-display text-sm text-brass-600">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-ink-700/15 accent-brass-500"
      />
    </div>
  );
}

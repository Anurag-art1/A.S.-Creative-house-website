"use client";

import { useState } from "react";

const businessTypes = [
  "Restaurant / Cafe",
  "Healthcare / Clinic",
  "Fitness / Gym",
  "Salon / Beauty",
  "Real Estate",
  "Retail Store",
  "Professional Services",
  "Other"
];

export default function LeadForm({ source = "Website", title = "Get Free Digital Audit" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: businessTypes[0]
  });
  const [state, setState] = useState({ loading: false, message: "", success: false });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setState({ loading: true, message: "", success: false });

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit your request.");
      }

      setState({
        loading: false,
        message:
          "Thanks. Your free audit request is received. Our strategist will contact you shortly.",
        success: true
      });
      setFormData({ name: "", phone: "", businessType: businessTypes[0] });
    } catch (error) {
      setState({
        loading: false,
        message: error.message || "Something went wrong. Please try again.",
        success: false
      });
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
      <h3 className="font-heading text-2xl font-bold text-brand-primary">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">
        Share your details and we will audit your funnel, search visibility, and
        lead flow within 24 hours.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4" id="lead-form">
        <label className="grid gap-1">
          <span className="text-sm font-medium text-slate-700">Your Name</span>
          <input
            required
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
            placeholder="Enter your full name"
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm font-medium text-slate-700">Phone Number</span>
          <input
            required
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
            placeholder="+91"
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm font-medium text-slate-700">Business Type</span>
          <select
            required
            name="businessType"
            value={formData.businessType}
            onChange={handleChange}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
          >
            {businessTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          disabled={state.loading}
          className="mt-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state.loading ? "Submitting..." : "Claim My Free Audit"}
        </button>
      </form>

      {state.message ? (
        <p
          className={`mt-4 rounded-xl px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

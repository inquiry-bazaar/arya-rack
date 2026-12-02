"use client";

import { useState } from "react";
import { ArrowRight, Send } from "lucide-react";
import { openInquiryWhatsApp, sendInquiry } from "@/lib/inquiries";

const products = [
  "Supermarket Display Racks",
  "Grocery Display Racks",
  "Fruit & Vegetable Racks",
  "Departmental Store Racks",
  "Heavy Duty Racks",
  "Garment Display Racks",
  "Pharmacy Display Racks",
  "Other Products",
];

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

export default function ContactInquiryForm({
  id,
  idPrefix = "inquiry",
  place = "N/A",
  variant = "inline",
  onSubmit,
  onSubmitted,
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const isPopup = variant === "popup";
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-4 py-3.5 text-sm outline-none transition focus:border-[#F26A12] focus:bg-white focus:ring-4 focus:ring-orange-100";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("Sending...");

    const inquiry = { ...formData, place };

    try {
      if (onSubmit) {
        await onSubmit(inquiry);
      } else {
        await sendInquiry(inquiry);
        openInquiryWhatsApp(inquiry);
      }

      setStatus("✅ Enquiry sent successfully!");
      setFormData(emptyForm);
      onSubmitted?.();
    } catch (error) {
      console.error("Contact enquiry submission failed:", error);
      setStatus("❌ Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id={id}
      className={
        variant === "inline"
          ? "overflow-hidden rounded-[22px] border border-slate-100 bg-white p-5 text-[#0A2457] shadow-2xl sm:rounded-[26px] sm:p-8"
          : undefined
      }
    >
      {!isPopup && (
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F26A12]">
              Start A Conversation
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Get In Touch.
            </h2>
          </div>
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0A2457] text-white sm:flex">
            <Send size={25} />
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={isPopup ? "space-y-4 px-6 py-6 sm:px-8 sm:py-7" : "space-y-5"}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${idPrefix}-name`} className="sr-only">
              Full name
            </label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              name="name"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-phone`} className="sr-only">
              Mobile number
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              name="phone"
              required
              minLength={10}
              maxLength={10}
              pattern="[0-9]{10}"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-product`}
            className="mb-2 block text-sm font-bold"
          >
            Interested Product *
          </label>
          <select
            id={`${idPrefix}-product`}
            name="product"
            required
            value={formData.product}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Choose a product</option>
            {products.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-message`} className="sr-only">
            Your requirements
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your requirements..."
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group flex min-h-[50px] w-full items-center justify-center gap-3 rounded-xl bg-[#F26A12] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-[#E4560A] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Sending..." : "Submit Inquiry"}
          <ArrowRight size={19} className="transition group-hover:translate-x-1" />
        </button>

        {status && (
          <p role="status" className="text-center text-sm font-semibold text-slate-600">
            {status}
          </p>
        )}

        {!isPopup && (
          <p className="text-center text-xs text-slate-400">
            Your details are only used to respond to your inquiry.
          </p>
        )}
      </form>
    </div>
  );
}

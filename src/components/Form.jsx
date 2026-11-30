
"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  User,
  Phone,
  Mail,
  Store,
  MapPin,
  FileText,
  ChevronDown,
  ArrowRight,
  PencilRuler,
  Layers,
  Wrench,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { openInquiryWhatsApp, sendInquiry } from "@/lib/inquiries";

const BLUE = "#12469C";
const ORANGE = "#F67516";

const storeTypes = [
  "Pharmacy / Medical store",
  "Supermarket / Kirana",
  "General store",
  "Stationery / Gift shop",
  "Garments / Fashion",
  "Electronics / Mobile",
  "Warehouse / Godown",
  "Other",
];

const locations = [
  "Delhi",
  "New Delhi",
  "Noida",
  "Greater Noida",
  "Ghaziabad",
  "Gurugram",
  "Faridabad",
  "Other",
];


const testimonials = [
  {
    name: "Ravi Kumar",
    role: "Supermarket Owner",
    location: "Delhi",
    rating: 5,
    message:
      "Arya Installation made our supermarket setup simple and hassle-free. Their team helped us plan the complete rack layout, suggested suitable display racks and completed the installation professionally. The racks look excellent and make product display much more organised. Very happy with their service.",
  },
  {
    name: "Retail Store Owner",
    role: "Kirana Store Owner",
    location: "Noida",
    rating: 5,
    message:
      "We wanted a better storage and display arrangement for our retail shop. Arya Installation provided a practical solution with quality racks and professional fitting. The team was supportive throughout the process and the final setup looks neat and spacious.",
  },
  {
    name: "Retail Business Owner",
    role: "Garment Store Owner",
    location: "Gurugram",
    rating: 5,
    message:
      "Our store needed a complete display upgrade. Arya Installation understood our requirements and delivered a well-planned racking solution. The installation was smooth, the finish was impressive and the overall shopping space looks much better.",
  },
];


const features = [
  { icon: PencilRuler, label: "Smart Planning" },
  { icon: Layers, label: "Quality Manufacturing" },
  { icon: Wrench, label: "Hassle-Free Installation" },
];

const empty = {
  name: "",
  mobile: "",
  email: "",
  storeType: "",
  location: "",
  message: "",
};




const ease = [0.22, 1, 0.36, 1];

export default function Form({
  onSubmit,
  image = "/r2zc3tfbbmdoezexsefm.webp",
}) {
  const reduce = useReducedMotion();

  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonial = testimonials[testimonialIndex];

  const set = (key) => (e) => {
    setData((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

    if (errors[key] || errors.form) {
      setErrors((prev) => ({
        ...prev,
        [key]: undefined,
        form: undefined,
      }));
    }
  };

  const validate = () => {
    const e = {};

    if (!data.name.trim()) {
      e.name = "Please enter your name.";
    }

    const mobile = data.mobile.replace(/[\s-]/g, "");

    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(mobile)) {
      e.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (
      data.email &&
      !/^\S+@\S+\.\S+$/.test(data.email)
    ) {
      e.email = "Enter a valid email address.";
    }

    if (!data.storeType) {
      e.storeType = "Please select your store type.";
    }

    if (!data.location) {
      e.location = "Please select your location.";
    }

    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) return;

    setStatus("sending");

    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        await sendInquiry({
          name: data.name,
          phone: data.mobile,
          email: data.email,
          place: data.location,
          product: data.storeType,
          message: data.message,
        });
        openInquiryWhatsApp({
          name: data.name,
          phone: data.mobile,
          email: data.email,
          product: data.storeType,
          message: data.message,
        });
      }

      setStatus("done");
    } catch (error) {
      console.error("Homepage quote submission failed:", error);
      setStatus("idle");
      setErrors({
        form: "Something went wrong. Please try again.",
      });
    }
  };

  const fade = (delay = 0, y = 25) => ({
    initial: reduce ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.7,
      ease,
      delay,
    },
  });

  const FieldError = ({ name }) =>
    errors[name] ? (
      <span className="mt-1.5 block pl-1 text-xs font-semibold text-red-500">
        {errors[name]}
      </span>
    ) : null;

  const inputClass =
    "h-[54px] w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-[14px] font-medium text-[#12469C] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#12469C] focus:bg-white focus:ring-4 focus:ring-[#12469C]/10";

  const iconClass =
    "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]";

  return (
    <section
      id="get-a-quote"
      aria-labelledby="form-heading"
      className="relative isolate w-full overflow-hidden bg-[#F4F7FC] px-5 py-16 
      sm:px-8 sm:py-13 lg:px-10 lg:py-15"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-orange-200/30 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">

        {/* LEFT CONTENT */}

      
{/* ================= CLIENT TESTIMONIALS ================= */}

<motion.div
  {...fade(0.1, 25)}
  className="relative flex min-h-full flex-col items-center overflow-hidden rounded-[24px] px-3 pb-8 pt-5 sm:px-6 sm:pt-8"
>
  {/* HEADING */}

  <div className="relative z-10 mb-7 text-center sm:mb-9">
    <h2 className="text-[38px] font-extrabold leading-none tracking-tight text-[#2055b5] sm:text-5xl">
      Client Testimonials
    </h2>

    
  </div>

  {/* TESTIMONIAL CARD STACK */}

  <div className="relative z-10 w-full max-w-[440px]">

    {/* BACK CARD 3 */}

    <div className="absolute -right-2 top-12 h-[88%] w-[88%] rotate-[9deg] rounded-2xl bg-white shadow-lg" />

    {/* BACK CARD 2 */}

    <div className="absolute -right-1 top-6 h-[94%] w-[94%] rotate-[4deg] rounded-2xl bg-[#2055b5] shadow-lg" />

    {/* MAIN CARD */}

    <motion.div
      key={testimonial.name}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative z-10 rounded-2xl border border-slate-100 bg-white px-5 py-6 shadow-[0_18px_45px_rgba(15,35,75,0.16)] sm:px-7 sm:py-8"
    >
      {/* CUSTOMER DETAILS */}

      <div className="flex items-center gap-3">
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#2055b5] text-white">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-8 w-8"
          >
            <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5Z" />
          </svg>
        </div>

        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold text-[#2055b5]">
            {testimonial.name}
          </h3>

          <p className="mt-0.5 text-[11px] font-medium text-slate-500">
            {testimonial.role}
          </p>

          <p className="text-[10px] text-slate-400">
            {testimonial.location}
          </p>
        </div>
      </div>

      {/* STARS */}

      <div className="mt-3 flex gap-0.5 text-[22px] leading-none text-[#f36b0b]">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>

      {/* TESTIMONIAL TEXT */}

      <p className="mt-5 text-[12px] font-medium leading-[1.9] text-[#244a80] sm:text-[13px]">
        {testimonial.message}
      </p>

      {/* BRAND FOOTER */}

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-[12px] font-extrabold tracking-wide text-[#2055b5]">
            ARYA INSTALLATION
          </p>
          <p className="mt-0.5 text-[9px] font-medium tracking-wider text-slate-400">
            RETAIL RACKING SOLUTIONS
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-[#2055b5]">
          <CheckCircle2 size={21} />
        </div>
      </div>
    </motion.div>
  </div>

  <div className="relative z-10 mt-7 flex items-center justify-center gap-3">
    <button
      type="button"
      aria-label="Previous testimonial"
      onClick={() =>
        setTestimonialIndex(
          (index) => (index - 1 + testimonials.length) % testimonials.length
        )
      }
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2055b5]/30 bg-transparent text-[#2055b5] transition-colors hover:bg-[#2055b5] hover:text-white"
    >
      <ChevronLeft size={20} />
    </button>
    <button
      type="button"
      aria-label="Next testimonial"
      onClick={() =>
        setTestimonialIndex((index) => (index + 1) % testimonials.length)
      }
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2055b5]/30 bg-transparent text-[#2055b5] transition-colors hover:bg-[#2055b5] hover:text-white"
    >
      <ChevronRight size={20} />
    </button>
  </div>
</motion.div>


        {/* RIGHT FORM */}

        <div className="relative z-10 min-w-0">

          {/* FORM DECORATION */}

          <div className="absolute -right-4 -top-5 hidden h-24 w-24 rounded-2xl border-[10px] border-orange-100/70 sm:block" />

          <motion.div
            {...fade(0.2, 35)}
            className="relative w-full rounded-2xl border border-white bg-white p-5 shadow-[0_25px_80px_-25px_rgba(18,52,122,0.22)] sm:rounded-3xl sm:p-8 lg:p-8 xl:p-10"
          >

            <AnimatePresence mode="wait" initial={false}>

              {status === "done" ? (

                /* SUCCESS MESSAGE */

                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[440px] flex-col items-center justify-center gap-4 px-2 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 14,
                    }}
                  >
                    <CheckCircle2
                      size={68}
                      strokeWidth={1.6}
                      className="text-emerald-500"
                    />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-[#172B4D]">
                    Thank you, {data.name.split(" ")[0]}!
                  </h3>

                  <p className="max-w-sm text-sm leading-7 text-slate-500">
                    We have your request. Our team will call
                    you on {data.mobile} to discuss your retail
                    racking requirements and quotation.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setData(empty);
                      setErrors({});
                      setStatus("idle");
                    }}
                    className="mt-3 font-semibold text-[#12469C] underline underline-offset-4 transition-colors hover:text-[#F67516]"
                  >
                    Send another request
                  </button>
                </motion.div>

              ) : (

                /* FORM */

                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  exit={{ opacity: 0 }}
                  className="w-full"
                >

                  {/* FORM TITLE */}

                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#12469C]">
                      <Store size={25} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h2 className="text-[23px] font-extrabold tracking-tight text-[#172B4D] sm:text-[27px]">
                        Request a{" "}
                        <span className="text-[#F67516]">
                          Free Quote
                        </span>
                      </h2>

                      <p className="mt-1 text-xs text-slate-400">
                        Tell us about your retail space
                      </p>
                    </div>
                  </div>

                  <div className="mb-7 mt-5 h-[1px] w-full bg-slate-100" />

                  {/* NAME + MOBILE */}

                  <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                      <label className="relative block">
                        <User size={19} className={iconClass} />

                        <input
                          className={inputClass}
                          placeholder="Your Name *"
                          autoComplete="name"
                          value={data.name}
                          onChange={set("name")}
                          aria-label="Your name"
                          aria-invalid={!!errors.name}
                        />
                      </label>

                      <FieldError name="name" />
                    </div>

                    <div>
                      <label className="relative block">
                        <Phone size={19} className={iconClass} />

                        <input
                          className={inputClass}
                          type="tel"
                          inputMode="tel"
                          placeholder="Mobile Number *"
                          autoComplete="tel"
                          value={data.mobile}
                          onChange={set("mobile")}
                          aria-label="Mobile number"
                          aria-invalid={!!errors.mobile}
                        />
                      </label>

                      <FieldError name="mobile" />
                    </div>

                  </div>

                  {/* EMAIL */}

                  <div className="mb-4">
                    <label className="relative block">
                      <Mail size={19} className={iconClass} />

                      <input
                        className={inputClass}
                        type="email"
                        placeholder="Email Address"
                        autoComplete="email"
                        value={data.email}
                        onChange={set("email")}
                        aria-label="Email address"
                        aria-invalid={!!errors.email}
                      />
                    </label>

                    <FieldError name="email" />
                  </div>

                  {/* STORE TYPE + LOCATION */}

                  <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                      <label className="relative block">
                        <Store size={19} className={iconClass} />

                        <select
                          className={`${inputClass} cursor-pointer pr-10 ${
                            data.storeType ? "" : "text-slate-400"
                          }`}
                          value={data.storeType}
                          onChange={set("storeType")}
                          aria-label="Shop or store type"
                          aria-invalid={!!errors.storeType}
                        >
                          <option value="" disabled>
                            Shop / Store Type *
                          </option>

                          {storeTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={19}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#12469C]"
                        />
                      </label>

                      <FieldError name="storeType" />
                    </div>

                    <div>
                      <label className="relative block">
                        <MapPin size={19} className={iconClass} />

                        <select
                          className={`${inputClass} cursor-pointer pr-10 ${
                            data.location ? "" : "text-slate-400"
                          }`}
                          value={data.location}
                          onChange={set("location")}
                          aria-label="Your location"
                          aria-invalid={!!errors.location}
                        >
                          <option value="" disabled>
                            Select Location *
                          </option>

                          {locations.map((location) => (
                            <option key={location} value={location}>
                              {location}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={19}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#12469C]"
                        />
                      </label>

                      <FieldError name="location" />
                    </div>

                  </div>

                  {/* MESSAGE */}

                  <label className="relative block">
                    <FileText
                      size={19}
                      className="pointer-events-none absolute left-4 top-4 text-[#12469C]"
                    />

                    <textarea
                      className="min-h-[115px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm font-medium text-[#12469C] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#12469C] focus:bg-white focus:ring-4 focus:ring-[#12469C]/10"
                      placeholder="Tell us your requirement..."
                      value={data.message}
                      onChange={set("message")}
                      aria-label="Your requirement"
                    />
                  </label>

                  {/* FORM ERROR */}

                  {errors.form && (
                    <p
                      role="alert"
                      className="mt-3 text-sm font-semibold text-red-500"
                    >
                      {errors.form}
                    </p>
                  )}

                  {/* SUBMIT BUTTON */}

                  <div className="mt-6">
                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileHover={
                        reduce ? undefined : { y: -3, scale: 1.015 }
                      }
                      whileTap={
                        reduce ? undefined : { scale: 0.97 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      }}
                      className="group flex h-[58px] w-full items-center justify-center gap-3 rounded-full bg-[#F67516] px-7 text-[16px] font-bold text-white shadow-lg shadow-orange-500/20 transition-colors duration-300 hover:bg-[#E6650D] disabled:cursor-wait disabled:opacity-60 sm:text-lg"
                    >
                      {status === "sending"
                        ? "Sending..."
                        : "Get a Quote Now"}

                      <motion.span
                        animate={
                          reduce ? undefined : { x: [0, 5, 0] }
                        }
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight size={22} />
                      </motion.span>
                    </motion.button>
                  </div>

                  <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">
                    Share your details and our team will get
                    in touch with you shortly.
                  </p>

                </motion.form>
              )}

            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

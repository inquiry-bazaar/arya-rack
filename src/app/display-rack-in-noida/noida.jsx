"use client";

import Categories from "@/components/Categories";
import Form from "@/components/Form";
import Price from "@/components/Price";
import Products from "@/components/Products";
import { openInquiryWhatsApp, sendInquiry } from "@/lib/inquiries";
import { ArrowUpRight, Building2, Mail, MapPin, Phone } from "lucide-react";

/* ------------------------------------------------------------------
   Noida city page – alternate section order and localized content (React + Tailwind, no CSS file)

   Palette matched to the approved reference graphic:
     charcoal #202A35   orange #F97316   soft grey #F3F4F6
     plus white and muted grey borders.

   Design idea: soft grey section backgrounds, white cards, charcoal
   typography and restrained orange accents for actions and highlights.

   Fonts: add Outfit (500-800) and Inter (400-700) from Google Fonts.
------------------------------------------------------------------- */

export const siteData = {
  brand: "ARYA INSULATION",
  brandTagline: "Display Racks & Shop Fixtures",
  heroImage: "/product/Bright White Gondola Shelf Studio Shot.webp",
  company: "Arya Insulation Pvt. Ltd.",

  phone: "+91 8587901795",
  phoneHref: "tel:+918587901795",
  whatsappHref: "https://wa.me/918587901795",
  email: "aryaindustry36@gmail.com",
  hours: "Monday to Saturday",
  address: "Ground Floor, Plot AT Kh No-13. 18/1 & 8 G, Near Coca-Cola Factory, Najafgarh, South West Delhi - 110043",
  factoryLocation: "Najafgarh, South West Delhi",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d224146.35148607552!2d76.995778!3d28.621167!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM3JzE2LjIiTiA3NsKwNTknNDQuOCJF!5e0!3m2!1sen!2sus!4v1795259569576!5m2!1sen!2sus",

  rating: "Google",
  reviewCount: "business",
  customerCount: "Noida",
  googleReviewsLink: "https://maps.app.goo.gl/tZeM2MWPVeogfQP29",

  readyDays: "as made to order",
  warrantyYears: "specification-based",
  callbackTime: "as soon as possible",
  quoteTime: "after requirement confirmation",
  bulkMinimum: "dealer",
  uprightThickness: "the quoted steel specification",
  shelfLoad: "the specified load capacity",
  gstTerms: "excluding",
  installTerms: "quoted based on site requirements",
};

const nearbyCities = [
  { name: "Delhi", href: "/display-rack-in-delhi/" },
  { name: "Greater Noida", href: "/display-racks-greater-noida/" },
  { name: "Ghaziabad", href: "/display-racks-ghaziabad/" },
  { name: "Gurugram", href: "/display-racks-gurugram/" },
  { name: "Faridabad", href: "/display-racks-faridabad/" },
];

/* ------------------------------------------------------------------
   SHARED CLASS STRINGS + SMALL PIECES
------------------------------------------------------------------- */
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]";
const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const sectionPad = "py-14 sm:py-16 lg:py-20";
const head = "font-['Outfit',sans-serif] text-[#202A35]";
const h2 = `${head} m-0 text-[clamp(28px,3vw,40px)] font-bold leading-[1.15] tracking-tight`;
const h3 = `${head} m-0 text-lg font-semibold`;
const lead = "m-0 text-[17px] text-gray-700";
const card = "overflow-hidden rounded-xl border border-gray-200 bg-white";
const tableWrap =
  "overflow-x-auto rounded-xl border border-gray-200 border-b-4 border-b-[#F97316] bg-white";
const thead = "bg-[#202A35] text-left text-white";
const th = "px-[18px] py-3.5 text-sm font-semibold";
const td = "px-[18px] py-[13px]";
const row = "border-t border-gray-200 even:bg-gray-50 hover:bg-gray-100";
const field = `min-h-[46px] rounded-lg border border-gray-300 bg-white px-3 text-[15px] text-gray-900 focus:border-[#F97316] ${focus}`;

/* The banner's "shelf lip": a short orange strip beside a bright-blue strip. */
const ShelfLip = ({ className = "", orange = false }) => (
  <div aria-hidden="true" className={`flex h-1.5 ${className}`}>
    <i className={`block w-1/3 ${orange ? "bg-orange-500" : "bg-[#202A35]"}`} />
    <i className="block flex-1 bg-[#F97316]" />
  </div>
);

/* Slanted button / link. The label is un-slanted so text stays straight. */
function Cta({ as: Tag = "a", variant = "primary", size = "md", className = "", children, ...props }) {
  const look =
    variant === "primary"
      ? "border-[#F97316] bg-[#F97316] text-white hover:border-[#202A35] hover:bg-[#202A35] hover:text-white"
      : "border-[#202A35] bg-white text-[#202A35] hover:bg-[#202A35] hover:text-white";
  const sz = size === "lg" ? "min-h-[54px] px-8 text-base" : "min-h-11 px-6 text-[15px]";
  return (
    <Tag
      className={`inline-flex -skew-x-12 items-center justify-center rounded-md border-2 font-bold no-underline transition-colors motion-reduce:transition-none ${look} ${sz} ${focus} ${className}`}
      {...props}
    >
      <span className="inline-block skew-x-12">{children}</span>
    </Tag>
  );
}

const Icon = ({ children, size = 20, stroke = "#F97316", width = 2.4, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    {children}
  </svg>
);

const SectionHead = ({ kicker, title, intro }) => (
  <div className="flex max-w-[820px] flex-col gap-4">
    {kicker && (
      <span className="inline-block w-fit -skew-x-12 bg-[#202A35] px-3.5 
      py-1">
        <span className="inline-block skew-x-12 text-sm font-bold text-white">{kicker}</span>
      </span>
    )}
    <h2 className={h2}>{title}</h2>
    <span aria-hidden="true" className="flex gap-1.5">
      <i className="block h-1.5 w-16 -skew-x-12 bg-[#202A35]" />
      <i className="block h-1.5 w-6 -skew-x-12 bg-[#F97316]" />
    </span>
    {intro && <p className={lead}>{intro}</p>}
  </div>
);

/* ------------------------------------------------------------------
   1. TOP BAR
------------------------------------------------------------------- */
export function TopBar({ data = siteData }) {
  return (
    <div className="border-b border-b-gray-200 bg-white text-[13px] text-[#202A35]">
      <div className={`${wrap} flex flex-wrap justify-between gap-x-6 gap-y-2 py-2`}>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span className="font-semibold">Noida enquiries: {data.phone}</span>
          <span>{data.email}</span>
          <span>{data.hours}</span>
        </div>
        <span className="font-medium text-[#F97316]">Display rack enquiries for Noida &amp; nearby areas</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   2. HEADER
------------------------------------------------------------------- */
const navLinks = [
  { label: "Materials", href: "#noida-materials" },
  { label: "Sizes", href: "#noida-sizes" },
  { label: "Quality Checks", href: "#noida-quality" },
  { label: "Prices", href: "#noida-prices" },
  { label: "FAQs", href: "#noida-faqs" },
];

export function Header({ data = siteData }) {
  return (
    <header className="bg-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-3 sm:py-4`}>
        <a href="/" className={`flex items-center gap-3 no-underline ${focus}`}>
          <span className="flex h-11 w-11 -skew-x-6 items-center justify-center rounded-lg bg-[#202A35] ring-2 ring-[#F97316]">
            <Icon size={24} width={2} stroke="#ffffff">
              <path d="M5 3v18" />
              <path d="M19 3v18" />
              <path d="M5 8h14" />
              <path d="M5 13h14" />
              <path d="M5 18h14" />
            </Icon>
          </span>
          <span className="flex flex-col leading-[1.15]">
            <span className={`${head} text-[22px] font-bold`}>{data.brand}</span>
            <span className="text-[12.5px] font-medium text-gray-500">{data.brandTagline}</span>
          </span>
        </a>
        <nav aria-label="Main" className="order-3 flex w-full flex-wrap gap-x-5 gap-y-1 text-[14px] font-medium max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1 lg:order-none lg:w-auto lg:gap-x-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative whitespace-nowrap py-2.5 text-[#202A35] no-underline after:absolute after:bottom-1 after:left-0 after:h-[3px] after:w-0 after:-skew-x-12 after:bg-[#F97316] after:transition-all hover:after:w-full motion-reduce:after:transition-none ${focus}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-3 max-sm:w-full">
          <Cta href={data.phoneHref} variant="outline" className="max-sm:flex-1">
            Call {data.phone}
          </Cta>
          <Cta href="#noida-quote" className="max-sm:flex-1">
            Get Free Quote
          </Cta>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------
   3. BREADCRUMB
------------------------------------------------------------------- */
export function Breadcrumb() {
  const link = "text-gray-500 hover:text-[#202A35]";
  return (
    <nav aria-label="Breadcrumb" className="border-y border-gray-200 bg-white">
      <ol className={`${wrap} m-0 flex list-none flex-wrap gap-2 py-2.5 text-[13.5px] text-gray-500`}>
        <li><a href="/" className={link}>Home</a></li>
        <li aria-hidden="true" className="text-gray-400">/</li>
        <li><a href="/display-racks/" className={link}>Display Racks</a></li>
        <li aria-hidden="true" className="text-gray-400">/</li>
        <li aria-current="page" className="font-semibold text-[#202A35]">Noida</li>
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------
   4. HERO + QUOTE FORM
------------------------------------------------------------------- */
const heroPoints = (d) => [
  "Steel, wood-laminate, glass and wire options",
  "Steel thickness and shelf load in writing",
  "Standard and custom rack sizes",
  "GST invoice and specification-based warranty",
];

const rackTypes = [
  "Wall display rack",
  "Gondola (centre) rack",
  "Counter-top display rack",
  "Glass-shelf display unit",
  "Wire basket rack",
  "Not sure yet",
];

const Field = ({ id, label, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-semibold text-gray-700">{label}</label>
    <input id={id} className={field} {...props} />
  </div>
);

export function QuoteForm({ data = siteData, onSubmit }) {
  return (
    <form
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_40px_rgba(11,34,83,0.12)]"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(Object.fromEntries(new FormData(e.currentTarget)));
      }}
    >
      <div className="relative overflow-hidden bg-[#F97316] px-[26px] py-5 text-white">
        <span aria-hidden="true" className="absolute -right-5 top-0 h-full w-20 -skew-x-12 bg-[#F97316]" />
        <span aria-hidden="true" className="absolute right-12 top-0 h-full w-3 -skew-x-12 bg-white/30" />
        <h2 className="relative m-0 font-['Outfit',sans-serif] !text-[22px] font-bold">
          Get a Display Rack Quote
        </h2>
      
      </div>
      <div className="flex flex-col gap-3.5 p-[26px]">
        <Field id="d-name" name="name" label="Name" type="text" autoComplete="name" />
        <Field id="d-phone" name="phone" label="Mobile / WhatsApp number" type="tel" autoComplete="tel" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3">
          <Field id="d-area" name="area" label="Area in Noida" type="text" />
          <Field id="d-qty" name="quantity" label="Quantity" type="text" inputMode="numeric" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="d-type" className="text-sm font-semibold text-gray-700">Rack type</label>
          <select id="d-type" name="rackType" className={field}>
            {rackTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <Cta as="button" type="submit" size="lg" className="mt-1 w-full text-[17px]">
          Get My Quote
        </Cta>
     
      
      </div>
    </form>
  );
}

/* Product visual in the hero. Pass data.heroImage to use the real rack photo. */
function HeroRackVisual({ image }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
      <div className="absolute inset-x-4 bottom-5 h-10 rounded-full bg-gray-400/20 blur-xl" />
      {image ? (
        <img
          src={image}
          alt="Display rack supplied by Arya Insulation"
          className="relative z-10 max-h-[390px] w-full object-contain drop-shadow-[0_22px_18px_rgba(0,0,0,0.14)]"
        />
      ) : (
        <div className="relative z-10 w-full rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-xl">
          <svg viewBox="0 0 320 360" role="img" aria-label="Illustration of a retail display rack" className="h-auto w-full">
            <defs>
              <linearGradient id="rackMetal" x1="0" x2="1">
                <stop offset="0" stopColor="#59616A" />
                <stop offset=".5" stopColor="#AEB4BA" />
                <stop offset="1" stopColor="#454D55" />
              </linearGradient>
            </defs>
            <ellipse cx="160" cy="329" rx="116" ry="13" fill="#D1D5DB" opacity=".65" />
            <path d="M70 35v278M250 35v278" stroke="url(#rackMetal)" strokeWidth="12" strokeLinecap="round" />
            {[90,150,210,270].map((y) => <g key={y}>
              <path d={`M57 ${y}h206l-14 13H71z`} fill="#F97316" />
              <path d={`M71 ${y+13}h178`} stroke="#6B7280" strokeWidth="5" />
              {[0,1,2,3,4].map((n) => <rect key={n} x={83+n*34} y={y-38} width="23" height="36" rx="3" fill={["#D6A15E","#8FA5A0","#D9C6A5","#B8A1A1","#C7B77A"][n]} stroke="#8B9299" strokeWidth="1.5" />)}
            </g>)}
            <path d="M57 313h206" stroke="#454D55" strokeWidth="10" strokeLinecap="round" />
            <path d="M82 313v12m156-12v12" stroke="#454D55" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[.18em] text-gray-500">Retail display rack</p>
        </div>
      )}
      <span className="absolute -right-2 top-8 h-20 w-20 rounded-full bg-orange-100 blur-2xl" />
    </div>
  );
}


export function Hero({ data = siteData, onSubmit }) {
  return (
    <section
      id="noida-quote"
      className="relative isolate overflow-hidden bg-[#F1F2F3]"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/70 blur-3xl" />
        <div className="absolute -bottom-40 left-[25%] h-[350px] w-[350px] rounded-full bg-[#E5E7E9] blur-3xl" />
        <div className="absolute left-0 top-0 h-full w-[5px] bg-[#F97316]" />
      </div>

      <div className={`${wrap} gap-7 py-[38px] pb-[42px] sm:py-14 lg:gap-8 lg:py-[20px]`}>
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1fr_0.95fr_0.88fr] lg:gap-8">

          {/* LEFT CONTENT */}
          <div className="order-1 flex min-w-0 flex-col items-start gap-5 lg:gap-6">

            {/* Location badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#343D47] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              Display Rack Manufacturer · Noida
            </span>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="m-0 font-['Outfit',sans-serif] text-[clamp(36px,4vw,58px)] font-bold leading-[1.06] tracking-tight text-[#202A35]">
                Display Rack
                <span className="mt-1 inline-block border-b-[5px] border-[#F97316] pb-1 text-[#F97316]">
                  in Noida
                </span>
                <span className="mt-2 block text-[clamp(21px,2.1vw,29px)] font-semibold text-[#202A35]">
                  Manufacturer &amp; Supplier
                </span>
              </h1>

              <p className="max-w-[470px] text-[16px] leading-7 text-[#626B74] sm:text-[17px]">
                Looking for a quality display rack in Noida? Explore durable and
                customizable display racks in steel, wood-laminate, glass and wire
                for retail shops, supermarkets, grocery stores and showrooms.
              </p>
            </div>

            {/* Features */}
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">

              {heroPoints(data).map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>

                  <span className="pt-0.5 text-[13px] font-medium leading-5 text-[#424B55]">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            {/* CTA */}
            <div className="flex w-full flex-wrap items-center gap-3 pt-1">
              <a
                href="#noida-quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.2)] transition hover:bg-[#EA580C]"
              >
                Get Free Quote
                <span>→</span>
              </a>

              <a
                href={data.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 bg-white px-5 text-sm font-semibold text-[#202A35] transition hover:border-[#F97316]"
              >
                Call Us
              </a>
            </div>

            {/* Trust text */}
            <div className="flex flex-wrap items-center gap-2 border-t border-gray-300 pt-4 text-[12px] text-gray-500">
              <span className="font-bold text-[#202A35]">
                Arya Insulation
              </span>
              <span>•</span>
              <span>Display Racks & Shop Fixtures</span>
            </div>

          </div>

          {/* CENTER PRODUCT IMAGE */}
          <div className="order-2 relative flex min-w-0 items-center justify-center">

            <div className="relative w-full overflow-hidden rounded-[24px] border border-white bg-gradient-to-br from-[#E5E7E9] via-[#F8F8F8] to-[#E1E3E5] px-3 py-7 shadow-[0_18px_45px_rgba(32,42,53,0.09)] sm:px-5 sm:py-9">

              {/* Decorative background */}
              <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-400/40" />
                <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-400/40" />
              </div>

              {/* Product */}
              <div className="relative z-10 mx-auto w-full max-w-[430px]">
                <HeroRackVisual image={data.heroImage} />
              </div>

              {/* Floating label */}
              <div className="absolute bottom-5 left-5 z-20 rounded-xl border border-gray-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                <p className="m-0 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                  Built for Retail
                </p>
                <p className="m-0 mt-1 text-sm font-bold text-[#202A35]">
                  Premium Display Racks
                </p>
              </div>

              {/* Orange detail */}
              <span className="absolute right-0 top-0 h-1.5 w-24 rounded-bl-full bg-[#F97316]" />

            </div>
          </div>

          {/* RIGHT QUOTE FORM */}
          <div className="order-3 min-w-0 lg:pl-1">

              

              <div className="p-4 sm:p-5">
                <QuoteForm data={data} onSubmit={onSubmit} />
         

            </div>

          
          </div>

        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-[4px] w-full bg-gradient-to-r from-[#F97316] via-gray-300 to-[#F97316]" />
    </section>
  );
}


/* ------------------------------------------------------------------
   4A. DELHI TRUST STRIP
------------------------------------------------------------------- */
export function NoidaTrustStrip() {
  const items = [
    ["116+", "Rack Designs"],
    ["GST", "Invoice Available"],
    ["15+", "Experiance"],
    ["Noida", "Delivery & Installation"],
  ];

  return (
    <section
      className="relative overflow-hidden border-y border-gray-100 
      bg-gradient-to-br from-[#FFF9F5] via-white to-[#FFF3E9] py-8 
      sm:py-10"
      aria-label="Arya Industry Noida rack highlights"
    >
      <div className={`${wrap} relative`}>
       

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {items.map(([value, label], index) => (
            <div
              key={label}
              className="group relative flex min-h-[145px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-orange-100/80 bg-white px-3 py-5 text-center shadow-[0_4px_20px_rgba(32,42,53,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_12px_30px_rgba(249,115,22,0.10)] sm:min-h-[165px] sm:py-6"
            >
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-7 -translate-y-7 rounded-full bg-orange-50 transition-transform duration-500 group-hover:scale-[2.5]" />

              <span className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E7] text-[#F97316] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-[#F97316] group-hover:text-white">
                <Icon size={20} stroke="currentColor" width={2.2}>
                  {index === 0 && (
                    <>
                      <path d="M4 20V7l8-4 8 4v13" />
                      <path d="M8 20v-8h8v8" />
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <path d="M5 3h14v18H5z" />
                      <path d="M8 7h8M8 11h8M8 15h5" />
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                      <path d="M9 21v-6h6v6" />
                    </>
                  )}
                  {index === 3 && (
                    <>
                      <path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z" />
                      <circle cx="12" cy="9" r="2" />
                    </>
                  )}
                </Icon>
              </span>

              <b className="relative font-['Outfit',sans-serif] text-2xl font-bold leading-none text-[#202A35] sm:text-3xl">
                {value}
              </b>

              <span className="relative mt-2 text-xs font-medium leading-5 text-gray-500 sm:text-sm">
                {label}
              </span>

              <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-[#F97316] transition-all duration-300 group-hover:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------
   5. DISPLAY RACK MANUFACTURER INTRO + BENEFITS
------------------------------------------------------------------- */
export function DisplayRackManufacturerIntro() {
  const benefits = [
    ["Durable Construction", "Practical rack solutions designed for regular retail and commercial use."],
    ["Space-Efficient Designs", "Make better use of available floor and wall space with suitable shelving."],
    ["Flexible Configurations", "Choose rack sizes, shelf arrangements and display styles for your products."],
    ["Multiple Applications", "Suitable for retail shops, supermarkets, grocery stores and showrooms."],
  ];

  return (
    <section id="noida-display-racks" className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-9`}>
        <SectionHead
          kicker="Arya Insulation Pvt. Ltd."
          title="Display Rack Manufacturer in Noida"
          intro="Arya Insulation Pvt. Ltd. offers display rack solutions for businesses in Noida looking for functional, durable and space-efficient product display systems. From retail shops and grocery stores to supermarkets and showrooms, find display solutions suited to your products, store layout and business requirements."
        />
        <p className="max-w-4xl text-[15.5px] leading-7 text-gray-600">
          A well-planned display rack helps keep products organized, improves visibility and
          makes better use of available store space. Whether you are setting up a new outlet
          or upgrading an existing shop, our team can help you explore suitable display rack
          options and configurations.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([title, description]) => (
            <article key={title} className={`${card} p-5`}>
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-[#F97316]">
                <Icon size={21} stroke="currentColor">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </Icon>
              </span>
              <h3 className={h3}>{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">{description}</p>
            </article>
          ))}
        </div>
        <div>
          <Cta href="#noida-quote" size="lg">Enquire About Display Racks</Cta>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5A. WHY UPGRADE YOUR DISPLAY RACKS
------------------------------------------------------------------- */
export function DisplayRackBenefits() {
  const items = [
    ["Better Product Visibility", "Arrange products clearly so customers can view and compare items easily."],
    ["Efficient Space Utilization", "Use floor and wall space effectively with suitable rack layouts."],
    ["Organized Shopping Experience", "Create clear product sections and make items easier to access."],
    ["Professional Store Appearance", "Give your shop a cleaner, more organized and welcoming presentation."],
  ];

  return (
    <section className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          kicker="Upgrade your store"
          title="Why Choose the Right Display Rack for Your Shop?"
          intro="Old, damaged or poorly arranged racks can make a store look cluttered and reduce product visibility. The right display rack helps create an organized retail environment while making products easier for customers to find."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([title, description], index) => (
            <article key={title} className={`${card} p-5`}>
              <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#202A35] font-bold text-white">
                {index + 1}
              </span>
              <h3 className={h3}>{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5B. DISPLAY RACK LAYOUTS
------------------------------------------------------------------- */
export function DisplayRackLayouts() {
  const layouts = [
    ["Single-Sided Display Rack", "Suitable for placing racks along store walls and creating organized product sections.", "/product/Perforated Pegboard Wall Panel.webp"],
    ["Double-Sided Display Rack", "A practical option for supermarkets and retail outlets that need product display on both sides.", "/product/Bright White Gondola Shelf Studio Shot.webp"],
    ["Wall-Mounted Display Rack", "Make use of vertical wall space while keeping the main floor area open.", "/product/Perforated Pegboard Wall Panel.webp"],
    ["Gondola Display Rack", "Create product aisles and clearly arranged shopping sections in retail stores.", "/product/Bright White Gondola Shelf Studio Shot.webp"],
  ];

  return (
    <section className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          kicker="Store planning"
          title="Display Rack Layouts for Different Noida Shops"
          intro="Every shop has different space and product requirements. Choose a display rack layout that supports product visibility, customer movement and efficient use of the available area."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {layouts.map(([title, description, image]) => (
            <article key={title} className={card}>
              <div className="flex aspect-[4/3] items-center justify-center bg-gray-50 p-4">
                <img src={image} alt={title} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <div className="p-5">
                <h3 className={h3}>{title}</h3>
                <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5C. HOW TO ORDER + PLANNING TIPS
------------------------------------------------------------------- */
export function DisplayRackBuyingGuide() {
  const steps = [
    ["Share Your Requirements", "Tell us about your business, required rack type and quantity."],
    ["Discuss Your Store Space", "Share your store dimensions and product display requirements."],
    ["Finalize the Rack Configuration", "Discuss suitable sizes, shelf arrangements, colours and finishes."],
    ["Confirm Your Order", "Finalize the specifications and coordinate the order and delivery process."],
  ];
  const tips = [
    ["Shop Dimensions", "Measure available floor and wall space before selecting rack sizes."],
    ["Product Type", "Consider product dimensions, weight and quantity before choosing shelves."],
    ["Rack Material", "Select a suitable material and finish for your retail or commercial use."],
    ["Shelf Configuration", "Choose shelf quantity, depth and arrangement according to your products."],
  ];

  return (
    <section className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} grid gap-12 lg:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <SectionHead
            kicker="Simple ordering process"
            title="From Enquiry to Your New Store Display"
            intro="Get started with your display rack requirement through a simple, step-by-step process."
          />
          <ol className="m-0 flex list-none flex-col gap-4 p-0">
            {steps.map(([title, description], index) => (
              <li key={title} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#202A35] font-bold text-white">{index + 1}</span>
                <span>
                  <strong className="block text-[#202A35]">{title}</strong>
                  <span className="mt-1 block text-sm leading-6 text-gray-500">{description}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHead
            kicker="Before you buy"
            title="Planning the Right Display Rack for Your Shop"
            intro="Consider these important factors before selecting a display rack for your Noida business."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {tips.map(([title, description]) => (
              <article key={title} className={`${card} p-4`}>
                <h3 className={h3}>{title}</h3>
                <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5D. DISPLAY RACK ENQUIRY CTA
------------------------------------------------------------------- */
export function DisplayRackEnquiryCta({ data = siteData }) {
  return (
    <section className="bg-[#202A35]">
      <div className={`${wrap} flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center sm:py-14`}>
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-orange-300">Arya Insulation Pvt. Ltd.</p>
          <h2 className="m-0 font-['Outfit',sans-serif] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Looking for a Display Rack in Noida?
          </h2>
          <p className="mb-0 mt-3 max-w-2xl text-[15px] leading-7 text-gray-300">
            Explore display rack solutions for retail shops, supermarkets, grocery stores and showrooms.
            Contact our team to discuss your requirements and request a quotation.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Cta href="#noida-quote" size="lg">Get a Free Quote</Cta>
          <Cta href={data.phoneHref} variant="outline" size="lg" className="border-white text-[#202A35]">Call Us</Cta>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5. MATERIALS TABLE
------------------------------------------------------------------- */
const materials = [
  ["Powder coated MS steel", "Clean, any colour", "High", "Most shops, groceries, hardware", "₹"],
  ["Steel frame, wood-laminate shelves", "Warm, premium", "High", "Boutiques, gourmet food, home décor", "₹₹"],
  ["Steel frame, toughened glass shelves", "Light, see-through", "Medium", "Cosmetics, gifts, electronics", "₹₹"],
  ["Stainless steel (SS 304)", "Bright metal, rust-proof", "High", "Bakeries, sweet shops, food areas", "₹₹₹"],
  ["Wire mesh or chrome wire", "Open, airy", "Medium", "Fruit, vegetables, loose items", "₹"],
  ["Acrylic", "Glossy, clear", "Low to medium", "Counter-top stands, jewellery, small items", "₹₹"],
];

export function MaterialsTable({ rows = materials }) {
  return (
    <section id="noida-materials" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          title="Display Rack Materials and Options"
          intro="Most display racks have a powder coated steel frame. The shelves 
          and finish change how they look and what they can carry."
        />
        <div className={tableWrap}>
          <table className="w-full min-w-[760px] border-collapse text-[15px]">
            <thead>
              <tr className={thead}>
                <th scope="col" className={th}>Material</th>
                <th scope="col" className={th}>Look</th>
                <th scope="col" className={th}>Strength</th>
                <th scope="col" className={th}>Best for</th>
                <th scope="col" className={`${th} text-right`}>Cost</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([material, look, strength, bestFor, cost]) => (
                <tr key={material} className={row}>
                  <td className={`${td} font-semibold text-[#202A35]`}>{material}</td>
                  <td className={`${td} text-gray-500`}>{look}</td>
                  <td className={td}>{strength}</td>
                  <td className={`${td} text-gray-500`}>{bestFor}</td>
                  <td className={`${td} text-right font-bold text-[#202A35]`}>{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   6. SIZES TABLE + TIP
------------------------------------------------------------------- */
const sizes = [
  ["Wall display rack", "6 or 7 ft", "3 or 4 ft", "12–18 in", "5–6"],
  ["Double sided gondola", "4.5 or 5 ft", "3 or 4 ft", "24–36 in overall", "4 per side"],
  ["Counter-top display rack", "1.5–2 ft", "1.5–2 ft", "9–12 in", "3 tiers"],
  ["Glass-shelf display unit", "6 ft", "3 ft", "15 in", "5"],
  ["Wire basket rack", "4–5 ft", "2–3 ft", "18 in", "3–4 baskets"],
  ["Heavy-duty display rack", "7 ft", "4 ft", "18–24 in", "5"],
];

export function SizesTable({ rows = sizes }) {
  return (
    <section id="noida-sizes" className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          title="Standard Display Rack Sizes"
          intro="These sizes fit most Noida shops and are the quickest for us to make. Any other size is made to order."
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={tableWrap}>
            <table className="w-full min-w-[680px] border-collapse text-[15px]">
              <thead>
                <tr className={thead}>
                  {["Display rack", "Height", "Width", "Depth", "Shelves"].map((h) => (
                    <th key={h} scope="col" className={th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]} className={row}>
                    {r.map((cell, i) => (
                      <td key={i} className={i === 0 ? `${td} font-semibold text-[#202A35]` : td}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-[#F8F8F8] p-5">
            <img
              src="/ms-supermarket-display-rack-500x500.webp"
              alt="Standard supermarket display rack for Noida stores"
              className="h-full max-h-[340px] w-full object-contain"
            />
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-xl border border-gray-200 border-l-4 border-l-[#202A35] bg-white px-5 py-4 shadow-[0_6px_18px_rgba(11,34,83,0.06)]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#202A35]">
            <Icon size={20} stroke="#ffffff" width={2}>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5" />
              <path d="M12 16h.01" />
            </Icon>
          </span>
          <p className="m-0 text-[15px] text-gray-700">
            <strong className="text-[#202A35]">Tip:</strong> before choosing 7 ft racks, measure the
            clear height under beams, fans and AC ducts. Many older Noida shops have less room than
            the ceiling suggests.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   7. QUALITY CHECKS (diagram + six numbered checks)
------------------------------------------------------------------- */
const checks = (d) => [
  ["Upright thickness", "Ask for it in mm, in writing. Thin uprights twist once the rack is loaded."],
  ["Shelf load rating", `A shelf should carry ${d.shelfLoad} without dipping in the middle.`],
  ["Powder coat", "Look for an even coat with no bare edges, and ask how the steel is treated first."],
  ["Joints", "Bolted joints should be tight, and welds smooth and fully coated."],
  ["Levelling feet", "Adjustable feet keep racks straight on uneven shop floors."],
  ["Shelf edges", "Edges should be folded or rolled, never sharp enough to cut hands or packs."],
];

const pins = [
  { n: 1, line: [52, 45, 82, 45], cx: 40, cy: 45 },
  { n: 2, line: [150, 104, 150, 118], cx: 150, cy: 92 },
  { n: 3, line: [218, 145, 248, 145], cx: 260, cy: 145 },
  { n: 4, line: [52, 170, 82, 170], cx: 40, cy: 170 },
  { n: 5, line: [52, 280, 76, 280], cx: 40, cy: 280 },
  { n: 6, line: [200, 222, 250, 244], cx: 260, cy: 248 },
];

function RackDiagram() {
  return (
    <div
      className={`${card} min-w-0 flex-[1_1_340px]`}
      role="img"
      aria-label="Diagram of a display rack with six numbered points: uprights, shelf centre, powder coat, joints, levelling feet and shelf edges"
    >
      <ShelfLip />
      <svg viewBox="0 0 300 300" aria-hidden="true" className="block h-auto w-full p-[22px]">
        <rect x="84" y="20" width="132" height="252" fill="#eff6ff" />
        <line x1="84" y1="20" x2="84" y2="276" stroke="#202A35" strokeWidth="6" />
        <line x1="216" y1="20" x2="216" y2="276" stroke="#202A35" strokeWidth="6" />
        {[70, 120, 170, 220].map((y) => (
          <line key={y} x1="84" y1={y} x2="216" y2={y} stroke="#F97316" strokeWidth="5" />
        ))}
        <rect x="76" y="276" width="16" height="8" fill="#6b7280" />
        <rect x="208" y="276" width="16" height="8" fill="#6b7280" />
        {pins.map(({ n, line, cx, cy }) => (
          <g key={n}>
            <line x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} stroke="#202A35" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="12" fill="#202A35" />
            <text x={cx} y={cy + 4} textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="12" fontWeight="700" fill="#ffffff">
              {n}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function QualityChecks({ data = siteData }) {
  return (
    <section id="noida-quality" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          title="6 Checks Before You Buy a Display Rack in Noida"
          intro="Two racks can look the same in a photo and last very different lengths of time. Use these checks on any quote, including ours."
        />
        <div className="flex flex-wrap items-center gap-8">
          <RackDiagram />
          <ol className="m-0 grid min-w-0 flex-[1.4_1_480px] list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3.5 p-0">
            {checks(data).map(([title, text], i) => (
              <li key={title} className="flex gap-3.5 rounded-xl border border-gray-200 bg-white p-4">
                <span className="flex h-8 w-9 shrink-0 -skew-x-12 items-center justify-center bg-[#202A35]">
                  <span className="inline-block skew-x-12 font-['Outfit',sans-serif] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold text-[#202A35]">{title}</span>
                  <span className="text-[14.5px] text-gray-500">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   8. PRICE LIST
------------------------------------------------------------------- */
const prices = [
  ["Wall rack", "6 ft × 3 ft", "₹4,000"],
  ["Wall mounted rack", "7 ft × 4 ft", "₹2,500"],
  ["Center gondola rack", "5 ft × 3 ft", "₹6,500"],
  ["Single-side display rack", "6 ft × 2 ft", "₹4,500"],
  ["Cosmetic display rack", "6 ft × 2 ft", "₹5,500"],
  ["Corner display rack", "6 ft × 2 ft", "₹5,000"],
  ["Heavy-duty rack", "7 ft × 4 ft", "₹13,800"],
];

export function PriceList({ data = siteData, rows = prices }) {
  return (
    <section id="noida-prices" className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-wrap items-start gap-10`}>
        <div className="flex min-w-0 flex-[1_1_360px] flex-col items-start gap-4 border-l-4 border-l-[#202A35] pl-6">
          <h2 className={h2}>Display Rack Price in Noida</h2>
          <p className={lead}>
            Starting prices for standard sizes, {data.gstTerms} GST. Delivery and installation in
            Noida are {data.installTerms}.
          </p>
          <p className="m-0 text-[15px] text-gray-700">
            Buying racks for your Noida shop or as a dealer? Ask for our bulk price.
          </p>
          <Cta href="#noida-quote" size="lg">Get the Exact Price</Cta>
        </div>
        <div className={`${tableWrap} min-w-0 flex-[1.4_1_520px]`}>
          <table className="w-full min-w-[480px] max-md:min-w-[640px] border-collapse text-[15px]">
            <thead>
              <tr className={thead}>
                <th scope="col" className={th}>Display rack</th>
                <th scope="col" className={th}>Size</th>
                <th scope="col" className={`${th} text-right`}>Noida price from</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, size, price]) => (
                <tr key={name} className={row}>
                  <td className={`${td} font-semibold text-[#202A35]`}>{name}</td>
                  <td className={td}>{size}</td>
                  <td className={`${td} text-right font-bold text-[#202A35]`}>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   9. DELIVERY AREAS
------------------------------------------------------------------- */
const areas = [
  { name: "Central Noida", places: "Sector 18, Sector 27, Sector 29, Sector 37", days: "On confirmation" },
  { name: "North & West Noida", places: "Sector 58, Sector 59, Sector 60, Sector 62, Sector 63, Sector 65", days: "On confirmation" },
  { name: "South Noida", places: "Sector 44, Sector 45, Sector 46, Sector 50", days: "On confirmation" },
  { name: "East Noida", places: "Sector 12, Sector 15, Sector 16, Sector 22", days: "On confirmation" },
  { name: "Greater Noida", places: "Alpha, Beta, Gamma, Delta, Knowledge Park", days: "On confirmation" },
];

export function DeliveryAreas({ items = areas }) {
  return (
    <section id="noida-areas" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          kicker="Delivery across Noida"
          title="Display Rack Supplier & Delivery Across Noida"
          intro="From central Noida markets to commercial and retail areas across Greater Noida. Delivery is confirmed according to the order location."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((a) => (
            <div key={a.name} className={card}>
              <ShelfLip />
              <div className="flex flex-col gap-2.5 p-5">
                <h3 className={h3}>{a.name}</h3>
                <p className="m-0 text-[14.5px] text-gray-500">
                  {a.places}
                </p>
                <span className="text-[13.5px] font-semibold text-[#F97316]">
                  Delivery: {a.days}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   10. PROJECTS
------------------------------------------------------------------- */
const projects = [
  { type: "Supermarket", title: "Gondola Supermarket Racks", detail: "Double-sided gondola shelving for organised aisle displays", image: "/product/Bright White Gondola Shelf Studio Shot.webp" },
  { type: "Grocery", title: "Wall & Perforated-Panel Racks", detail: "Single-sided wall racks with perforated back panels", image: "/product/Perforated Pegboard Wall Panel.webp" },
  { type: "Bulk supply", title: "Heavy-Duty Display Racks", detail: "Custom rack sizes and bulk pricing for retail and dealer requirements", image: "/product/Heavy Duty Supermarket Storage Rack.webp" },
];

export function Projects({ items = projects }) {
  return (
    <section id="noida-projects" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead kicker="Noida projects" title="Display Rack Projects & Solutions in Noida" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[18px]">
          {items.map((p) => (
            <article key={p.title} className={card}>
              <div className="relative flex aspect-[16/10] items-center justify-center bg-gray-100 text-sm text-gray-500">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="block h-full w-full object-cover" />
                ) : (
                  p.photoLabel
                )}
                <span className="absolute bottom-3 left-0 -skew-x-12 bg-[#202A35] py-1 pl-6 pr-4">
                  <span className="inline-block skew-x-12 text-[13px] font-bold text-white">{p.type}</span>
                </span>
              </div>
              <div className="flex flex-col gap-1.5 border-t-4 border-t-[#F97316] p-[18px]">
                <h3 className={`${h3} text-[17px]`}>{p.title}</h3>
                <span className="text-[14.5px] text-gray-500">{p.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   11. REVIEWS
------------------------------------------------------------------- */
const reviews = [
  { quote: "Arya Insulation made our supermarket setup simple and hassle-free. Their team helped us plan the complete rack layout, suggested suitable display racks and completed the installation professionally.", by: "Supermarket owner · Customer feedback" },
  { quote: "We wanted a better storage and display arrangement for our retail shop. Arya Insulation provided a practical solution with quality racks and professional fitting.", by: "Retail store owner · Arya Insulation customer" },
];

export function Reviews({ data = siteData, items = reviews }) {
  return (
    <section className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-wrap items-stretch gap-8`}>
        <div className="flex min-w-0 flex-[1_1_280px] flex-col justify-center gap-4">
          <h2 className={`${h2} text-[clamp(26px,2.8vw,36px)]`}>What Noida Customers Say</h2>
          <div className="flex items-center gap-4">
            <span className="inline-block -skew-x-12 bg-[#202A35] px-5 py-2">
              <span className="inline-block skew-x-12 font-['Outfit',sans-serif] text-lg font-bold leading-none text-white">
                GOOGLE
              </span>
            </span>
            <span className="text-sm text-gray-500">View Arya Insulation on Google</span>
          </div>
          <a href={data.googleReviewsLink} className={`w-fit text-[15px] font-semibold text-[#F97316] underline underline-offset-4 hover:text-[#202A35] ${focus}`}>
            Read all reviews on Google
          </a>
        </div>
        <div className="grid min-w-0 flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          {items.map((r, i) => (
            <figure key={i} className={`${card} m-0 flex flex-col gap-3 p-5`}>
              <span aria-hidden="true" className="font-['Outfit',sans-serif] text-5xl font-bold leading-none text-[#F97316]">
                “
              </span>
              <blockquote className="m-0 text-[15px] text-gray-700">{r.quote}</blockquote>
              <figcaption className="text-sm font-semibold text-[#202A35]">{r.by}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   12. FAQS
------------------------------------------------------------------- */
const faqs = (d) => [
  ["What is the price of a display rack in Noida?", "Published starting prices include ₹4,000 for a 6 ft × 3 ft wall rack and ₹6,500 for a 5 ft × 3 ft center rack. Glass, wood-laminate, stainless steel and custom sizes require a separate quote."],
  ["Which display rack material is the strongest?", `Powder coated MS steel with ${d.uprightThickness} uprights suits most shops. For paint tins, oil and other heavy stock, choose our heavy-duty display rack with thicker shelves.`],
  ["What is the standard size of a display rack?", "Wall display racks are commonly planned around the available shop space, product dimensions and required shelf capacity. Confirm final dimensions with our team before ordering."],
  ["Do you sell display racks in bulk to dealers?", "Yes. Distributors and dealers can ask for bulk pricing and delivery across Noida and nearby NCR areas."],
  ["Can I see a sample before a bulk order?", `Yes. We can make one sample rack for you to check, or you can see our standard racks at our factory at ${d.factoryLocation}.`],
  ["Do you give a GST invoice?", "Yes, every order comes with a GST invoice."],
  ["What is the contact number for Noida enquiries?", `Call or WhatsApp ${d.phone} for Noida display rack enquiries, ${d.hours}.`],
];

export function Faqs({ data = siteData }) {
  return (
    <section id="noida-faqs" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex w-full flex-col gap-8`}>
        <h2 className={`${h2} text-center`}>Display Rack in Noida: FAQs</h2>
        <div className="flex flex-col gap-3">
          {faqs(data).map(([q, a], i) => (
            <details
              key={q}
              className="group rounded-xl border border-gray-200 border-l-4 border-l-[#F97316] bg-white px-5 py-4 open:border-l-[#202A35] open:bg-gray-50"
              open={i === 0}
            >
              <summary
                className={`flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <h3 className={`${h3} max-md:text-[15px] max-md:leading-[1.4]`}>{q}</h3>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 -skew-x-12 items-center justify-center bg-[#202A35]">
                  <span className="inline-block skew-x-12 text-xl font-bold leading-none text-white transition-transform group-open:rotate-45 motion-reduce:transition-none">
                    +
                  </span>
                </span>
              </summary>
              <p className="m-0 mt-2.5 text-gray-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   13. FINAL CTA (contact card + nearby cities)
------------------------------------------------------------------- */
export function FinalCta({ data = siteData, cities = nearbyCities }) {
  const details = [
    ["Address", data.address],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Hours", data.hours],
  ];
  return (
    <section className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-12`}>
        <div className="flex flex-wrap items-start gap-10">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <h2 className={`${h2} text-[clamp(28px,3.2vw,42px)]`}>
              Looking for Display Racks in Noida? Get a Quote
            </h2>
            <p className={lead}>
              Send us the size, material and quantity, or book a free site visit. You'll get a
              written quote with steel thickness and load rating within {data.quoteTime}.
            </p>
            <div className="flex flex-wrap gap-3">
              <Cta href="#noida-quote" size="lg">Get My Quote</Cta>
              <Cta href={data.phoneHref} variant="outline" size="lg">Call {data.phone}</Cta>
            </div>
          </div>
          <div className={`${card} min-w-0 flex-[1_1_360px] shadow-[0_16px_36px_rgba(11,34,83,0.1)]`}>
            <div className="bg-[#202A35] px-[26px] py-4">
              <h3 className="m-0 font-['Outfit',sans-serif] text-[19px] font-semibold text-white">
                {data.company}
              </h3>
            </div>
            <ShelfLip />
            <div className="flex flex-col gap-3.5 p-[26px]">
              <dl className="m-0 flex flex-col gap-2.5 text-[15px]">
                {details.map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-[104px] shrink-0 font-semibold text-gray-500">{k}</dt>
                    <dd className="m-0">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex h-[130px] items-center justify-center overflow-hidden rounded-lg border border-dashed border-gray-300 bg-gray-100 text-sm text-gray-500">
                {data.mapEmbedUrl ? (
                  <iframe src={data.mapEmbedUrl} title="Map" loading="lazy" className="h-full w-full border-0" />
                ) : (
                  "Google Map embed"
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className={`${h3} text-[22px]`}>Display Racks in Nearby Areas</h2>
          <div className="flex flex-wrap gap-3">
            {cities.map((c) => (
              <Cta key={c.name} href={c.href} variant="outline">
                {c.name}
              </Cta>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   14. FIND US (contact-us page location section)
------------------------------------------------------------------- */
export function FindUs({ data = siteData }) {
  const placeQuery = encodeURIComponent(
    "Arya Industry Supermarket Rack, Slotted Angle Rack and Shopping Trolley Manufacturer, Nangli Sakrawati, New Delhi 110043"
  );
  const mapSrc = `https://www.google.com/maps?q=${placeQuery}&z=15&hl=en&output=embed`;
  const mapViewUrl = `https://www.google.com/maps/search/?api=1&query=${placeQuery}`;
  const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${placeQuery}`;

  return (
    <section className="bg-[#F5F6F3] px-4 py-14 sm:px-10 sm:py-8 
    lg:px-16 lg:py-14">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
              Find Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              Let&apos;s Connect <span className="text-[#F97316]">In Person.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            Connect with Arya Industry to discuss your retail display rack requirements
            and explore our solutions.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl lg:grid-cols-[1fr_360px]">
          <div className="relative h-[350px] sm:h-[480px]">
            <iframe
              title="Arya Industry Google Map Location"
              src={mapSrc}
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col justify-center bg-[#071D49] p-6 text-white sm:p-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F97316]">
              <Building2 size={27} />
            </div>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Arya Industry
            </p>
            <h3 className="mt-3 text-2xl font-extrabold !text-white sm:text-3xl">
              Your Display Rack Partner for Noida.
            </h3>
            <p className="mt-5 text-sm leading-8 !text-white">
              Ground Floor Plot AT Kh No-13, 18/1 And 8 G,
              Near Coca-Cola Factory, Najafgarh,
              South West Delhi - 110043.
            </p>
            <div className="my-8 h-px bg-white/15" />
            <a
              href={data.phoneHref}
              className="flex items-center gap-3 text-sm font-semibold transition hover:text-orange-400"
            >
              <Phone size={20} className="shrink-0 text-[#F97316]" />
              {data.phone}
            </a>
            <a
              href={`mailto:${data.email}`}
              className="mt-6 flex items-center gap-3 break-all text-sm font-semibold transition hover:text-orange-400"
            >
              <Mail size={20} className="shrink-0 text-[#F97316]" />
              {data.email}
            </a>
            <a
              href={mapViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center gap-3 text-sm font-semibold transition hover:text-orange-400"
            >
              <MapPin size={20} className="shrink-0 text-[#F97316]" />
              View on Google Maps
            </a>
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#F97316] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#E4560A]"
            >
              <MapPin size={19} />
              Get Directions
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   15. FLOATING CALL + WHATSAPP BUTTONS
------------------------------------------------------------------- */
export function SiteFooter({ data = siteData }) {
  return (
    <footer className="bg-[#202A35] text-white">
      <div className={`${wrap} grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <div className="text-2xl font-bold">{data.brand}</div>
          <p className="mt-2 max-w-xs text-sm leading-6 text-gray-300">{data.brandTagline}. Manufacturers of high-quality display racks and shop fixtures for retail businesses.</p>
        </div>
        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            {navLinks.map((link) => <li key={link.href}><a className="hover:text-orange-300" href={link.href}>{link.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Service Locations</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            {["Delhi","Gurugram","Noida","Faridabad","Ghaziabad"].map((city) => <li key={city}>{city}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Contact Us</h3>
          <div className="mt-3 space-y-2 break-words text-sm text-gray-300">
            <p>{data.phone}</p><p>{data.email}</p><p>{data.hours}</p><p>{data.address}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className={`${wrap} flex flex-col gap-2 py-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between`}>
          <span>© {new Date().getFullYear()} {data.company}. All rights reserved.</span>
          <span>Privacy Policy&nbsp; | &nbsp;Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton({ data = siteData }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 max-md:bottom-3 max-md:right-3">
      <a
        href={data.phoneHref}
        aria-label={`Call ${data.phone}`}
        className={`flex h-12 w-12 items-center justify-center rounded-full bg-[#F97316] shadow-[0_8px_24px_rgba(11,34,83,0.25)] transition-colors hover:bg-[#202A35] motion-reduce:transition-none ${focus}`}
      >
        <Icon stroke="#ffffff" width={2.2}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </Icon>
      </a>
      <a
        href={data.whatsappHref}
        aria-label="Chat with us on WhatsApp"
        className={`inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#202A35] px-5 text-[15px] font-bold text-white no-underline max-[420px]:min-h-[46px] max-[420px]:px-[14px] max-[420px]:text-[13px] shadow-[0_8px_24px_rgba(11,34,83,0.3)] ring-2 ring-[#F97316] transition-colors hover:bg-[#F97316] hover:text-white motion-reduce:transition-none ${focus}`}
      >
        <Icon stroke="#ffffff">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-5A8 8 0 1 1 21 12z" />
        </Icon>
        WhatsApp us
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------
   PAGE – assembles every component
   (Footer, calculator, Why Choose Us and stats strip are left out.)
------------------------------------------------------------------- */
export default function NoidaPage({ data = siteData, onQuoteSubmit }) {
  const handleQuoteSubmit = async (formData) => {
    if (onQuoteSubmit) {
      await onQuoteSubmit(formData);
      return;
    }
    try {
      await sendInquiry({
        name: formData.name,
        phone: formData.phone,
        email: "",
        place: formData.area,
        product: formData.rackType,
        message: `Noida display rack enquiry. Quantity: ${formData.quantity || "Not specified"}. Area: ${formData.area || "Not specified"}.`,
      });
      openInquiryWhatsApp({
        name: formData.name,
        email: "",
        phone: formData.phone,
        product: formData.rackType,
        message: `Quantity: ${formData.quantity || "Not specified"}. Area: ${formData.area || "Not specified"}.`,
      });
    } catch (error) {
      console.error("Noida display rack enquiry submission failed:", error);
      window.location.href = data.whatsappHref;
    }
  };

  return (
    <div className="noida-page w-full overflow-x-clip bg-white font-['Inter',system-ui,sans-serif] text-base leading-relaxed text-gray-900 [&_img]:max-w-full [&_svg]:max-w-full [&_iframe]:max-w-full [&_table]:whitespace-normal [&_a]:[-webkit-tap-highlight-color:transparent] [&_button]:[-webkit-tap-highlight-color:transparent] [&_section]:scroll-mt-4 [&_.overflow-x-auto]:max-w-full">
<Hero data={data} onSubmit={handleQuoteSubmit} />
      <Products />
      <DisplayRackLayouts />
      <NoidaTrustStrip />
      <DisplayRackManufacturerIntro />
      <Projects />
      <DisplayRackBenefits />
      <Price />
      <MaterialsTable />
      <QualityChecks data={data} />
      {/* <SizesTable /> */}
      <DeliveryAreas />
      <DisplayRackBuyingGuide />
      <DisplayRackEnquiryCta data={data} />
      <Faqs data={data} />
      <Form />
      {/* <FinalCta data={data} /> */}
      <FindUs data={data} />
      {/* <SiteFooter data={data} />
      <WhatsAppButton data={data} /> */}
    </div>
  );
}

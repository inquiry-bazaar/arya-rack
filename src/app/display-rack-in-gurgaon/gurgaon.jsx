
"use client";

import Link from "next/link";
import ContactInquiryForm from "@/components/ContactInquiryForm";
import Price from "@/components/Price";
import Products from "@/components/Products";
import { ArrowUpRight, MapPin } from "lucide-react";

/* ------------------------------------------------------------------
   GURGAON CITY PAGE
   React + Tailwind CSS
   Responsive: Mobile / Tablet / Desktop

   Palette:
   Deep Blue: #123047
   Accent:    #C46A24
   Background:#F7F4EF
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

  address:
    "Ground Floor, Plot AT Kh No-13. 18/1 & 8 G, Near Coca-Cola Factory, Najafgarh, South West Delhi - 110043",

  factoryLocation: "Najafgarh, South West Delhi",

  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d224146.35148607552!2d76.995778!3d28.621167!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM3JzE2LjIiTiA3NsKwNTknNDQuOCJF!5e0!3m2!1sen!2sus!4v1795259569576!5m2!1sen!2sus",

  rating: "Google",
  reviewCount: "business",
  customerCount: "Gurgaon",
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

/* ------------------------------------------------------------------
   SHARED STYLES
------------------------------------------------------------------- */

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46A24]";

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const sectionPad = "py-7 sm:py-9 lg:py-10";

const head = "font-['Manrope',sans-serif] text-[#123047]";

const h2 = `${head} m-0 text-[clamp(27px,3vw,40px)] font-bold leading-[1.15] tracking-tight`;

const h3 = `${head} m-0 text-lg font-semibold`;

const lead = "m-0 text-[16px] leading-7 text-gray-700";

const card =
  "overflow-hidden rounded-xl border border-gray-200 bg-white";

const tableWrap =
  "max-w-full overflow-x-auto rounded-xl border border-gray-200 border-b-4 border-b-[#C46A24] bg-white";

const thead = "bg-[#123047] text-left text-white";

const th = "px-4 py-3 text-sm font-semibold sm:px-[18px]";

const td = "px-4 py-3 text-sm sm:px-[18px] sm:py-[13px]";

const row =
  "border-t border-gray-200 even:bg-gray-50 hover:bg-gray-100";

const field = `min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 text-[15px] text-gray-900 focus:border-[#C46A24] ${focus}`;

/* ------------------------------------------------------------------
   SMALL REUSABLE COMPONENTS
------------------------------------------------------------------- */

const ShelfLip = ({ className = "", orange = false }) => (
  <div aria-hidden="true" className={`flex h-1.5 ${className}`}>
    <i
      className={`block w-1/3 ${
        orange ? "bg-orange-500" : "bg-[#123047]"
      }`}
    />
    <i className="block flex-1 bg-[#C46A24]" />
  </div>
);

function Cta({
  as: Tag = "a",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const look =
    variant === "primary"
      ? "border-[#C46A24] bg-[#C46A24] text-white hover:border-[#123047] hover:bg-[#123047] hover:!text-white"
      : "border-[#123047] bg-white text-[#123047] hover:bg-[#123047] hover:!text-white";

  const sz =
    size === "lg"
      ? "min-h-[50px] px-6 text-sm sm:min-h-[54px] sm:px-8 sm:text-base"
      : "min-h-10 px-5 text-sm";

  return (
    <Tag
      className={`inline-flex -skew-x-12 items-center justify-center 
        rounded-md border-2 font-bold no-underline transition-colors 
        motion-reduce:transition-none ${look} ${sz} ${focus} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center gap-2 skew-x-12">
        {children}
      </span>
    </Tag>
  );
}

const Icon = ({
  children,
  size = 20,
  stroke = "#C46A24",
  width = 2.4,
  className,
}) => (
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
  <div className="flex max-w-[820px] flex-col gap-3">
    {kicker && (
      <span className="inline-block w-fit -skew-x-12 bg-[#123047] px-3.5 py-1">
        <span className="inline-block skew-x-12 text-sm font-bold text-white">
          {kicker}
        </span>
      </span>
    )}

    <h2 className={h2}>{title}</h2>

    <span aria-hidden="true" className="flex gap-1.5">
      <i className="block h-1.5 w-16 -skew-x-12 bg-[#123047]" />
      <i className="block h-1.5 w-6 -skew-x-12 bg-[#C46A24]" />
    </span>

    {intro && <p className={lead}>{intro}</p>}
  </div>
);

/* ------------------------------------------------------------------
   TOP BAR
------------------------------------------------------------------- */

export function TopBar({ data = siteData }) {
  return (
    <div className="border-b border-gray-200 bg-white text-[13px] text-[#123047]">
      <div
        className={`${wrap} flex flex-wrap justify-between gap-x-6 gap-y-2 py-2`}
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span className="font-semibold">
            Gurgaon enquiries: {data.phone}
          </span>
          <span>{data.email}</span>
          <span>{data.hours}</span>
        </div>

        <span className="font-medium text-[#C46A24]">
          Display rack enquiries for Gurgaon &amp; nearby areas
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   HEADER
------------------------------------------------------------------- */

const navLinks = [
  { label: "Rack Options", href: "#gurgaon-display-racks" },
  { label: "Pricing", href: "#gurgaon-prices" },
  { label: "Quality Guide", href: "#gurgaon-quality" },
  { label: "FAQs", href: "#gurgaon-faqs" },
];

export function Header({ data = siteData }) {
  return (
    <header className="bg-white">
      <div
        className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 sm:py-4`}
      >
        <a
          href="/"
          className={`flex min-w-0 items-center gap-3 no-underline ${focus}`}
        >
          <span className="flex h-10 w-10 shrink-0 -skew-x-6 items-center justify-center rounded-lg bg-[#123047] ring-2 ring-[#C46A24] sm:h-11 sm:w-11">
            <Icon size={24} width={2} stroke="#ffffff">
              <path d="M5 3v18" />
              <path d="M19 3v18" />
              <path d="M5 8h14" />
              <path d="M5 13h14" />
              <path d="M5 18h14" />
            </Icon>
          </span>

          <span className="flex min-w-0 flex-col leading-[1.15]">
            <span
              className={`${head} truncate text-[18px] font-bold sm:text-[22px]`}
            >
              {data.brand}
            </span>
            <span className="text-[11px] font-medium text-gray-500 sm:text-[12.5px]">
              {data.brandTagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Main"
          className="order-3 flex w-full gap-x-5 overflow-x-auto pb-1 text-[14px] font-medium lg:order-none lg:w-auto lg:flex-wrap lg:overflow-visible"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative whitespace-nowrap py-2.5 text-[#123047] no-underline after:absolute after:bottom-1 after:left-0 after:h-[3px] after:w-0 after:-skew-x-12 after:bg-[#C46A24] after:transition-all hover:after:w-full ${focus}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:gap-3">
          <Cta
            href={data.phoneHref}
            variant="outline"
            className="flex-1 sm:flex-none"
          >
            Call {data.phone}
          </Cta>

          <Cta href="#gurgaon-quote" className="flex-1 sm:flex-none">
            Get Free Quote
          </Cta>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------
   BREADCRUMB
------------------------------------------------------------------- */

export function Breadcrumb() {
  const link = "text-gray-500 hover:text-[#123047]";

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-y border-gray-200 bg-white"
    >
      <ol
        className={`${wrap} m-0 flex list-none flex-wrap gap-2 py-2.5 text-[13px] text-gray-500`}
      >
        <li>
          <a href="/" className={link}>
            Home
          </a>
        </li>
        <li aria-hidden="true" className="text-gray-400">
          /
        </li>
        <li>
          <a href="/display-racks/" className={link}>
            Display Racks
          </a>
        </li>
        <li aria-hidden="true" className="text-gray-400">
          /
        </li>
        <li aria-current="page" className="font-semibold text-[#123047]">
          Gurgaon
        </li>
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------
   HERO + QUOTE FORM
------------------------------------------------------------------- */

const heroPoints = () => [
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
  <div className="flex min-w-0 flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-semibold text-gray-700">
      {label}
    </label>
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
      <div className="relative overflow-hidden bg-[#C46A24] px-4 py-4 text-white sm:px-5">
        <span
          aria-hidden="true"
          className="absolute -right-5 top-0 h-full w-20 -skew-x-12 bg-[#C46A24]"
        />
        <span
          aria-hidden="true"
          className="absolute right-12 top-0 h-full w-3 -skew-x-12 bg-white/30"
        />

        <h2 className="relative m-0 font-['Manrope',sans-serif] text-[20px] font-bold sm:text-[22px]">
          Get a Display Rack Quote
        </h2>
      </div>

      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <Field
          id="d-name"
          name="name"
          label="Name"
          type="text"
          autoComplete="name"
          required
        />

        <Field
          id="d-phone"
          name="phone"
          label="Mobile / WhatsApp number"
          type="tel"
          autoComplete="tel"
          required
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field
            id="d-area"
            name="area"
            label="Area in Gurgaon"
            type="text"
          />

          <Field
            id="d-qty"
            name="quantity"
            label="Quantity"
            type="text"
            inputMode="numeric"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="d-type"
            className="text-sm font-semibold text-gray-700"
          >
            Rack type
          </label>

          <select id="d-type" name="rackType" className={field}>
            {rackTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <Cta
          as="button"
          type="submit"
          size="lg"
          className="mt-1 w-full text-[16px]"
        >
          Get My Quote
        </Cta>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------
   HERO RACK VISUAL
------------------------------------------------------------------- */

function HeroRackVisual({ image }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
      <div className="absolute inset-x-4 bottom-5 h-10 rounded-full bg-gray-400/20 blur-xl" />

      {image ? (
        <img
          src={image}
          alt="Display rack supplied by Arya Insulation"
          className="relative z-10 max-h-[300px] w-full object-contain drop-shadow-[0_22px_18px_rgba(0,0,0,0.14)] sm:max-h-[350px]"
        />
      ) : (
        <div className="relative z-10 w-full rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-xl">
          <svg
            viewBox="0 0 320 360"
            role="img"
            aria-label="Illustration of a retail display rack"
            className="h-auto w-full"
          >
            <defs>
              <linearGradient id="rackMetal" x1="0" x2="1">
                <stop offset="0" stopColor="#59616A" />
                <stop offset=".5" stopColor="#AEB4BA" />
                <stop offset="1" stopColor="#454D55" />
              </linearGradient>
            </defs>

            <ellipse
              cx="160"
              cy="329"
              rx="116"
              ry="13"
              fill="#D1D5DB"
              opacity=".65"
            />

            <path
              d="M70 35v278M250 35v278"
              stroke="url(#rackMetal)"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {[90, 150, 210, 270].map((y) => (
              <g key={y}>
                <path
                  d={`M57 ${y}h206l-14 13H71z`}
                  fill="#C46A24"
                />
                <path
                  d={`M71 ${y + 13}h178`}
                  stroke="#6B7280"
                  strokeWidth="5"
                />

                {[0, 1, 2, 3, 4].map((n) => (
                  <rect
                    key={n}
                    x={83 + n * 34}
                    y={y - 38}
                    width="23"
                    height="36"
                    rx="3"
                    fill={[
                      "#D6A15E",
                      "#8FA5A0",
                      "#D9C6A5",
                      "#B8A1A1",
                      "#C7B77A",
                    ][n]}
                    stroke="#8B9299"
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            ))}

            <path
              d="M57 313h206"
              stroke="#454D55"
              strokeWidth="10"
              strokeLinecap="round"
            />

            <path
              d="M82 313v12m156-12v12"
              stroke="#454D55"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>

          <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[.18em] text-gray-500">
            Retail display rack
          </p>
        </div>
      )}

      <span className="absolute -right-2 top-8 h-20 w-20 rounded-full bg-teal-100 blur-2xl" />
    </div>
  );
}

/* ------------------------------------------------------------------
   1. HERO SECTION
------------------------------------------------------------------- */

export function Hero({ data = siteData, onSubmit }) {
  return (
    <section
      id="gurgaon-quote"
      className="relative overflow-hidden bg-[#F8F3EC]"
    >
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-sky-100/80 blur-3xl" />

      <div
        className={`${wrap} relative grid gap-5 py-7 sm:py-9 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-8 lg:py-10`}
      >
        <div className="flex min-w-0 flex-col gap-5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-2 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#C46A24] sm:px-4 sm:text-xs">
            <MapPin size={15} />
            Display Rack Solutions · Gurgaon
          </div>

          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#C46A24] sm:text-sm">
              Designed around your store
            </p>

            <h1 className="m-0 font-['Manrope',sans-serif] text-[clamp(34px,5vw,66px)] font-extrabold leading-[1.04] tracking-tight text-[#123047]">
              Display Rack <span className="text-[#C46A24]">in Gurgaon</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">
              Set up a more organized retail space with display racks for
              shops, supermarkets, showrooms and commercial stores across
              Gurgaon. Explore practical shelving options in metal, glass,
              wire and laminate finishes.
            </p>
          </div>

          <div className="grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
            {heroPoints(data).map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white bg-white/85 p-3 shadow-sm"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#C46A24]">
                  <Icon size={15} stroke="currentColor" width={2.8}>
                    <path d="m5 12 4 4L19 6" />
                  </Icon>
                </span>

                <span className="text-sm font-semibold leading-5 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Cta href="#gurgaon-quote" size="lg ">
              Request a Quote <ArrowUpRight size={17} />
            </Cta>

            <Cta href={data.phoneHref} variant="outline" size="lg">
              Call {data.phone}
            </Cta>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-300/80 pt-4 text-center sm:max-w-lg sm:gap-3 sm:pt-5">
            <div>
              <b className="block font-['Manrope',sans-serif] text-lg font-extrabold text-[#123047] sm:text-xl">
                Custom
              </b>
              <span className="text-[11px] text-slate-500 sm:text-xs">
                Rack sizing
              </span>
            </div>

            <div>
              <b className="block font-['Manrope',sans-serif] text-lg font-extrabold text-[#123047] sm:text-xl">
                Multiple
              </b>
              <span className="text-[11px] text-slate-500 sm:text-xs">
                Rack styles
              </span>
            </div>

            <div>
              <b className="block font-['Manrope',sans-serif] text-lg font-extrabold text-[#123047] sm:text-xl">
                NCR
              </b>
              <span className="text-[11px] text-slate-500 sm:text-xs">
                Enquiry support
              </span>
            </div>
          </div>
        </div>

        <div className="grid min-w-0 gap-4">
        

          <div className="rounded-[20px] border border-white bg-white p-2 shadow-[0_18px_45px_rgba(18,48,71,.12)] sm:p-3">
            <ContactInquiryForm
              idPrefix="gurgaon-hero"
              place="Gurugram"
              variant="inline"
              onSubmit={onSubmit}
            />
          </div>
        </div>
      </div>

      <div className="h-1.5 bg-gradient-to-r from-[#123047] via-[#C46A24] to-[#123047]" />
    </section>
  );
}

/* ------------------------------------------------------------------
   2. GURGAON TRUST STRIP
------------------------------------------------------------------- */

export function GurgaonTrustStrip() {
  const items = [
    ["1500+", "Projects Completed"],
    ["GST", "Invoice Available"],
    ["15+", "Years of Experience"],
    ["150+", "Number of Employees"],
  ];

  return (
    <section
      className="relative overflow-hidden border-y border-gray-100 bg-gradient-to-br from-[#F0FDFA] via-white to-[#ECFDF5] py-5 sm:py-6"
      aria-label="Arya Industry Gurgaon rack highlights"
    >
      <div className={`${wrap} relative`}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {items.map(([value, label], index) => (
            <div
              key={label}
              className="group relative flex min-h-[120px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-teal-100/80 bg-white px-3 py-4 text-center shadow-[0_4px_20px_rgba(32,42,53,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_12px_30px_rgba(249,115,22,0.10)] sm:min-h-[140px]"
            >
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-7 -translate-y-7 rounded-full bg-orange-50 transition-transform duration-500 group-hover:scale-[2.5]" />

              <span className="relative mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#C46A24] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-[#C46A24] group-hover:text-white sm:mb-3 sm:h-11 sm:w-11">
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

              <b className="relative font-['Manrope',sans-serif] text-xl font-bold leading-none text-[#123047] sm:text-3xl">
                {value}
              </b>

              <span className="relative mt-2 text-[11px] font-medium leading-5 text-gray-500 sm:text-sm">
                {label}
              </span>

              <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-[#C46A24] transition-all duration-300 group-hover:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   3. MANUFACTURER INTRODUCTION
------------------------------------------------------------------- */

export function DisplayRackManufacturerIntro() {
  const benefits = [
    [
      "Durable Construction",
      "Practical rack solutions designed for regular retail and commercial use.",
    ],
    [
      "Space-Efficient Designs",
      "Make better use of available floor and wall space with suitable shelving.",
    ],
    [
      "Flexible Configurations",
      "Choose rack sizes, shelf arrangements and display styles for your products.",
    ],
    [
      "Multiple Applications",
      "Suitable for retail shops, supermarkets, grocery stores and showrooms.",
    ],
  ];

  return (
    <section id="gurgaon-display-racks" className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-5 sm:gap-6`}>
        <SectionHead
          kicker="Arya Insulation Pvt. Ltd."
          title="Display Rack Manufacturer in Gurgaon"
          intro="Arya Insulation Pvt. Ltd. offers display rack solutions for businesses in Gurgaon looking for functional, durable and space-efficient product display systems. From retail shops and grocery stores to supermarkets and showrooms, find display solutions suited to your products, store layout and business requirements."
        />

        <p className="max-w-4xl text-[15px] leading-7 text-gray-600">
          A well-planned display rack helps keep products organized, improves
          visibility and makes better use of available store space. Whether
          you are setting up a new outlet or upgrading an existing shop, our
          team can help you explore suitable display rack options and
          configurations.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([title, description]) => (
            <article key={title} className={`${card} p-4 sm:p-5`}>
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-[#C46A24]">
                <Icon size={21} stroke="currentColor">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </Icon>
              </span>

              <h3 className={h3}>{title}</h3>

              <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div>
          <Cta href="#gurgaon-quote" size="lg">
            Enquire About Display Racks
          </Cta>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   4. DISPLAY RACK BENEFITS
------------------------------------------------------------------- */

export function DisplayRackBenefits() {
  const items = [
    [
      "Better Product Visibility",
      "Arrange products clearly so customers can view and compare items easily.",
    ],
    [
      "Efficient Space Utilization",
      "Use floor and wall space effectively with suitable rack layouts.",
    ],
    [
      "Organized Shopping Experience",
      "Create clear product sections and make items easier to access.",
    ],
    [
      "Professional Store Appearance",
      "Give your shop a cleaner, more organized and welcoming presentation.",
    ],
  ];

  return (
    <section className="bg-[#F7F4EF]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-5 sm:gap-6`}>
        <SectionHead
          kicker="Upgrade your store"
          title="Why Choose the Right Display Rack for Your Shop?"
          intro="Old, damaged or poorly arranged racks can make a store look cluttered and reduce product visibility. The right display rack helps create an organized retail environment while making products easier for customers to find."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([title, description], index) => (
            <article key={title} className={`${card} p-4 sm:p-5`}>
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#123047] font-bold text-white">
                {index + 1}
              </span>

              <h3 className={h3}>{title}</h3>

              <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5. MATERIALS TABLE
------------------------------------------------------------------- */

const materials = [
  [
    "Powder coated MS steel",
    "Clean, any colour",
    "High",
    "Most shops, groceries, hardware",
   
  ],
  [
    "Steel frame, wood-laminate shelves",
    "Warm, premium",
    "High",
    "Boutiques, gourmet food, home décor",
   
  ],
  [
    "Steel frame, toughened glass shelves",
    "Light, see-through",
    "Medium",
    "Cosmetics, gifts, electronics",
   
  ],
  [
    "Stainless steel (SS 304)",
    "Bright metal, rust-proof",
    "High",
    "Bakeries, sweet shops, food areas",
   
  ],
  [
    "Wire mesh or chrome wire",
    "Open, airy",
    "Medium",
    "Fruit, vegetables, loose items",
   
  ],

];

export function MaterialsTable({ rows = materials }) {
  return (
    <section id="gurgaon-materials" className="bg-[#F7F4EF]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-5 sm:gap-6`}>
        <SectionHead
          title="Display Rack Materials and Options"
          intro="Most display racks have a powder coated steel frame. The shelves and finish change how they look and what they can carry."
        />

        <div className={tableWrap}>
          <table className="w-full min-w-[700px] border-collapse text-[15px]">
            <thead>
              <tr className={thead}>
                <th scope="col" className={th}>
                  Material
                </th>
                <th scope="col" className={th}>
                  Look
                </th>
                <th scope="col" className={th}>
                  Strength
                </th>
                <th scope="col" className={th}>
                  Best for
                </th>
                <th scope="col" className={`${th} text-right`}>
                  Cost
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map(([material, look, strength, bestFor, cost]) => (
                <tr key={material} className={row}>
                  <td className={`${td} font-semibold text-[#123047]`}>
                    {material}
                  </td>
                  <td className={`${td} text-gray-500`}>{look}</td>
                  <td className={td}>{strength}</td>
                  <td className={`${td} text-gray-500`}>{bestFor}</td>
                  <td className={`${td} text-right font-bold text-[#123047]`}>
                    {cost}
                  </td>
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
   6. QUALITY CHECKS
------------------------------------------------------------------- */

const checks = (data) => [
  [
    "Upright thickness",
    "Ask for it in mm, in writing. Thin uprights twist once the rack is loaded.",
  ],
  [
    "Shelf load rating",
    `A shelf should carry ${data.shelfLoad} without dipping in the middle.`,
  ],
  [
    "Powder coat",
    "Look for an even coat with no bare edges, and ask how the steel is treated first.",
  ],
  [
    "Joints",
    "Bolted joints should be tight, and welds smooth and fully coated.",
  ],
  [
    "Levelling feet",
    "Adjustable feet keep racks straight on uneven shop floors.",
  ],
  [
    "Shelf edges",
    "Edges should be folded or rolled, never sharp enough to cut hands or packs.",
  ],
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
      className={`${card} min-w-0 flex-[1_1_300px]`}
      role="img"
      aria-label="Diagram of a display rack with six numbered quality check points"
    >
      <ShelfLip />

      <svg
        viewBox="0 0 300 300"
        aria-hidden="true"
        className="block h-auto w-full p-4 sm:p-[22px]"
      >
        <rect x="84" y="20" width="132" height="252" fill="#eff6ff" />

        <line
          x1="84"
          y1="20"
          x2="84"
          y2="276"
          stroke="#123047"
          strokeWidth="6"
        />

        <line
          x1="216"
          y1="20"
          x2="216"
          y2="276"
          stroke="#123047"
          strokeWidth="6"
        />

        {[70, 120, 170, 220].map((y) => (
          <line
            key={y}
            x1="84"
            y1={y}
            x2="216"
            y2={y}
            stroke="#C46A24"
            strokeWidth="5"
          />
        ))}

        <rect x="76" y="276" width="16" height="8" fill="#6b7280" />
        <rect x="208" y="276" width="16" height="8" fill="#6b7280" />

        {pins.map(({ n, line, cx, cy }) => (
          <g key={n}>
            <line
              x1={line[0]}
              y1={line[1]}
              x2={line[2]}
              y2={line[3]}
              stroke="#123047"
              strokeWidth="1.5"
            />

            <circle cx={cx} cy={cy} r="12" fill="#123047" />

            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              fontFamily="Outfit, sans-serif"
              fontSize="12"
              fontWeight="700"
              fill="#ffffff"
            >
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
    <section id="gurgaon-quality" className="bg-white">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-5 sm:gap-6`}>
        <SectionHead
          title="6 Checks Before You Buy a Display Rack in Gurgaon"
          intro="Two racks can look the same in a photo and last very different lengths of time. Use these checks on any quote, including ours."
        />

        <div className="flex flex-wrap items-center gap-5 sm:gap-8">
          <RackDiagram />

          <ol className="m-0 grid min-w-0 flex-[1.4_1_420px] list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
            {checks(data).map(([title, description], index) => (
              <li
                key={title}
                className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-8 w-9 shrink-0 -skew-x-12 items-center justify-center bg-[#123047]">
                  <span className="inline-block skew-x-12 font-['Manrope',sans-serif] font-bold text-white">
                    {index + 1}
                  </span>
                </span>

                <span className="flex min-w-0 flex-col gap-1">
                  <span className="font-semibold text-[#123047]">
                    {title}
                  </span>
                  <span className="text-sm leading-6 text-gray-500">
                    {description}
                  </span>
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
   7. DISPLAY RACK LAYOUTS
------------------------------------------------------------------- */

export function DisplayRackLayouts() {
  const layouts = [
    ["Single-Sided Display Rack", "Suitable for placing racks along store walls and creating organized product sections.", "/product/Single Sided Wall Gondola Rack.webp", "single-sided-wall-gondola-rack"],
    ["Double-Sided Display Rack", "A practical option for supermarkets and retail outlets that need product display on both sides.", "/product/Bright White Gondola Shelf Studio Shot.webp", "double-sided-gondola-supermarket-rack"],
    ["Wall-Mounted Display Rack", "Make use of vertical wall space while keeping the main floor area open.", "/product/Slatwall Display Panel.webp", "slatwall-display-panel"],
    ["Gondola Display Rack", "Create product aisles and clearly arranged shopping sections in retail stores.", "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", "corner-gondola-display-rack"],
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
          {layouts.map(([title, description, image, slug]) => (
            <Link
              key={title}
              href={`/${slug}`}
              className={`${card} group block text-inherit no-underline`}
            >
              {/* Image */}
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gray-50 p-4">

                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top Right Link Icon */}
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#202A35] shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F97316] group-hover:text-white">
                  <ArrowUpRight size={20} />
                </span>

              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className={h3}>{title}</h3>

                <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">
                  {description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   8. DISPLAY RACK BUYING GUIDE
------------------------------------------------------------------- */

export function DisplayRackBuyingGuide() {
  const steps = [
    [
      "Share Your Requirements",
      "Tell us about your business, required rack type and quantity.",
    ],
    [
      "Discuss Your Store Space",
      "Share your store dimensions and product display requirements.",
    ],
    [
      "Finalize the Rack Configuration",
      "Discuss suitable sizes, shelf arrangements, colours and finishes.",
    ],
    [
      "Confirm Your Order",
      "Finalize the specifications and coordinate the order and delivery process.",
    ],
  ];

  const tips = [
    [
      "Shop Dimensions",
      "Measure available floor and wall space before selecting rack sizes.",
    ],
    [
      "Product Type",
      "Consider product dimensions, weight and quantity before choosing shelves.",
    ],
    [
      "Rack Material",
      "Select a suitable material and finish for your retail or commercial use.",
    ],
    [
      "Shelf Configuration",
      "Choose shelf quantity, depth and arrangement according to your products.",
    ],
  ];

  return (
    <section className="bg-white">
      <div
        className={`${wrap} ${sectionPad} grid gap-6 lg:grid-cols-2 lg:gap-8`}
      >
        <div className="flex flex-col gap-5">
          <SectionHead
            kicker="Simple ordering process"
            title="From Enquiry to Your New Store Display"
            intro="Get started with your display rack requirement through a simple, step-by-step process."
          />

          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {steps.map(([title, description], index) => (
              <li
                key={title}
                className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3 sm:gap-4 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123047] font-bold text-white">
                  {index + 1}
                </span>

                <span>
                  <strong className="block text-[#123047]">{title}</strong>
                  <span className="mt-1 block text-sm leading-6 text-gray-500">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-5">
          <SectionHead
            kicker="Before you buy"
            title="Planning the Right Display Rack for Your Shop"
            intro="Consider these important factors before selecting a display rack for your Gurgaon business."
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tips.map(([title, description]) => (
              <article key={title} className={`${card} p-4`}>
                <h3 className={h3}>{title}</h3>
                <p className="mb-0 mt-2 text-sm leading-6 text-gray-500">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   9. PROJECTS
------------------------------------------------------------------- */

const projects = [
  {
    type: "Supermarket",
    title: "Gondola Supermarket Racks",
    detail:
      "Double-sided gondola shelving for organised aisle displays",
    image: "/product/Bright White Gondola Shelf Studio Shot.webp",
    slug: "double-sided-gondola-supermarket-rack",
  },
  {
    type: "Grocery",
    title: "Wall & Perforated-Panel Racks",
    detail:
      "Single-sided wall racks with perforated back panels",
    image: "/product/Perforated Pegboard Wall Panel.webp",
    slug: "perforated-back-panel-grocery-rack",
  },
  {
    type: "Bulk supply",
    title: "Heavy-Duty Display Racks",
    detail:
      "Custom rack sizes and bulk pricing for retail and dealer requirements",
    image: "/product/Heavy Duty Supermarket Storage Rack.webp",
    slug: "heavy-duty-supermarket-storage-rack",
  },
  {
    type: "Produce",
    title: "Fruit & Vegetable Display Racks",
    detail: "Tiered displays that keep fresh produce visible and easy to reach",
    image: "/product/Fruit & Vegetable Display Rack.webp",
    slug: "fruit-and-vegetable-display-rack",
  },
  {
    type: "Garment",
    title: "Garment & Clothing Racks",
    detail: "Flexible apparel displays for organized browsing",
    image: "/product/Four Way Garment Display Rack.webp",
    slug: "four-way-garment-display-rack",
  },
  {
    type: "Pharmacy",
    title: "Pharmacy Display Racks",
    detail: "Shelving layouts for clear product grouping and visibility",
    image: "/product/Pharmacy Gondola Display Rack.webp",
    slug: "pharmacy-gondola-display-rack",
  },
];

export function Projects({ items = projects }) {
  return (
    <section id="noida-projects" className="bg-[#F4F5F6]">
      <div className={`${wrap} ${sectionPad} flex flex-col gap-8`}>
        <SectionHead
          kicker="Noida projects"
          title="Display Rack Projects & Solutions in Noida"
        />

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[18px]">
          {items.slice(0, 3).map((p) => (
            <Link
              key={p.title}
              href={p.slug ? `/${p.slug}` : "/products"}
              className={`${card} group block text-inherit no-underline`}
            >
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gray-100 text-sm text-gray-500">

                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  p.photoLabel
                )}

                {/* Top Right Link Icon */}
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#202A35] shadow-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F97316] group-hover:text-white">
                  <ArrowUpRight size={20} />
                </span>

                {/* Project Type */}
                <span className="absolute bottom-3 left-0 -skew-x-12 bg-[#202A35] py-1 pl-6 pr-4">
                  <span className="inline-block skew-x-12 text-[13px] font-bold text-white">
                    {p.type}
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-1.5 border-t-4 border-t-[#F97316] p-[18px]">
                <h3 className={`${h3} text-[17px]`}>
                  {p.title}
                </h3>

                <span className="text-[14.5px] text-gray-500">
                  {p.detail}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   10. DISPLAY RACK ENQUIRY CTA
------------------------------------------------------------------- */


/* ------------------------------------------------------------------
   11. FAQS
------------------------------------------------------------------- */

const faqs = (data) => [
  [
    "What is the price of a display rack in Gurgaon?",
    "Published starting prices include ₹4,000 for a 6 ft × 3 ft wall rack and ₹6,500 for a 5 ft × 3 ft center rack. Glass, wood-laminate, stainless steel and custom sizes require a separate quote.",
  ],
  [
    "Which display rack material is the strongest?",
    `Powder coated MS steel with ${data.uprightThickness} uprights suits most shops. For paint tins, oil and other heavy stock, choose our heavy-duty display rack with thicker shelves.`,
  ],
  [
    "What is the standard size of a display rack?",
    "Wall display racks are commonly planned around the available shop space, product dimensions and required shelf capacity. Confirm final dimensions with our team before ordering.",
  ],
  [
    "Do you sell display racks in bulk to dealers?",
    "Yes. Distributors and dealers can ask for bulk pricing and delivery across Gurgaon and nearby NCR areas.",
  ],
  [
    "Can I see a sample before a bulk order?",
    `Yes. We can make one sample rack for you to check, or you can see our standard racks at our factory at ${data.factoryLocation}.`,
  ],
  [
    "Do you give a GST invoice?",
    "Yes, every order comes with a GST invoice.",
  ],
  [
    "What is the contact number for Gurgaon enquiries?",
    `Call or WhatsApp ${data.phone} for Gurgaon display rack enquiries, ${data.hours}.`,
  ],
];

export function Faqs({ data = siteData }) {
  return (
    <section id="gurgaon-faqs" className="bg-[#F7F4EF]">
      <div
        className={`${wrap} ${sectionPad} flex w-full flex-col gap-5 sm:gap-6`}
      >
        <h2 className={`${h2} text-center`}>
          Display Rack in Gurgaon: FAQs
        </h2>

        <div className="flex flex-col gap-3">
          {faqs(data).map(([question, answer], index) => (
            <details
              key={question}
              className="group rounded-xl border border-gray-200 border-l-4 border-l-[#C46A24] bg-white px-4 py-3 open:border-l-[#123047] open:bg-gray-50"
              open={index === 0}
            >
              <summary
                className={`flex min-h-10 cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <h3 className={`${h3} text-[15px] leading-[1.4] sm:text-base`}>
                  {question}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 -skew-x-12 items-center justify-center bg-[#123047]"
                >
                  <span className="inline-block skew-x-12 text-xl font-bold leading-none text-white transition-transform group-open:rotate-45 motion-reduce:transition-none">
                    +
                  </span>
                </span>
              </summary>

              <p className="m-0 mt-2.5 text-sm leading-7 text-gray-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   FOOTER
   Kept as an export, but not rendered in the 14-section page.
------------------------------------------------------------------- */

export function SiteFooter({ data = siteData }) {
  return (
    <footer className="bg-[#123047] text-white">
      <div
        className={`${wrap} grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}
      >
        <div>
          <div className="text-2xl font-bold">{data.brand}</div>
          <p className="mt-2 max-w-xs text-sm leading-6 text-gray-300">
            {data.brandTagline}. Manufacturers of high-quality display racks
            and shop fixtures for retail businesses.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="hover:text-orange-300"
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Service Locations</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            {["Delhi", "Gurgaon", "Faridabad", "Ghaziabad", "Manesar"].map(
              (city) => (
                <li key={city}>{city}</li>
              )
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Contact Us</h3>
          <div className="mt-3 space-y-2 break-words text-sm text-gray-300">
            <p>{data.phone}</p>
            <p>{data.email}</p>
            <p>{data.hours}</p>
            <p>{data.address}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div
          className={`${wrap} flex flex-col gap-2 py-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between`}
        >
          <span>
            © {new Date().getFullYear()} {data.company}. All rights reserved.
          </span>
          <span>Privacy Policy&nbsp; | &nbsp;Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------
   FLOATING CALL + WHATSAPP BUTTONS
   Kept as an export, but not rendered in the 14-section page.
------------------------------------------------------------------- */

export function WhatsAppButton({ data = siteData }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 max-md:bottom-3 max-md:right-3">
      <a
        href={data.phoneHref}
        aria-label={`Call ${data.phone}`}
        className={`flex h-12 w-12 items-center justify-center rounded-full bg-[#C46A24] shadow-[0_8px_24px_rgba(11,34,83,0.25)] transition-colors hover:bg-[#123047] ${focus}`}
      >
        <Icon stroke="#ffffff" width={2.2}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </Icon>
      </a>

      <a
        href={data.whatsappHref}
        aria-label="Chat with us on WhatsApp"
        className={`inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#123047] px-4 text-sm font-bold text-white no-underline shadow-[0_8px_24px_rgba(11,34,83,0.3)] ring-2 ring-[#C46A24] transition-colors hover:bg-[#C46A24] ${focus}`}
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
   FINAL PAGE ASSEMBLY
   Exactly 14 rendered sections – same order as Delhi.

   Footer and floating buttons are intentionally excluded.
------------------------------------------------------------------- */

export default function GurgaonPage({
  data = siteData,
  onQuoteSubmit,
}) {
  return (
    <div className="gurgaon-page w-full overflow-x-clip bg-white font-['Inter',system-ui,sans-serif] text-base leading-relaxed text-gray-900 [&_img]:max-w-full [&_svg]:max-w-full [&_iframe]:max-w-full [&_table]:whitespace-normal [&_a]:[-webkit-tap-highlight-color:transparent] [&_button]:[-webkit-tap-highlight-color:transparent] [&_section]:scroll-mt-4 [&_.overflow-x-auto]:max-w-full">

      {/* 1. Hero */}
      <Hero data={data} onSubmit={onQuoteSubmit} />

      {/* 2. Gurgaon Trust Strip */}
      <GurgaonTrustStrip />

      {/* 3. Products */}
      <Products />

      {/* 4. Manufacturer Introduction */}
      <DisplayRackManufacturerIntro />

      {/* 5. Display Rack Benefits */}
      <DisplayRackBenefits />

      {/* 6. Materials Table */}
      <MaterialsTable />

      {/* 7. Price */}
      <Price />

      {/* 8. Quality Checks */}
      <QualityChecks data={data} />

      {/* 9. Display Rack Layouts */}
      <DisplayRackLayouts />

      {/* 10. Buying Guide */}
      <DisplayRackBuyingGuide />

      {/* 11. Projects */}
      <Projects />

     

      {/* 13. FAQs */}
      <Faqs data={data} />


   

    </div>
  );
}

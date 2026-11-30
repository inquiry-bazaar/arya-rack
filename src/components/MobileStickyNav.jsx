
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  Contact,
  Package,
  Phone,
  X,
  ChevronUp,
  MessageCircle,
} from "lucide-react";

const categories = [
  {
    id: "01",
    name: "Supermarket & Grocery Display Racks",
    slug: "supermarket-grocery-display-racks",
  },
  {
    id: "02",
    name: "Fruit & Vegetable Display Racks",
    slug: "fruit-vegetable-display-racks",
  },
  {
    id: "03",
    name: "Garment & Clothing Display Racks",
    slug: "garment-clothing-display-racks",
  },
  {
    id: "04",
    name: "Footwear & Shoe Display Racks",
    slug: "footwear-shoe-display-racks",
  },
  {
    id: "05",
    name: "Pharmacy & Medical Store Racks",
    slug: "pharmacy-medical-store-racks",
  },
  {
    id: "06",
    name: "Mobile & Electronics Display Racks",
    slug: "mobile-electronics-display-racks",
  },
  {
    id: "07",
    name: "Cosmetic, Beauty & Accessories Display Racks",
    slug: "cosmetic-beauty-accessories-display-racks",
  },
  {
    id: "08",
    name: "Bakery, Snacks & Confectionery Display Racks",
    slug: "bakery-snacks-confectionery-display-racks",
  },
  {
    id: "09",
    name: "Hardware, Paint & Tool Display Racks",
    slug: "hardware-paint-tool-display-racks",
  },
  {
    id: "10",
    name: "Stationery, Book & Toy Display Racks",
    slug: "stationery-book-toy-display-racks",
  },
  {
    id: "11",
    name: "Wall Mounted & Slatwall Display Systems",
    slug: "wall-mounted-slatwall-display-systems",
  },
  {
    id: "12",
    name: "Promotional & Countertop Display Stands",
    slug: "promotional-countertop-display-stands",
  },
];

export default function MobileStickyNav({
  categoryBasePath = "/category",
  onCategorySelect,
}) {
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = productsOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [productsOpen]);

  const closePopup = () => setProductsOpen(false);

  return (
    <>
      {/* ================= CATEGORY POPUP ================= */}

      {productsOpen && (
        <div className="fixed inset-0 z-[9998] md:hidden">

          {/* Overlay */}
          <button
            aria-label="Close categories"
            onClick={closePopup}
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
          />

          {/* Popup */}
          <div className="absolute inset-x-0 bottom-[72px] max-h-[75dvh] overflow-y-auto rounded-t-[22px] bg-white px-3 pb-5 pt-4 shadow-[0_-10px_40px_rgba(0,0,0,0.12)]">

            {/* Popup Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[15px] font-bold text-[#142c4d]">
                  Product Categories
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Explore our display rack collections
                </p>
              </div>

              <button
                onClick={closePopup}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                aria-label="Close popup"
              >
                <X size={18} />
              </button>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-5">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`${categoryBasePath}/${category.slug}`}
                  onClick={() => {
                    onCategorySelect?.(category);
                    closePopup();
                  }}
                  className="group flex min-w-0 items-start gap-2.5"
                >
                  {/* Number */}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-[10px] font-extrabold text-[#1455ff]">
                    {category.id}
                  </span>

                  {/* Category Name */}
                  <span className="pt-0.5 text-[12px] font-medium leading-[1.5] text-[#283b57] transition-colors group-active:text-[#f36b0b]">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= STICKY BOTTOM NAV ================= */}

      <div className="fixed bottom-0 left-0 right-0 z-[9999] border-t border-slate-200 bg-white shadow-[0_-5px_20px_rgba(0,0,0,0.08)] md:hidden">

        <div className="mx-auto grid h-[65px] max-w-xl grid-cols-5 items-center px-1 pb-[env(safe-area-inset-bottom)]">

          {/* HOME */}
          <Link
            href="/"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#17202c]"
          >
            <Home size={17} strokeWidth={2.5} />
            <span className="text-[9px] font-semibold">Home</span>
          </Link>

          {/* ABOUT */}
          <Link
            href="/about-us"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#17202c]"
          >
            <Contact size={17} strokeWidth={2.5} />
            <span className="text-[9px] font-semibold">About Us</span>
          </Link>

          {/* PRODUCTS */}
          <button
            onClick={() => setProductsOpen(!productsOpen)}
            aria-expanded={productsOpen}
            className="relative flex h-full flex-col items-center justify-center gap-1 text-[#17202c]"
          >
            <span
              className={`absolute -top-[17px] flex h-[43px] w-[43px] items-center justify-center rounded-full border-[3px] border-white bg-[#ffcc00] text-black shadow-md transition-transform ${
                productsOpen ? "rotate-45" : ""
              }`}
            >
              {productsOpen ? (
                <X size={21} strokeWidth={2.8} />
              ) : (
                <Package size={21} strokeWidth={2.8} />
              )}
            </span>

            <span className="mt-5 text-[9px] font-bold">
              Products
            </span>
          </button>

          {/* CONTACT */}
          <Link
            href="/contact-us"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#17202c]"
          >
            <Contact size={17} strokeWidth={2.5} />
            <span className="text-[9px] font-semibold">Contact Us</span>
          </Link>

          {/* CALL */}
          <a
            href="tel:+918587901795"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#17202c]"
          >
            <Phone size={17} strokeWidth={2.5} />
            <span className="text-[9px] font-semibold">Call Now</span>
          </a>
        </div>
      </div>

      {/* ================= WHATSAPP FLOATING BUTTON ================= */}

      <a
        href="https://wa.me/918587901795"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[85px] right-3 z-[9997] flex h-11 w-11 items-center justify-center rounded-full border border-white bg-[#25D366] text-white shadow-lg md:hidden"
      >
        <MessageCircle size={23} />
      </a>

      {/* ================= SCROLL TO TOP ================= */}

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="fixed bottom-[137px] right-3 z-[9997] flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-md md:hidden"
      >
        <ChevronUp size={21} />
      </button>
    </>
  );
}

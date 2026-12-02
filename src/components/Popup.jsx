"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import ContactInquiryForm from "@/components/ContactInquiryForm";
const EASE = [0.22, 1, 0.36, 1];

export default function Popup({
  open,
  onClose,
  place = "N/A",
  lockBodyScroll = true,
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    if (lockBodyScroll) document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (lockBodyScroll) document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, lockBodyScroll]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#06183E]/65 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-popup-title"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative my-auto w-full max-w-[560px] overflow-hidden rounded-[26px] bg-white shadow-[0_30px_90px_rgba(0,0,0,0.3)]"
          >
            <div className="relative overflow-hidden px-6 py-7 text-white sm:px-8 sm:py-8" style={{ background: "linear-gradient(125deg,#0A2457 0%,#12418f 100%)" }}>
              <span className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rotate-45 bg-[#F26A12]/90" />
              <span className="pointer-events-none absolute -bottom-20 right-24 h-36 w-36 rotate-45 bg-white/10" />
              <button type="button" onClick={onClose} aria-label="Close quote form" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                <X size={21} />
              </button>
              <div className="relative z-[1]">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/85">
                  <CheckCircle2 size={13} /> Get a Quote
                </span>
                <h2 id="quote-popup-title" className="mt-4 !text-2xl font-extrabold sm:text-[30px] !text-white">Let’s discuss your requirements.</h2>
                <p className="mt-2 max-w-[410px] text-sm leading-relaxed !text-white">Share a few details and our team will connect with you.</p>
              </div>
            </div>

            <ContactInquiryForm
              idPrefix="quote-popup"
              place={place}
              variant="popup"
              onSubmitted={() => window.setTimeout(onClose, 3000)}
            />
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

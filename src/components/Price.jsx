
"use client";

import { motion } from "framer-motion";
import {
  Tag,
  Truck,
  Wrench,
  ShieldCheck,
  ArrowRight,
  Grid3X3,
  Maximize,
  Store,
  ShoppingCart,
  Clock,
  Handshake,
  MapPin,
} from "lucide-react";

const rackPrices = [
  { name: "Wall rack, 5 shelves", size: "6 ft × 3 ft", price: "₹7,500", type: "wall" },
  { name: "Wall rack, 6 shelves", size: "7 ft × 4 ft", price: "₹9,800", type: "wall" },
  { name: "Double sided gondola", size: "5 ft × 3 ft", price: "₹11,500", type: "gondola" },
  { name: "Fruit & vegetable rack", size: "3-tier, 4 ft", price: "₹8,900", type: "fruit" },
  { name: "Heavy duty rack", size: "7 ft × 4 ft", price: "₹13,800", type: "heavy" },
  { name: "Checkout counter", size: "4 ft", price: "₹18,500", type: "counter" },
];

const storeTypes = [
  {
    category: "SMALL KIRANA",
    area: "150–300 sq ft",
    description: "4–6 wall racks + counter",
    price: "₹75,000",
    priceEnd: "– ₹1,20,000",
    time: "1 day",
    image: "/images/small-kirana.jpg",
    icon: Store,
  },
  {
    category: "LARGE KIRANA",
    area: "300–600 sq ft",
    description: "8–12 wall racks + 1 gondola run + counter",
    price: "₹1,20,000",
    priceEnd: "– ₹2,40,000",
    time: "1–2 days",
    image: "/images/large-kirana.jpg",
    icon: Store,
  },
  {
    category: "MINI SUPERMARKET",
    area: "600–1,500 sq ft",
    description: "15–25 wall racks + 2 gondola runs + fruit racks",
    price: "₹2,40,000",
    priceEnd: "– ₹5,50,000",
    time: "2–3 days",
    image: "/images/mini-supermarket.jpg",
    icon: ShoppingCart,
  },
  {
    category: "SUPERMARKET",
    area: "1,500+ sq ft",
    description: "Full layout with end caps and checkouts",
    custom: true,
    image: "/images/supermarket.jpg",
    icon: Store,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function RackIllustration({ type }) {
  if (type === "counter") {
    return (
      <div className="relative flex h-12 w-14 items-center justify-center">
        <div className="h-6 w-12 rounded-sm border border-slate-400 bg-gradient-to-b from-slate-300 to-slate-500 shadow-md" />
        <div className="absolute top-2 h-1 w-9 rounded bg-slate-200" />
      </div>
    );
  }

  return (
    <div className="relative flex h-12 w-12 items-end justify-center">
      <div className="absolute left-1 top-0 h-11 w-1 rounded bg-slate-600" />
      <div className="absolute right-1 top-0 h-11 w-1 rounded bg-slate-600" />
      <div className="flex h-10 w-10 flex-col justify-between py-1">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className={`h-2 w-full rounded-sm border border-slate-500 ${
              type === "fruit"
                ? "bg-gradient-to-b from-orange-400 to-orange-600"
                : "bg-gradient-to-b from-slate-300 to-slate-500"
            } shadow-sm`}
          />
        ))}
      </div>
    </div>
  );
}

function StoreImage({ src, alt }) {
  return (
    <div className="h-[125px] w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-[130px] sm:w-[112px]">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

export default function RackPricingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f7f8fa]">

      {/* ================= HERO SECTION ================= */}

      <div className="relative px-4 pb-7 pt-8 sm:px-7 lg:px-10 lg:pt-10">
        <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-orange-100/50 blur-[100px]" />

        <div className="relative mx-auto max-w-[1750px]">

          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.95fr_0.55fr_1.3fr] lg:gap-4">

            {/* LEFT CONTENT */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
              className="relative z-10"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#fff0e2] px-4 py-2 text-[12px] font-extrabold text-[#142c4d]">
                  <MapPin size={16} className="fill-orange-500 text-orange-500" />
                  DELHI PRICE LIST
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-5 text-[38px] font-extrabold leading-[1.08] tracking-tight text-[#10294b] sm:text-5xl xl:text-[52px]"
              >
                Supermarket Rack Price
                <span className="block text-[#f36b0b]">
                  in Delhi
                </span>
              </motion.h1>

              <motion.div
                variants={fadeUp}
                className="mt-4 h-[4px] w-20 rounded-full bg-[#f36b0b]"
              />

              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-[480px] text-sm leading-6 text-slate-600 sm:text-base"
              >
                Transparent starting prices for common supermarket racks.
                Delivery and installation anywhere in Delhi are included.
              </motion.p>

              {/* BENEFITS */}

              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-wrap items-center gap-4 xl:gap-3"
              >
                {[
                  { icon: Truck, title: "Delivery", desc: "Across Delhi" },
                  { icon: Wrench, title: "Professional", desc: "Installation" },
                  { icon: ShieldCheck, title: "GST", desc: "Included" },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-2.5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff0e2] text-[#f36b0b]">
                        <Icon size={23} />
                      </div>

                      <div>
                        <p className="text-[13px] font-extrabold text-[#10294b]">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          {item.desc}
                        </p>
                      </div>

                      {index !== 2 && (
                        <div className="ml-1 hidden h-9 w-px bg-slate-300 xl:block" />
                      )}
                    </div>
                  );
                })}
              </motion.div>

              {/* CTA */}

              <motion.a
                variants={fadeUp}
                href="https://wa.me/918587901795"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-7 inline-flex w-full max-w-[400px] items-center justify-between gap-5 rounded-full bg-gradient-to-r from-[#ff7900] to-[#f04d00] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 sm:w-auto"
              >
                Get the Exact Price for My Shop
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#f36b0b]">
                  <ArrowRight size={21} />
                </span>
              </motion.a>
            </motion.div>

            {/* CENTRE RACK IMAGE */}

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative flex min-h-[280px] items-center justify-center lg:min-h-[380px]"
            >
              <div className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100 blur-3xl" />

              <img
                src="/images/supermarket-rack-hero.png"
                alt="Supermarket display rack"
                className="relative z-10 max-h-[390px] w-full object-contain drop-shadow-xl"
              />
            </motion.div>

            {/* PRICE TABLE */}

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_15px_45px_rgba(16,41,75,0.12)]"
            >
              {/* TABLE HEADER */}

              <div className="grid grid-cols-[1.5fr_0.8fr_0.9fr] items-center bg-[#10294b] text-white">
                <div className="flex items-center gap-2 px-3 py-4 sm:px-5">
                  <Grid3X3 size={19} />
                  <span className="text-xs font-bold sm:text-sm">Rack</span>
                </div>

                <div className="flex items-center justify-center gap-1 border-l border-white/10 px-1 py-4">
                  <Maximize size={15} />
                  <span className="text-[10px] font-bold sm:text-xs">
                    Size (H × W)
                  </span>
                </div>

                <div className="flex items-center justify-center gap-1 bg-[#f36b0b] px-2 py-4">
                  <Tag size={16} />
                  <span className="text-[10px] font-bold sm:text-xs">
                    Delhi Price From
                  </span>
                </div>
              </div>

              {/* ROWS */}

              {rackPrices.map((rack, index) => (
                <motion.div
                  key={rack.name}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className={`grid min-h-[61px] grid-cols-[1.5fr_0.8fr_0.9fr] items-center ${
                    index % 2 === 0 ? "bg-white" : "bg-[#f1f3f7]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2 px-2 sm:gap-3 sm:px-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fff0e2] sm:h-11 sm:w-12">
                      <RackIllustration type={rack.type} />
                    </div>

                    <p className="text-[11px] font-bold leading-4 text-[#142c4d] sm:text-sm">
                      {rack.name}
                    </p>
                  </div>

                  <div className="text-center">
                    <span className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                      {rack.size}
                    </span>
                  </div>

                  <div className="flex justify-center px-1">
                    <span className="whitespace-nowrap rounded-full bg-[#fff0e2] px-2.5 py-2 text-[11px] font-extrabold text-[#e85d08] sm:px-4 sm:text-sm">
                      {rack.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= STORE SIZE SECTION ================= */}

      <div className="px-4 pb-8 pt-2 sm:px-6 lg:px-9">
        <div className="mx-auto max-w-[1750px]">

          <div className="grid grid-cols-1 gap-3 rounded-[26px] bg-[#10294b] p-3 shadow-xl lg:grid-cols-[250px_1fr] lg:gap-3 lg:p-3">

            {/* DARK HEADING AREA */}

            <div className="flex flex-col justify-center px-5 py-6 text-white lg:px-6">
              <Store size={38} strokeWidth={1.8} />

              <h2 className="mt-5 text-2xl font-extrabold leading-tight">
                What a Typical
                <span className="block text-[#ff7900]">
                  Delhi Store Needs
                </span>
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#ff7900]" />
            </div>

            {/* STORE CARDS */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {storeTypes.map((store, index) => {
                const Icon = store.icon;

                return (
                  <motion.div
                    key={store.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="flex min-w-0 flex-col rounded-[19px] border border-slate-200 bg-white p-3 shadow-sm"
                  >
                    {/* TOP */}

                    <div className="flex items-start gap-3">
                      <StoreImage
                        src={store.image}
                        alt={store.category}
                      />

                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e2] px-2 py-1 text-[9px] font-extrabold text-[#c85812]">
                          <Icon size={13} />
                          {store.category}
                        </span>

                        <h3 className="mt-2 text-lg font-extrabold leading-tight text-[#10294b]">
                          {store.area}
                        </h3>

                        <p className="mt-2 text-[11px] leading-[1.5] text-slate-600">
                          {store.description}
                        </p>
                      </div>
                    </div>

                    {/* BOTTOM PRICE BOX */}

                    <div className="mt-auto grid min-h-[68px] grid-cols-2 items-center rounded-xl bg-[#fff0e2] px-3 py-2.5">
                      {store.custom ? (
                        <div className="col-span-2 flex items-center justify-center gap-3">
                          <Handshake
                            size={28}
                            className="shrink-0 text-[#f36b0b]"
                          />
                          <div>
                            <p className="text-sm font-extrabold text-[#10294b]">
                              Custom quote
                            </p>
                            <p className="text-xs font-medium text-slate-600">
                              After site visit
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <Tag
                              size={21}
                              className="shrink-0 text-[#f36b0b]"
                            />
                            <div className="min-w-0">
                              <p className="text-[11px] font-extrabold leading-4 text-[#10294b]">
                                {store.price}
                              </p>
                              <p className="text-[10px] font-bold leading-4 text-[#10294b]">
                                {store.priceEnd}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 border-l border-orange-300 pl-3">
                            <Clock
                              size={22}
                              className="shrink-0 text-[#f36b0b]"
                            />
                            <div>
                              <p className="text-[11px] font-extrabold leading-4 text-[#10294b]">
                                Fitted in
                              </p>
                              <p className="text-[11px] font-extrabold leading-4 text-[#10294b]">
                                {store.time}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Ship, HardDrive, Share2, Truck, Headphones } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      stepNum: "01",
      title: "Direct Global Sourcing",
      desc: "We negotiate directly with international manufacturers, importing certified parts to avoid third-party markups.",
      icon: Ship,
    },
    {
      stepNum: "02",
      title: "Warehouse Inventorying",
      desc: "Imported goods are cataloged, quality-tested, and stocked at our primary Lahore storage facility.",
      icon: HardDrive,
    },
    {
      stepNum: "03",
      title: "Order Vetting & Pricing",
      desc: "Dealers and factories request quotes. Our sales desk matches specifications and applies wholesale volume discounts.",
      icon: Share2,
    },
    {
      stepNum: "04",
      title: "Express Logistics Dispatch",
      desc: "Spares are packed securely and handed to cargo services for delivery. Punjab shipments arrive in 24 hours.",
      icon: Truck,
    },
    {
      stepNum: "05",
      title: "Engineering Technical Support",
      desc: "Our connection doesn't end with delivery. We assist with model fitting, specifications, and warranty support.",
      icon: Headphones,
    },
  ];

  return (
    <section id="process" className="py-20 bg-zinc-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Our Supply Chain
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            How Long Life Delivers Excellence
          </p>
          <div className="h-1 w-12 bg-zinc-900 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Timeline Center Line (Desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-zinc-200 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center justify-between ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Text Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="w-full lg:w-[42%] space-y-4 text-center lg:text-left"
                  >
                    <span className="text-4xl sm:text-5xl font-black text-zinc-300 block leading-none">
                      {step.stepNum}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950">
                      {step.title}
                    </h3>
                    <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>

                  {/* Icon Timeline Node (Center) */}
                  <div className="my-6 lg:my-0 relative z-20 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Empty space placeholder for alignment (Desktop) */}
                  <div className="hidden lg:block w-[42%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

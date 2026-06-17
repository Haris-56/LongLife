"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Landmark, Route } from "lucide-react";

export default function About() {
  const points = [
    {
      title: "Direct Sourcing & Import Expertise",
      description: "By bypassing local agents, we import directly from tier-1 global manufacturers. This ensures authentic products, traceable origin, and unmatched wholesale pricing.",
      icon: Landmark,
    },
    {
      title: "Vigorous Quality Vetting",
      description: "Every single shipment is inspected and tested at our Lahore warehouse before distribution. We guarantee dimensional accuracy and high thermal resistance on all components.",
      icon: Award,
    },
    {
      title: "Seamless Nationwide Distribution",
      description: "With a logistics hub situated in Lahore, we coordinate express delivery to dealers and factories across 35+ major cities, maintaining a solid and reliable supply chain.",
      icon: Route,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              Who We Are
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              Pakistan's Premiere Gateway to Quality Compressor Parts
            </h3>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              Established with a vision to resolve the chronic shortage of high-performance pneumatic components, <strong>Long Life</strong> imports and supplies premium grade compressor spares.
            </p>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              From our wholesale hub on Brandreth Road, Lahore, we act as a critical backbone for manufacturing units, engineering workshops, and distributors who refuse to compromise on operating efficiency.
            </p>
            
            <div className="pt-4 flex flex-col gap-3">
              {[
                "100% Imported Materials",
                "OEM Specifications Match",
                "Ready Stock Availability",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-zinc-800 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-zinc-900 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Values Grid */}
          <div className="lg:col-span-7 space-y-6">
            {points.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="industrial-card p-6 md:p-8 rounded-2xl flex gap-6"
                >
                  <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 h-fit shrink-0 text-zinc-800">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-950 mb-2">
                      {point.title}
                    </h4>
                    <p className="text-zinc-600 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

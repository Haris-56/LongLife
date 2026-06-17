"use client";

import { motion } from "framer-motion";
import { Factory, Wrench, Building2, Store, Cpu } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      name: "Manufacturing Plants",
      description: "Automotive, textile, cement, food processing, and chemical plants requiring reliable 24/7 air supply.",
      icon: Factory,
      tag: "Heavy Industry",
    },
    {
      name: "Workshops & Fabrications",
      description: "Local service stations, CNC centers, automotive repair workshops, and custom fabrication units.",
      icon: Wrench,
      tag: "Commercial",
    },
    {
      name: "Large Factories",
      description: "Assembly lines and packaging plants relying on continuous pneumatic tools and automation.",
      icon: Building2,
      tag: "Assembly & Production",
    },
    {
      name: "Wholesale Dealers",
      description: "Compressor dealers, hardware distributors, and retail spare parts suppliers across Pakistan.",
      icon: Store,
      tag: "Retail & Supply",
    },
    {
      name: "Engineering Firms",
      description: "Industrial maintenance contractors, piping specialists, and HVAC system integrators.",
      icon: Cpu,
      tag: "Consultants & Services",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 12 },
    },
  };

  return (
    <section id="industries" className="py-20 bg-zinc-50 relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Who We Serve
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Supporting Key Industries Across Pakistan
          </p>
          <div className="h-1 w-12 bg-zinc-900 mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`industrial-card rounded-2xl p-6 md:p-8 flex flex-col justify-between ${
                  index === 3 || index === 4 ? "lg:col-span-1" : ""
                } ${index === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200/50">
                      {industry.tag}
                    </span>
                    <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 text-zinc-800">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-950 mb-3">
                    {industry.name}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-100/60 flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Supply Capacity: Bulk</span>
                  <span className="text-zinc-600 hover:text-zinc-900 cursor-pointer">Learn More →</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

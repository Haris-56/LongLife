"use client";

import { motion } from "framer-motion";
import { ArrowRight, Settings, ShieldCheck, MapPin, Truck } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const stats = [
    { value: "35+", label: "Cities Covered", icon: MapPin },
    { value: "12K+", label: "Compressor Parts", icon: Settings },
    { value: "99.8%", label: "Supply Reliability", icon: ShieldCheck },
    { value: "24Hr", label: "Dispatch Time", icon: Truck },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-50/20 to-white pointer-events-none" />
      
      {/* Dynamic Glow Circles */}
      <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-zinc-100/40 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] -right-[10%] w-[600px] h-[600px] rounded-full bg-zinc-50/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200/50 mb-6 sm:mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
              Direct Wholesale Importer
            </span>
          </motion.div>

          {/* Headline (H1 for SEO) */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.15] mb-6"
          >
            Pakistan's Trusted <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-700">
              Air Compressor Parts
            </span>{" "}
            Importer
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-zinc-600 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Supplying premium quality imported compressor spare parts and industrial components directly to dealers, workshops, and factories across 35+ cities nationwide.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 md:mb-20"
          >
            <a
              href="#inquiry"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-zinc-950 hover:bg-zinc-800 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg group"
            >
              Get Wholesale Pricing
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#products"
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-bold text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 rounded-xl transition-all duration-300 shadow-sm"
            >
              View Products
            </a>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto text-left"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="industrial-card rounded-2xl p-5 md:p-6 border border-zinc-150 relative overflow-hidden group"
                >
                  <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                    <Icon className="w-24 h-24 stroke-[1.5]" />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-zinc-50 rounded-xl border border-zinc-100">
                      <Icon className="h-5 w-5 text-zinc-700" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-zinc-950 tracking-tight leading-none mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

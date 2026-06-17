"use client";

import { CheckCircle2, ShieldAlert, BadgePercent, Navigation, BookOpen, Orbit, HeartHandshake } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    {
      title: "Directly Imported Quality",
      description: "No local copycat spares. All components are sourced from reputable international factories meeting OEM quality parameters.",
      icon: CheckCircle2,
    },
    {
      title: "Genuine Wholesale Rates",
      description: "Direct importing allows us to eliminate layers of middlemen. We transfer the savings straight to you with wholesale volume discounts.",
      icon: BadgePercent,
    },
    {
      title: "Nationwide Swift Delivery",
      description: "Partnerships with major national cargo services ensure secure and fast shipping to 35+ cities within 24-48 hours.",
      icon: Navigation,
    },
    {
      title: "Pneumatic Industry Expertise",
      description: "We don't just sell parts; we understand them. Our team can guide you on the exact compatibility for your compressor models.",
      icon: BookOpen,
    },
    {
      title: "Reliable Supply Continuity",
      description: "Our large storage warehouse in Lahore maintains high stock levels to ensure your operations are never halted due to missing spares.",
      icon: Orbit,
    },
    {
      title: "Dedicated Fast Support",
      description: "Need quick dimensions, catalog details, or lead times? Speak directly with our supply desk via phone or WhatsApp.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Why Choose Long Life
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            The Preferred Choice for Industrial Supply
          </p>
          <div className="h-1 w-12 bg-zinc-900 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="industrial-card rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-zinc-150 bg-white"
              >
                <div>
                  <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 w-fit text-zinc-800 mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950 mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

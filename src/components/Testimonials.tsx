"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Before working with Long Life, our factory had to wait 2-3 weeks for simple valve kits. Now, we receive OEM-spec replacement valves in 24 hours. Their direct import rates have significantly cut our maintenance costs.",
      name: "Engr. Tariq Mehmood",
      role: "Head of Maintenance",
      company: "Faisalabad Textiles Ltd.",
      rating: 5,
      type: "Factory Customer",
    },
    {
      quote: "As a machinery parts dealer in Rawalpindi, I need wholesale stock reliability. Long Life is our core supplier for air filters and oil separators. The fitment accuracy is 100% and their pricing allows us to retain solid retail margins.",
      name: "Muhammad Haroon",
      role: "Proprietor",
      company: "Haroon Machinery & Spares",
      rating: 5,
      type: "Wholesale Dealer",
    },
    {
      quote: "We rebuild airends and service industrial screw compressors across Sindh. Long Life has been our go-to importer for precision bearings, couplings, and shaft seals. Excellent technical support and ready stock.",
      name: "Kamran Siddiqui",
      role: "Senior Service Engineer",
      company: "Pneumatic Tech Solutions",
      rating: 5,
      type: "Engineering Service Company",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Testimonials
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Trusted by Pakistan's Industrial Leaders
          </p>
          <div className="h-1 w-12 bg-zinc-900 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="industrial-card rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-zinc-150 bg-white relative overflow-hidden"
            >
              {/* Quote icon watermark */}
              <div className="absolute -right-2 -bottom-2 text-zinc-50 opacity-[0.04] pointer-events-none">
                <Quote className="h-32 w-32" />
              </div>

              <div>
                {/* Rating & Type */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current stroke-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded border border-zinc-200/50">
                    {review.type}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-zinc-600 text-sm leading-relaxed italic mb-8 relative z-10">
                  "{review.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 border-t border-zinc-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-sm font-extrabold text-zinc-700 shrink-0">
                  {review.name.split(" ").pop()?.charAt(0) || "U"}
                </div>
                <div>
                  <p className="font-extrabold text-zinc-950 text-sm">{review.name}</p>
                  <p className="text-xs text-zinc-500 font-medium">
                    {review.role}, <span className="text-zinc-700">{review.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

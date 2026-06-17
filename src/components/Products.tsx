"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Layers, Zap, HeartHandshake, Eye, Sparkles, AlertCircle } from "lucide-react";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Components" },
    { id: "filters", name: "Filters & Separators" },
    { id: "valves", name: "Valves & Actuators" },
    { id: "control", name: "Pressure & Control" },
    { id: "kits", name: "Service & Kits" },
  ];

  const products = [
    {
      name: "Air-Oil Separators",
      category: "filters",
      desc: "High-efficiency media designed to reduce oil carryover to under 3ppm, protecting downstream equipment.",
      specs: ["Residual oil < 3mg/m³", "Service life: ~4000 hours", "Max pressure: 20 bar"],
      partNum: "LL-AOS-9000",
    },
    {
      name: "Industrial Air Filters",
      category: "filters",
      desc: "Micro-glass or heavy-duty paper media capturing 99.9% of dust particles down to 3 microns.",
      specs: ["Filtration rating: 3-5 μm", "Low pressure drop", "High dirt holding capacity"],
      partNum: "LL-AF-4122",
    },
    {
      name: "Minimum Pressure Valves",
      category: "valves",
      desc: "Maintain system pressure within the airend to ensure lubrication during startup and unload states.",
      specs: ["Body: Stainless steel/Brass", "Adjustable cracks", "Integrated non-return check"],
      partNum: "LL-MPV-015",
    },
    {
      name: "Intake Control Valves",
      category: "valves",
      desc: "Regulate airflow into the airend based on system pressure requirements, providing load/unload controls.",
      specs: ["Pneumatic/Electric actuation", "Fail-safe close mechanism", "Optimized flow design"],
      partNum: "LL-ICV-050",
    },
    {
      name: "Digital Pressure Switches",
      category: "control",
      desc: "Heavy-duty pressure switches and sensors providing real-time pressure thresholds to the controller.",
      specs: ["Range: 0-16 bar", "Output: 4-20mA / Switch", "Enclosure: IP65 Rated"],
      partNum: "LL-PS-16D",
    },
    {
      name: "Airend Rebuild Kits",
      category: "kits",
      desc: "Comprehensive service kits including precision bearings, shaft seals, gaskets, and O-rings.",
      specs: ["Premium SKF/FAG bearings", "High-temp Viton seals", "Pre-matched component sets"],
      partNum: "LL-RK-AE02",
    },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleInquiry = (productName: string) => {
    // Fill product into hash link or scroll to form
    const formElement = document.getElementById("inquiry");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
      const reqInput = document.getElementById("requirements") as HTMLTextAreaElement;
      if (reqInput) {
        reqInput.value = `I am interested in requesting wholesale pricing and availability for the following item: ${productName}. Please provide specs and minimum order quantity.`;
      }
    }
  };

  return (
    <section id="products" className="py-20 bg-zinc-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Product Catalog
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Imported Air Compressor Parts & Spares
          </h3>
          <p className="text-zinc-600 text-sm mt-3">
            Showing high-demand OEM-quality spares in ready stock. Click on any item to request immediate wholesale pricing.
          </p>
          <div className="h-1 w-12 bg-zinc-900 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 border ${
                activeCategory === cat.id
                  ? "bg-zinc-950 text-white border-zinc-950"
                  : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.name}
                className="industrial-card bg-white rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-zinc-150"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 uppercase border border-zinc-200/50">
                      PN: {product.partNum}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" title="In Stock" />
                  </div>
                  <h4 className="text-lg font-bold text-zinc-950 mb-2">
                    {product.name}
                  </h4>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed mb-6">
                    {product.desc}
                  </p>

                  <div className="space-y-2 mb-8 bg-zinc-50/50 p-4 rounded-xl border border-zinc-100">
                    <p className="text-xs font-bold text-zinc-700 uppercase tracking-wider">Specifications:</p>
                    <ul className="space-y-1.5">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="text-xs text-zinc-500 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => handleInquiry(product.name)}
                  className="w-full py-3 text-center text-xs font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 hover:bg-zinc-950 hover:text-white rounded-xl transition-all duration-300 border border-zinc-200 hover:border-zinc-950"
                >
                  Request Wholesale Price
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Future expansion notice */}
        <div className="mt-12 p-4 rounded-xl border border-dashed border-zinc-200 bg-white flex items-center gap-3 justify-center text-xs text-zinc-500">
          <AlertCircle className="h-4 w-4 text-zinc-400 shrink-0" />
          <span>Need a specific part number or OEM model (e.g. Atlas Copco, Ingersoll Rand, Kaeser)? We source on demand. Use the form below to inquire.</span>
        </div>
      </div>
    </section>
  );
}

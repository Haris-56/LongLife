"use client";

import { useState } from "react";
import { MapPin, Globe, Compass, Ship } from "lucide-react";

export default function Coverage() {
  const [activeRegion, setActiveRegion] = useState("all");

  const regions = [
    { id: "all", name: "All Regions" },
    { id: "punjab", name: "Punjab Hubs" },
    { id: "sindh", name: "Sindh & South" },
    { id: "kpk", name: "KPK & North" },
  ];

  const cities = [
    // Punjab
    { name: "Lahore", region: "punjab", type: "Main Warehouse Hub", status: "Same-Day Dispatch" },
    { name: "Faisalabad", region: "punjab", type: "Industrial Supply Line", status: "24-Hour Delivery" },
    { name: "Gujranwala", region: "punjab", type: "Manufacturing Route", status: "24-Hour Delivery" },
    { name: "Sialkot", region: "punjab", type: "Export Sector Supply", status: "24-Hour Delivery" },
    { name: "Multan", region: "punjab", type: "Southern Punjab Link", status: "48-Hour Delivery" },
    { name: "Rawalpindi", region: "punjab", type: "Northern Punjab Hub", status: "24-Hour Delivery" },
    { name: "Sheikhupura", region: "punjab", type: "Industrial Zone Route", status: "Same-Day Delivery" },
    
    // Sindh & South
    { name: "Karachi", region: "sindh", type: "Port City Distribution", status: "48-Hour Delivery" },
    { name: "Hyderabad", region: "sindh", type: "Commercial Delivery", status: "48-Hour Delivery" },
    { name: "Quetta", region: "sindh", type: "Western Trade Link", status: "72-Hour Delivery" },
    { name: "Hub", region: "sindh", type: "Industrial Estate Route", status: "48-Hour Delivery" },

    // KPK / North
    { name: "Islamabad", region: "kpk", type: "Capital Division Hub", status: "24-Hour Delivery" },
    { name: "Peshawar", region: "kpk", type: "KPK Central Corridor", status: "48-Hour Delivery" },
    { name: "Abbottabad", region: "kpk", type: "Northern Territory Route", status: "48-Hour Delivery" },
  ];

  const filteredCities = activeRegion === "all" 
    ? cities 
    : cities.filter(c => c.region === activeRegion);

  return (
    <section id="coverage" className="py-20 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />

      {/* Decorative Blur */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] rounded-full bg-zinc-800/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Stats & Regional Filter */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Logistics & Coverage
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Supply Coverage Across 35+ Pakistani Cities
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Headquartered in Brandreth Road, Lahore, we have developed a seamless distribution pipeline serving manufacturing hubs, dealers, and engineering setups from Karachi to Peshawar.
              </p>
            </div>

            {/* Region Tabs */}
            <div className="flex flex-wrap gap-2 pt-4">
              {regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setActiveRegion(region.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                    activeRegion === region.id
                      ? "bg-white text-zinc-950 border-white"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
                  }`}
                >
                  {region.name}
                </button>
              ))}
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-zinc-900">
              <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-900">
                <p className="text-2xl font-black text-white">35+</p>
                <p className="text-xs text-zinc-500 font-medium">Cities Actively Served</p>
              </div>
              <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-900">
                <p className="text-2xl font-black text-white">24 Hr</p>
                <p className="text-xs text-zinc-500 font-medium">Average Punjab Dispatch</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive List / Connect Layout */}
          <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-900 p-6 sm:p-8 rounded-2xl backdrop-blur-sm max-h-[500px] overflow-y-auto custom-scrollbar">
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Active Shipping Routes ({filteredCities.length} hubs shown)
              </p>
            </div>

            <div className="space-y-4">
              {filteredCities.map((city, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-zinc-900/60 rounded-xl border border-zinc-900/80 hover:border-zinc-800 hover:bg-zinc-900 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 rounded-lg text-zinc-400 group-hover:text-white transition-colors">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm sm:text-base">{city.name}</p>
                      <p className="text-xs text-zinc-500">{city.type}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-zinc-950 border border-zinc-800 text-zinc-400 px-2.5 py-1 rounded">
                    {city.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Mail, Clock, MapPin, Send } from "lucide-react";

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    businessType: "Factory/End-User",
    requirements: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check basic validations
    if (!formData.name || !formData.phone || !formData.city || !formData.requirements) {
      alert("Please fill in all required fields.");
      return;
    }

    // Format WhatsApp message
    const whatsappNumber = "923004654332"; // Long Life Sales Desk
    const message = `*Long Life - Wholesale Inquiry Submission*\n` +
      `-----------------------------------------\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `🏙️ *City:* ${formData.city}\n` +
      `🏢 *Business Type:* ${formData.businessType}\n` +
      `📝 *Requirements:* ${formData.requirements}\n` +
      `-----------------------------------------\n` +
      `Sent via website catalog.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);

    // Reset Form
    setFormData({
      name: "",
      phone: "",
      city: "",
      businessType: "Factory/End-User",
      requirements: "",
    });

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="inquiry" className="py-20 bg-zinc-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Column 1: Contact Details & Office Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Contact & Inquiry
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                Request Wholesale Pricing & Catalog
              </h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Complete the inquiry form to request specifications, stock availability, or a wholesale volume quote. Submitting the form opens an immediate chat with our sales desk on WhatsApp.
              </p>
            </div>

            {/* Direct Contact Options */}
            <div className="space-y-6 pt-4 border-t border-zinc-200">
              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-zinc-150 text-zinc-800 shrink-0 h-fit">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">Call Wholesale Desk</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Mon - Sat (9am - 7pm)</p>
                  <a href="tel:+923004654332" className="text-zinc-800 text-sm font-semibold hover:underline block mt-1">
                    +92 300 4654332
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-zinc-150 text-zinc-800 shrink-0 h-fit">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">Email Support</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">For corporate quotes and RFQs</p>
                  <a href="mailto:info@longlifeintl.com" className="text-zinc-800 text-sm font-semibold hover:underline block mt-1">
                    info@longlifeintl.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-zinc-150 text-zinc-800 shrink-0 h-fit">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">Lahore Outlet</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Physical store & warehouse</p>
                  <p className="text-zinc-800 text-sm font-semibold mt-1">
                    Brandreth Road, Lahore, Punjab, Pakistan
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-zinc-100 border border-zinc-200/50 flex items-center gap-3 text-xs text-zinc-500">
              <Clock className="h-4 w-4 shrink-0 text-zinc-400" />
              <span>Standard response time: &lt; 15 minutes during business hours.</span>
            </div>
          </div>

          {/* Column 2: Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-zinc-150 shadow-sm flex flex-col justify-between">
            <h3 className="text-xl font-bold text-zinc-950 mb-6">Send Bulk Inquiry</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-zinc-600 block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="E.g. Muhammad Ahmad"
                    className="w-full px-4 py-3 border border-zinc-200 focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 rounded-xl outline-none transition-all text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-zinc-600 block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="E.g. +92 300 1234567"
                    className="w-full px-4 py-3 border border-zinc-200 focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 rounded-xl outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* City */}
                <div className="space-y-2">
                  <label htmlFor="city" className="text-xs font-bold uppercase tracking-wider text-zinc-600 block">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="E.g. Lahore, Karachi, Sialkot"
                    className="w-full px-4 py-3 border border-zinc-200 focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 rounded-xl outline-none transition-all text-sm"
                  />
                </div>

                {/* Business Type */}
                <div className="space-y-2">
                  <label htmlFor="businessType" className="text-xs font-bold uppercase tracking-wider text-zinc-600 block">
                    Business Profile
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-200 focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 rounded-xl outline-none transition-all text-sm bg-white cursor-pointer"
                  >
                    <option value="Factory/End-User">Factory / End-User</option>
                    <option value="Reseller/Dealer">Reseller / Spare Parts Dealer</option>
                    <option value="Workshop/Service">Service Workshop</option>
                    <option value="OEM/Contractor">Engineering Contractor</option>
                  </select>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <label htmlFor="requirements" className="text-xs font-bold uppercase tracking-wider text-zinc-600 block">
                  Detailed Requirements *
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  required
                  rows={4}
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Specify part numbers, compressor model (e.g. Atlas Copco GA37), filter sizes, or quantity required."
                  className="w-full px-4 py-3 border border-zinc-200 focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 rounded-xl outline-none transition-all text-sm resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold uppercase tracking-wider text-white bg-zinc-950 hover:bg-zinc-800 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                Submit via WhatsApp
              </button>
            </form>

            {submitted && (
              <div className="mt-4 p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold text-center border border-emerald-100">
                Inquiry processed! Opening WhatsApp chat desk now.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

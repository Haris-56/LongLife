"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-zinc-900">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="relative h-10 w-36">
              <Image
                src="/logo_dark.png"
                alt="Long Life Logo"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm leading-relaxed text-zinc-500">
              Pakistan's trusted importer and wholesale supplier of high-quality industrial air compressor parts and components. Serving businesses nationwide since 2016.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: "Products & Parts", href: "#products" },
                { name: "Industries Served", href: "#industries" },
                { name: "About Company", href: "#about" },
                { name: "Service Coverage", href: "#coverage" },
                { name: "Our Supply Process", href: "#process" },
                { name: "Client Testimonials", href: "#testimonials" },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Cities Served */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Cities Served</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-zinc-500">
              <ul>
                <li>Lahore</li>
                <li>Karachi</li>
                <li>Faisalabad</li>
                <li>Islamabad</li>
                <li>Rawalpindi</li>
              </ul>
              <ul>
                <li>Multan</li>
                <li>Sialkot</li>
                <li>Gujranwala</li>
                <li>Peshawar</li>
                <li>+ 30 more</li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact info */}
          <div className="space-y-4 text-sm">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Get in Touch</h3>
            <a
              href="https://wa.me/923004654332"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-white transition-colors"
            >
              <Phone className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-300">WhatsApp / Call</p>
                <p className="text-zinc-500">+92 300 4654332</p>
              </div>
            </a>
            <a
              href="mailto:info@longlifeintl.com"
              className="flex items-start gap-3 hover:text-white transition-colors"
            >
              <Mail className="h-5 w-5 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-300">Email Address</p>
                <p className="text-zinc-500">info@longlifeintl.com</p>
              </div>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-300">Main Warehouse</p>
                <p className="text-zinc-500">Brandreth Road, Lahore, Punjab, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subfooter */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 mt-8 text-xs text-zinc-600 gap-4">
          <p>© {new Date().getFullYear()} Long Life Intl. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors group"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// app/contact/page.tsx
"use client";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-10 tracking-tight">
        Contact Us
      </h1>

      <div className="grid sm:grid-cols-2 gap-8 max-w-3xl w-full">
        <div className="bg-white/70 backdrop-blur-lg shadow-md rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <Mail className="text-cyan-600 w-12 h-12 mb-4" />
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Email Us</h2>
          <p className="text-slate-600 mb-3">
            Got queries or collaboration ideas? We’d love to hear from you.
          </p>
          <a
            href=""
            className="text-cyan-700 font-medium hover:underline"
          >
            swastiksteelworks@gmail.com
          </a>
        </div>

        <div className="bg-white/70 backdrop-blur-lg shadow-md rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <Phone className="text-cyan-600 w-12 h-12 mb-4" />
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Call Us</h2>
          <p className="text-slate-600 mb-3">
            Need quick info or project help? Reach our team directly.
          </p>
          <a
            href="tel:+919876543210"
            className="text-cyan-700 font-medium hover:underline"
          >
            +91 98765 43210
          </a>
        </div>
      </div>
    </main>
  );
}

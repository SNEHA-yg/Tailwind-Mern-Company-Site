import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-[#020617] via-[#0F172A] to-[#020617] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-lg text-gray-300">
            Let’s collaborate to build intelligent systems for the future.
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">

          {/* Email */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center shadow-xl">
            <h3 className="text-xl font-semibold mb-2 text-indigo-400">Email</h3>
            <p className="text-gray-200">info@xypquantum.com</p>
          </div>

          {/* Location */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center shadow-xl">
            <h3 className="text-xl font-semibold mb-2 text-indigo-400">Location</h3>
            <p className="text-gray-200">
              Bengaluru, Karnataka, India
            </p>
          </div>

          {/* Collaboration */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center shadow-xl">
            <h3 className="text-xl font-semibold mb-2 text-indigo-400">
              Collaboration
            </h3>
            <p className="text-gray-200">
              Institutions, startups, industry & partners
            </p>
          </div>

        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#demo"
            className="px-8 py-4 bg-indigo-600 rounded-lg font-semibold text-white hover:bg-indigo-700 transition shadow-lg"
          >
            Request Demo
          </a>

          <a
            href="#partner"
            className="px-8 py-4 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-50 transition shadow-lg"
          >
            Partner With Us
          </a>
        </div>

      </div>
    </section>
  );
}

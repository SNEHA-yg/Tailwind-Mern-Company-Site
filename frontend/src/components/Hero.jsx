import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="w-full min-h-screen bg-gradient-to-b from-white via-indigo-50 to-indigo-100 text-gray-900"
      style={{
        backgroundImage: `
          linear-gradient(
            to right,
            rgba(255,255,255,0.92),
            rgba(238,242,255,0.88),
            rgba(224,231,255,0.85)
          ),
          url("/hero-bg.png")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* ================= SECTION 1: BRAND INTRO ================= */}
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* LEFT */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
            XYP Quantum AI Systems Pvt Ltd
          </span>

          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Building Intelligent Systems for <br />
            Education, Smart Cities & <br />
            the Future of Quantum AI
          </h1>

          <p className="text-lg text-gray-700 max-w-xl mb-10 leading-relaxed">
            We design real-world AI systems that operate across institutions,
            infrastructure, and next-generation research — not just software dashboards.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-md"
            >
              Request a Demo
            </a>

            <a
              href="#products"
              className="px-6 py-3 rounded-lg bg-white border border-indigo-200 text-indigo-700 font-semibold hover:bg-indigo-50 transition"
            >
              Explore Products
            </a>

            <a
              href="#partners"
              className="px-6 py-3 rounded-lg border border-indigo-300 text-indigo-700 font-semibold hover:bg-indigo-50 transition"
            >
              Partner With Us
            </a>
          </div>
        </div>

        {/* RIGHT LOGO */}
        <div className="flex justify-center">
          <img
            src="/logo.png"
            alt="XYP Quantum AI Logo"
            className="w-[320px] lg:w-[400px] object-contain"
            style={{
              filter:
                "brightness(1.05) contrast(1.1) drop-shadow(0 14px 32px rgba(79,70,229,0.35))",
            }}
          />
        </div>
      </div>

      {/* ================= SECTION 2: QUICK VALUE STRIP ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              title: "Institutional AI",
              text: "School-owned, privacy-first AI platforms built for education and institutions.",
            },
            {
              title: "Perception & Edge AI",
              text: "Real-time intelligence running on cameras, sensors, and embedded devices.",
            },
            {
              title: "Future Systems",
              text: "Smart cities, automation, and quantum-ready research systems.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-indigo-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-700">
                {item.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* ================= SECTION 3: TAGLINE STRIP ================= */}
      <div className="border-t border-indigo-100 bg-white/70">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            We Don’t Build Apps. We Build Intelligence.
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            From rural education to smart cities — XYP builds AI systems
            that operate where it truly matters.
          </p>
        </div>
      </div>

    </section>
  );
}

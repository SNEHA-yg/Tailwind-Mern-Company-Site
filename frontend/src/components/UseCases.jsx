import React, { useState } from "react";

const domains = [
  {
    title: "Artificial Intelligence & Machine Learning",
    desc: "Foundational AI systems for learning, automation, and decision intelligence.",
    image: "/Artificial_Intelligence.png",
  },
  {
    title: "Computer Vision & Perception AI",
    desc: "Visual intelligence enabling machines to interpret and act in real-world environments.",
    image: "/Computer.png",
  },
  {
    title: "IoT & Smart Devices",
    desc: "Connected devices with embedded intelligence for monitoring and control.",
    image: "/Iot.png",
  },
  {
    title: "Smart Cities & Automation Systems",
    desc: "AI-driven infrastructure for civic systems, automation, and optimization.",
    image: "/City.png",
  },
  {
    title: "Industrial & Manufacturing Intelligence",
    desc: "Predictive and scalable AI solutions for industrial workflows.",
    image: "/IM.png",
  },
  {
    title: "Quantum Computing Research",
    desc: "Exploratory research toward quantum-ready systems and future computation.",
    image: "/Quantum.png",
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#020617] text-white overflow-hidden">

      {/* ================= WHAT WE DO ================= */}
      <div className="py-28 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          We Don’t Build Apps. We Build Intelligence.
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Most companies focus on software. We focus on systems where AI meets
          real-world execution — institutions, devices, infrastructure, and
          next-generation innovation.
        </p>
      </div>

      {/* ================= CORE DOMAINS SLIDER ================= */}
      <div className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Our Core Domains</h2>
          <p className="text-lg text-gray-300">
            We design intelligent systems across multiple deep-tech domains that
            power institutions, infrastructure, and future ecosystems.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl shadow-2xl">

          {/* Slides */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {domains.map((item, index) => (
              <div
                key={index}
                className="min-w-full h-[440px] relative"
                style={{
                  backgroundImage: `
                    linear-gradient(
                      to top,
                      rgba(2,6,23,0.85),
                      rgba(2,6,23,0.35),
                      rgba(2,6,23,0.05)
                    ),
                    url(${item.image})
                  `,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 p-14 flex flex-col justify-end">
                  <h3 className="text-3xl font-semibold text-indigo-400 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-200 max-w-2xl leading-relaxed text-lg">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={() =>
              setActive((active - 1 + domains.length) % domains.length)
            }
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 w-12 h-12 rounded-full flex items-center justify-center text-2xl transition"
          >
            ‹
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => setActive((active + 1) % domains.length)}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 w-12 h-12 rounded-full flex items-center justify-center text-2xl transition"
          >
            ›
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {domains.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`w-3 h-3 rounded-full transition ${
                active === index
                  ? "bg-indigo-400 scale-125"
                  : "bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================= FLAGSHIP PRODUCT ================= */}
      <section className="py-32 border-t border-white/10 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <div>
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-semibold">
              Flagship Product
            </span>

            <h3 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              ZYLOENS — A Safer, Smarter <br /> School Ecosystem
            </h3>

            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-xl">
              ZYLOENS is a school-owned AI platform designed to nurture student
              creativity, track achievements, and modernize institutional
              operations — without unsafe social media or data risks.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
              >
                Book a School Demo
              </a>
              <a
                href="#products"
                className="px-8 py-4 bg-white/10 border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Explore Platform
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Student digital portfolio & lifelong achievements",
              "Teacher-managed learning workflows",
              "Principal/Admin dashboards",
              "Engagement & growth analytics",
              "Verified institution onboarding",
              "Privacy-first school-controlled architecture",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
              >
                <p className="text-gray-200 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <div className="py-24 text-center bg-black/40">
        <h3 className="text-4xl font-bold mb-10">
          Partner with XYP to build intelligent systems with real-world impact.
        </h3>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#demo"
            className="px-8 py-4 bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Request a Demo
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-50 transition"
          >
            Contact Us
          </a>
        </div>
      </div>

    </section>
  );
}

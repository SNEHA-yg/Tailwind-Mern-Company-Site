import React, { useState } from "react";

export default function QuickHighlights() {
  const [index, setIndex] = useState(0);

  const cards = [
    {
      title: "Institutional AI Platforms",
      text: "Secure, scalable AI systems designed for schools and institutions—bridging urban and rural education through a unified, school-owned platform.",
      image: "/Institution.jpeg",
    },
    {
      title: "Embedded & Perception Intelligence",
      text: "Real-time AI perception running on cameras, sensors, drones, and edge devices—enabling fast, intelligent decisions in real-world environments.",
      image: "/Innovation.jpeg",
    },
    {
      title: "Smart Ecosystem Innovation",
      text: "Connected intelligence for smart cities, classrooms, agriculture, appliances, and automation-driven environments.",
      image: "/Enovation2.jpeg",
    },
  ];

  const next = () => setIndex((index + 1) % cards.length);
  const prev = () => setIndex((index - 1 + cards.length) % cards.length);

  return (
    <section
      id="quick-highlights"
      className="w-full min-h-screen bg-gradient-to-b from-[#020617] via-[#0B1020] to-[#020617] text-white py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h1 className="text-5xl font-bold mb-6">
            Intelligence That Operates in the Real World
          </h1>
          <p className="text-lg text-gray-300">
            We build AI systems that move beyond software dashboards — into
            institutions, devices, infrastructure, and intelligent ecosystems.
          </p>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden rounded-3xl">

          {/* Slides Wrapper */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                className="min-w-full h-[460px] flex items-end"
                style={{
                  backgroundImage: `
                    linear-gradient(
                      to top,
                      rgba(2,6,23,0.95),
                      rgba(2,6,23,0.65),
                      rgba(2,6,23,0.35)
                    ),
                    url("${card.image}")
                  `,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="p-16 max-w-3xl">
                  <h3 className="text-4xl font-semibold mb-4 text-indigo-400">
                    {card.title}
                  </h3>
                  <p className="text-xl text-gray-200 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/20 transition"
          >
            ‹
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/20 transition"
          >
            ›
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 gap-3">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300
                ${
                  index === i
                    ? "bg-indigo-400 scale-125"
                    : "bg-white/30 hover:bg-white/50"
                }
              `}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

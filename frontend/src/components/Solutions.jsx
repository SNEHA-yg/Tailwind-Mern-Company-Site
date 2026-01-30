import React from "react";

export default function Solutions() {
  return (
    <section id="solutions" className="py-28 bg-gradient-to-b from-white via-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Solutions Across Institutions & Industry
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            "AI for Schools & Institutions",
            "Real-Time Perception AI",
            "Smart City Intelligence",
            "Industrial Automation AI",
            "Quantum Computing Research",
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-10 shadow-sm">
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">{s}</h3>
              <p className="text-gray-700">
                Intelligent systems designed for real-world deployment.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

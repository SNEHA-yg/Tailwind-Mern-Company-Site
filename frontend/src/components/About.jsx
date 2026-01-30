import React from "react";

export default function About() {
  return (
    <section id="about" className="py-28 bg-gradient-to-b from-white via-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            About XYP Quantum AI Systems
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            We are a deep-tech company building intelligent systems across
            education, infrastructure, perception AI, and future quantum research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white border rounded-2xl p-10 shadow-sm">
            <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Our Mission</h3>
            <p className="text-gray-700">
              Empower institutions and industries through responsible,
              scalable intelligent systems.
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-10 shadow-sm">
            <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Our Vision</h3>
            <p className="text-gray-700">
              Enable education today and smart ecosystems tomorrow through
              deep-tech innovation.
            </p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold mb-10 text-gray-900">Our Values</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              "Innovation with responsibility",
              "Privacy-first systems",
              "Reliability over hype",
              "Rural-first accessibility",
              "Future-ready thinking",
            ].map((v, i) => (
              <div key={i} className="bg-indigo-50 rounded-xl p-6 text-gray-800">
                {v}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

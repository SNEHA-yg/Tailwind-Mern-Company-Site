import React from "react";

export default function Partners() {
  return (
    <section
      id="partners"
      className="py-28 bg-gradient-to-b from-white via-[#F5F7FB] to-white text-gray-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Partnerships & Collaboration
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We collaborate with forward-thinking organizations to build
            intelligent systems that create real-world impact across education,
            infrastructure, and industry.
          </p>
        </div>

        {/* ================= PARTNER TYPES ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mb-20">
          {[
            {
              title: "Schools & Educational Institutions",
              desc: "Deploy secure, AI-powered platforms designed for long-term academic growth.",
            },
            {
              title: "Government & Innovation Programs",
              desc: "Collaborating on scalable digital infrastructure and smart initiatives.",
            },
            {
              title: "Industry & IoT Partners",
              desc: "Building intelligent automation, perception systems, and connected platforms.",
            },
            {
              title: "Embedded & Hardware Teams",
              desc: "Edge AI, sensors, and real-world device integrations.",
            },
            {
              title: "Research & Academic Communities",
              desc: "Joint exploration of AI, perception, and future-ready systems.",
            },
            {
              title: "Startups & Product Teams",
              desc: "Accelerating innovation through shared intelligence platforms.",
            },
          ].map((partner, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                {partner.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {partner.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-6">
            Let’s Build the Future Together
          </h3>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Whether you are an institution, technology provider, or innovation
            partner — we’re open to meaningful collaboration.
          </p>

          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Partner With XYP
          </a>
        </div>

      </div>
    </section>
  );
}

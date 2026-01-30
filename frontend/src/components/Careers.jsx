import React from "react";

export default function Careers() {
  return (
    <section id="careers" className="py-28 bg-gradient-to-b from-white via-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-6 text-gray-900">Build with XYP</h2>
        <p className="text-lg text-gray-700 mb-16">
          Join us in building real deep-tech systems.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {[
            "Full Stack Engineer",
            "Backend Engineer",
            "ML Engineer",
            "Embedded / Edge AI Engineer",
            "Product Intern",
            "QA & Support",
          ].map((r, i) => (
            <div key={i} className="bg-white border rounded-xl p-6 shadow-sm">
              {r}
            </div>
          ))}
        </div>

        <a
          href="mailto:info@xypquantum.com"
          className="px-10 py-4 bg-indigo-600 text-white rounded-lg font-semibold"
        >
          Apply via Email
        </a>

      </div>
    </section>
  );
}

import React from "react";

export default function Products() {
  return (
    <section
      id="products"
      className="bg-gradient-to-b from-white via-indigo-50 to-white text-gray-900"
    >
      {/* INTRO */}
      <div className="py-28 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Products Built for Real-World Adoption
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Our products are designed to operate in real environments—schools,
          institutions, and smart ecosystems—with scalability, security,
          and long-term evolution in mind.
        </p>
      </div>

      {/* PRODUCT 1 – ZYLOENS */}
      <div className="py-20 max-w-7xl mx-auto px-6">
        <div className="bg-white border border-indigo-100 rounded-3xl p-12 shadow-lg">
          <p className="text-indigo-600 font-semibold mb-3">
            Flagship Product
          </p>
          <h3 className="text-4xl font-bold mb-4">
            ZYLOENS — Institutional Platform for Schools
          </h3>
          <p className="text-gray-700 mb-10 max-w-3xl">
            AI-powered school platform for student growth, creativity,
            operations, and engagement—built as a secure, school-owned system.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              "Student Portfolio & Achievements",
              "Teacher Workflow, Tasks & Quizzes",
              "Admin Dashboard & School Management",
              "Attendance & Class Systems",
              "Growth & Engagement Analytics",
            ].map((module, index) => (
              <div
                key={index}
                className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-gray-800"
              >
                {module}
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
          >
            Request Demo
          </a>
        </div>
      </div>

      {/* PRODUCT 2 – EDGE INTELLIGENCE */}
      <div className="py-20 max-w-7xl mx-auto px-6">
        <div className="bg-white border border-indigo-100 rounded-3xl p-12 shadow-lg">
          <p className="text-gray-500 font-semibold mb-3">
            Upcoming Product
          </p>
          <h3 className="text-4xl font-bold mb-4">
            XYP Edge Intelligence — Perception + Embedded AI
          </h3>
          <p className="text-gray-700 mb-10 max-w-3xl">
            Real-time AI inference on edge devices, sensor data pipelines,
            and practical embedded deployments for intelligent automation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Edge AI pipelines (inference & optimization)",
              "Perception AI (vision-based intelligence)",
              "Hardware-friendly AI deployment approach",
              "Real-world device integration",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-gray-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCT 3 – SMART DEVICES */}
      <div className="py-20 max-w-7xl mx-auto px-6">
        <div className="bg-white border border-indigo-100 rounded-3xl p-12 shadow-lg">
          <p className="text-gray-500 font-semibold mb-3">
            Upcoming Product
          </p>
          <h3 className="text-4xl font-bold mb-4">
            XYP Smart Devices — IoT + Appliance Intelligence
          </h3>
          <p className="text-gray-700 mb-10 max-w-3xl">
            IoT-enabled smart systems designed for intelligent environments
            such as homes, classrooms, and offices.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Gesture-controlled smart appliances",
              "Sensor-driven automation systems",
              "Remote control & intelligence layer",
              "Scalable data & device platform",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-gray-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}

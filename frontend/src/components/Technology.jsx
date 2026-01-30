import React from "react";
import {
  FaBrain,
  FaLanguage,
  FaEye,
  FaMicrochip,
  FaNetworkWired,
  FaCloud,
  FaShieldAlt,
  FaAtom,
} from "react-icons/fa";

export default function Technology() {
  const technologies = [
    {
      name: "Machine Learning / Deep Learning",
      icon: <FaBrain />,
    },
    {
      name: "Natural Language Processing",
      icon: <FaLanguage />,
    },
    {
      name: "Computer Vision / Perception AI",
      icon: <FaEye />,
    },
    {
      name: "Edge AI & Embedded Deployments",
      icon: <FaMicrochip />,
    },
    {
      name: "IoT Systems & Smart Automation",
      icon: <FaNetworkWired />,
    },
    {
      name: "Cloud Infrastructure & Scalable APIs",
      icon: <FaCloud />,
    },
    {
      name: "Security & Data Protection",
      icon: <FaShieldAlt />,
    },
    {
      name: "Quantum Computing Research Direction",
      icon: <FaAtom />,
    },
  ];

  return (
    <section
      id="technology"
      className="py-28 bg-gradient-to-b from-white via-indigo-50 to-white text-gray-900"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our Technology Stack
          </h2>
          <p className="text-lg text-gray-700">
            Built on proven foundations with future-ready research directions.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group bg-white border border-indigo-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
            >
              {/* Icon */}
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 text-2xl group-hover:bg-indigo-600 group-hover:text-white transition">
                {tech.icon}
              </div>

              {/* Text */}
              <p className="font-semibold text-gray-800">
                {tech.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

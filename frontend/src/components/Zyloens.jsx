import React from "react";

export default function Zyloens() {
  return (
    <section
      id="zyloens"
      className="text-gray-900 bg-gradient-to-b from-white via-indigo-50 to-indigo-100"
    >

      {/* ================= HERO ================= */}
      <div className="py-28">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
            Flagship Product
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            ZYLOENS — A School-Owned Platform for <br />
            Student Growth & Institutional Excellence
          </h1>

          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-10">
            ZYLOENS transforms school operations and student development through
            structured engagement, creativity tracking, and AI-powered insights —
            without distractions or unsafe social media patterns.
          </p>

          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
          >
            Request a Demo
          </a>
        </div>
      </div>

      {/* ================= ONE SECTION – THREE ROLES ================= */}
      <div className="py-28">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-16">
            Built for Every Role in a School
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ADMIN */}
            <div className="bg-white border border-indigo-100 rounded-3xl p-8 shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-6 text-indigo-700">
                Principals & Administrators
              </h3>
              <ul className="space-y-4 text-gray-800">
                <li>• School overview dashboard</li>
                <li>• Student database management</li>
                <li>• Teacher management system</li>
                <li>• Class strength year-wise</li>
                <li>• Attendance & analytics</li>
                <li>• Optional fee tracking workflow</li>
                <li>• Alumni achievements archive</li>
                <li>• Secure role-based access</li>
              </ul>
            </div>

            {/* TEACHERS */}
            <div className="bg-white border border-indigo-100 rounded-3xl p-8 shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-6 text-indigo-700">
                Teachers
              </h3>
              <ul className="space-y-4 text-gray-800">
                <li>• Class-wise homework & tasks</li>
                <li>• Quiz system with points</li>
                <li>• Portfolio uploads & evaluation</li>
                <li>• Student engagement tracking</li>
                <li>• Controlled parent communication</li>
                <li>• Performance insights</li>
              </ul>
            </div>

            {/* STUDENTS */}
            <div className="bg-white border border-indigo-100 rounded-3xl p-8 shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-6 text-indigo-700">
                Students
              </h3>
              <ul className="space-y-4 text-gray-800">
                <li>• Daily learning tasks</li>
                <li>• Achievements & personal portfolio</li>
                <li>• Creativity showcase</li>
                <li>• Growth points system</li>
                <li>• Safe verified environment</li>
                <li>• Long-term academic record</li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* ================= TRUST, SAFETY & PRIVACY ================= */}
      <div className="py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
            Trust, Safety & Privacy by Design
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-20 leading-relaxed">
            ZYLOENS is built for institutions — not social media engagement.
            Every feature prioritizes student safety, data ownership,
            and responsible usage.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              "School-controlled onboarding",
              "Verified student & teacher profiles",
              "Institution-owned data security",
              "Safe usage patterns & monitoring",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border border-indigo-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <p className="text-gray-800 text-lg leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}

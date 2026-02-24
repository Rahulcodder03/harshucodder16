import { useState } from "react";

export default function Maticrobot() {

  const [open, setOpen] = useState(null);

  return (
    <div className="w-full bg-[#f4f4f4]">

      {/* ================= HERO ================= */}
      <section className="relative bg-black text-white pt-44 pb-44 text-center">

        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="text-[420px] select-none">✦</div>
        </div>

        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
            MATIC ROBOT
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Intelligent Cleaning. Zero Effort.
          </p>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
            Matic Robot is a smart vacuum automation platform designed for time-saving,
            efficient floor maintenance and seamless daily operation.
          </p>
        </div>

      </section>



      {/* ================= MAIN SECTION ================= */}
      <section className="py-32 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">

          {/* ================= LEFT CONTENT ================= */}
          <div className="md:col-span-2 space-y-20">

            {/* Overview */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Overview
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Matic Robot integrates autonomous navigation with vacuum-based
                cleaning technology, reducing manual effort while maintaining
                consistent performance for modern smart environments.
              </p>
            </div>



            {/* Research Objectives */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Research Objectives
              </h2>

              <ul className="space-y-3 text-gray-600">
                <li>• Develop automated vacuum navigation</li>
                <li>• Improve cleaning efficiency through robotics</li>
                <li>• Reduce human intervention in daily maintenance</li>
                <li>• Enhance user convenience through smart automation</li>
              </ul>

              {/* ===== Research Images (unchanged structure) ===== */}
              <div className="grid md:grid-cols-2 gap-6 mt-14">

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/cleansweep1.png"
                    alt="Matic Robot Design"
                    className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/cleansweep2.png"
                    alt="Matic Robot Testing"
                    className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                  />
                </div>

              </div>

            </div>



            {/* Technical Stack */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Technical Stack
              </h2>

              <ul className="space-y-3 text-gray-600">
                <li>• Vacuum Motor System</li>
                <li>• Autonomous Path Navigation</li>
                <li>• Embedded Microcontroller</li>
                <li>• Sensor-Based Obstacle Detection</li>
                <li>• Rechargeable Battery Module</li>
              </ul>
            </div>



            {/* Development Timeline */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Development Timeline
              </h2>

              <div className="space-y-6 text-gray-600">

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 01 – Concept & Vacuum Integration Design
                  </h4>
                  <p>
                    Automation planning, vacuum motor selection, structural layout design.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 02 – Hardware Assembly
                  </h4>
                  <p>
                    Vacuum system installation, mobility integration, power configuration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 03 – Autonomous Navigation Programming
                  </h4>
                  <p>
                    Path planning logic, sensor mapping, cleaning route optimization.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 04 – Testing & Smart Operation Deployment
                  </h4>
                  <p>
                    Efficiency validation, obstacle handling trials, final system calibration.
                  </p>
                </div>

              </div>
            </div>



            {/* Impact / Outcome */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-8">
                Impact / Outcome
              </h2>

              <div className="grid md:grid-cols-2 gap-10 text-sm">

                <div>
                  <h4 className="font-semibold text-black">Time Efficiency</h4>
                  <p className="text-gray-400 text-xs">USER IMPACT</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Auto Vacuuming</h4>
                  <p className="text-gray-400 text-xs">SYSTEM PERFORMANCE</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Smart Living</h4>
                  <p className="text-gray-400 text-xs">APPLICATION VALUE</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Reliable Automation</h4>
                  <p className="text-gray-400 text-xs">OPERATIONAL SUCCESS</p>
                </div>

              </div>
            </div>



            {/* Key Highlights */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Key Highlights
              </h2>

              {[
                "Automatic Vacuum Cleaning",
                "Autonomous Navigation",
                "Smart Home Integration",
                "Effortless Operation"
              ].map((item, i) => (
                <div
                  key={i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="bg-white border rounded-xl p-5 mb-4 cursor-pointer"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-black">{item}</p>
                    <span className="text-orange-500">
                      {open === i ? "−" : "+"}
                    </span>
                  </div>

                  {open === i && (
                    <p className="text-gray-500 text-xs mt-3">
                      Smart vacuum automation combining mobility intelligence
                      with efficient floor maintenance technology.
                    </p>
                  )}
                </div>
              ))}
            </div>

          </div>



          {/* ================= RIGHT STICKY PANEL ================= */}
          <div className="bg-white rounded-xl p-6 shadow-sm sticky top-32 h-fit">

            <h4 className="text-sm font-semibold border-b pb-4 mb-6 text-black">
              Project Details
            </h4>

            <div className="space-y-5 text-xs">

              <div>
                <p className="text-gray-400">Project</p>
                <p className="font-medium text-black">MATIC ROBOT</p>
              </div>

              <div>
                <p className="text-gray-400">Category</p>
                <p className="font-medium text-black">Smart Home Robotics</p>
              </div>

              <div>
                <p className="text-gray-400">Technology</p>
                <p className="font-medium text-black">
                  Embedded Control + Vacuum Automation
                </p>
              </div>

              <div>
                <p className="text-gray-400">Focus</p>
                <p className="font-medium text-black">
                  Intelligent Cleaning & Automation
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
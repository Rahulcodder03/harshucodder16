import { useState } from "react";

export default function Kiyara() {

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
            KIYARA
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Intelligence at the Core.
          </p>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
            Kiyara is a smart AI-driven robotic system built around logical decision-making and embedded architecture. Designed for stability and intelligent response.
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
                Kiyara emphasizes structured AI processing and durable mechanical design. It integrates embedded systems architecture with advanced logical automation for stable and intelligent robotic performance.
              </p>
            </div>



            {/* Research Objectives */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Research Objectives
              </h2>

              <ul className="space-y-3 text-gray-600">
                <li>• Develop AI-based robotic control unit</li>
                <li>• Integrate embedded system programming</li>
                <li>• Enhance structural strength with metal chassis</li>
                <li>• Improve logical decision-based automation</li>
              </ul>

              {/* ===== Research Images ===== */}
              <div className="grid md:grid-cols-2 gap-6 mt-14">

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/kiyara1.png"
                    alt="Kiyara Design"
                    className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/kiyara2.png"
                    alt="Kiyara Testing"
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
                <li>• Embedded Systems Architecture</li>
                <li>• AI-Based Processing Module</li>
                <li>• Metal Chassis Framework</li>
                <li>• Sensor Integration Systems</li>
                <li>• Motor Control Units</li>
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
                    Phase 01 – AI Architecture Planning
                  </h4>
                  <p>
                    System logic design, embedded structure planning, control framework setup.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 02 – Mechanical Fabrication
                  </h4>
                  <p>
                    Metal chassis construction, hardware assembly, sensor integration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 03 – AI Programming & System Integration
                  </h4>
                  <p>
                    Control algorithms implementation, AI data handling, motor system sync.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 04 – Performance Testing & Refinement
                  </h4>
                  <p>
                    Stability testing, response optimization, operational validation.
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
                  <h4 className="font-semibold text-black">AI Control Core</h4>
                  <p className="text-gray-400 text-xs">INTELLIGENT SYSTEM</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Structural Strength</h4>
                  <p className="text-gray-400 text-xs">ENGINEERING DESIGN</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Embedded Logic</h4>
                  <p className="text-gray-400 text-xs">TECHNICAL MILESTONE</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Cognitive Robotics</h4>
                  <p className="text-gray-400 text-xs">RESEARCH VALUE</p>
                </div>

              </div>
            </div>



            {/* Key Highlights */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Key Highlights
              </h2>

              {[
                "AI-Control Core",
                "Metal Structural Stability",
                "Embedded Systems Integration",
                "Intelligent Decision Framework"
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
                      Intelligent robotic architecture combining AI logic,
                      embedded systems, and mechanical strength for stable
                      automation.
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
                <p className="font-medium text-black">KIYARA</p>
              </div>

              <div>
                <p className="text-gray-400">Category</p>
                <p className="font-medium text-black">AI Robotics</p>
              </div>

              <div>
                <p className="text-gray-400">Technology</p>
                <p className="font-medium text-black">
                  Embedded Systems, AI Processing
                </p>
              </div>

              <div>
                <p className="text-gray-400">Focus</p>
                <p className="font-medium text-black">
                  Intelligent Automation Framework
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
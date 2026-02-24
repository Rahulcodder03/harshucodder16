import { useState } from "react";

export default function Cleansweep() {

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
            CLEANSWEEP
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Everyday Automation, Reimagined.
          </p>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
            CleanSweep is an autonomous floor-cleaning robot engineered to deliver practical automation in daily environments.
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
                CleanSweep is designed for efficiency and simplicity, reducing manual effort while maintaining consistent cleaning performance through intelligent mobility systems.
              </p>
            </div>



            {/* Research Objectives */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Research Objectives
              </h2>

              <ul className="space-y-3 text-gray-600">
                <li>• Develop autonomous indoor navigation</li>
                <li>• Optimize dust & debris removal mechanism</li>
                <li>• Create user-friendly automation system</li>
                <li>• Implement smart mobility algorithms</li>
              </ul>

              {/* ===== Research Images ===== */}
              <div className="grid md:grid-cols-2 gap-6 mt-14">

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/cleansweep1.png"
                    alt="Cleansweep Design"
                    className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/cleansweep2.png"
                    alt="Cleansweep Testing"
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
                <li>• Microcontroller-Based Control</li>
                <li>• Motor Driver System</li>
                <li>• Cleaning Brush Mechanism</li>
                <li>• Battery Power System</li>
                <li>• Basic Sensor Navigation Module</li>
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
                    Phase 01 – Mechanical Design & Planning
                  </h4>
                  <p>
                    Cleaning mechanism blueprint, navigation structure design.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 02 – Hardware Assembly
                  </h4>
                  <p>
                    Motor driver setup, brush system integration, battery configuration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 03 – Navigation Programming
                  </h4>
                  <p>
                    Autonomous movement logic, obstacle avoidance calibration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 04 – Field Testing & Optimization
                  </h4>
                  <p>
                    Indoor trials, cleaning efficiency tuning, usability refinement.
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
                  <h4 className="font-semibold text-black">Effortless Cleaning</h4>
                  <p className="text-gray-400 text-xs">USER BENEFIT</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Smart Navigation</h4>
                  <p className="text-gray-400 text-xs">TECHNICAL RESULT</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Practical Automation</h4>
                  <p className="text-gray-400 text-xs">APPLICATION VALUE</p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">Home Robotics</h4>
                  <p className="text-gray-400 text-xs">INNOVATION IMPACT</p>
                </div>

              </div>
            </div>



            {/* Key Highlights */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Key Highlights
              </h2>

              {[
                "Autonomous Indoor Navigation",
                "Efficient Cleaning System",
                "Compact Practical Design",
                "Smart Everyday Robotics"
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
                      Practical robotics solution focused on automation efficiency,
                      navigation intelligence, and everyday usability.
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
                <p className="font-medium text-black">CLEANSWEEP</p>
              </div>

              <div>
                <p className="text-gray-400">Category</p>
                <p className="font-medium text-black">Home Automation Robotics</p>
              </div>

              <div>
                <p className="text-gray-400">Technology</p>
                <p className="font-medium text-black">
                  Microcontroller, Motor Drivers, Sensors
                </p>
              </div>

              <div>
                <p className="text-gray-400">Focus</p>
                <p className="font-medium text-black">
                  Autonomous Cleaning & Smart Mobility
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
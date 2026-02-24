import { useState } from "react";

export default function KROVER() {

  const [open, setOpen] = useState(null);

  return (
    <div className="w-full overflow-hidden bg-[#f2f2f2]">

      {/* ================= HERO ================= */}
      <section className="relative bg-black text-white pt-44 pb-36 text-center">

        <div className="absolute inset-0 flex items-start justify-center opacity-20 pointer-events-none">
          <div className="w-[700px] h-[300px] bg-white/10 rounded-b-full blur-2xl mt-16"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            PROJECT K ROVER
          </h1>

          <p className="mt-6 text-gray-300 text-lg">
            Engineering Intelligence. Designing the Future.
          </p>

          <p className="mt-6 text-gray-400 text-sm leading-relaxed">
            From inspired prototypes to real-world robotic systems, our projects push the boundaries of AI, automation, and human–machine interaction.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-white/20"></div>
      </section>



      {/* ================= IMAGE ================= */}
      <div className="-mt-20 mb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <img
            src="/images/work1.png"
            alt="project"
            className="rounded-2xl w-full h-[360px] object-cover shadow-xl"
          />
        </div>
      </div>



      {/* ================= MAIN CONTENT ================= */}
      <section className="px-6 pb-32">

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-16">

          {/* LEFT CONTENT */}
          <div className="md:col-span-2">

            {/* Overview */}
            <h2 className="text-xl font-semibold text-black mb-4">
              Overview
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed mb-10">
              Inspired by India’s Chandrayaan-3 mission, Project K Rover translates space exploration concepts into an autonomous terrain analysis prototype. Designed to simulate planetary surface exploration, the rover combines environmental sensing with intelligent navigation.
            </p>


            {/* Research Objectives */}
            <h3 className="text-lg font-semibold text-black mb-4">
              Research Objectives
            </h3>

            <ul className="space-y-2 text-gray-600 text-sm mb-10">
              <li>• Develop a terrain-aware robotic prototype</li>
              <li>• Integrate real-time soil analysis systems</li>
              <li>• Implement obstacle detection for autonomous mobility</li>
              <li>• Demonstrate applied sensor-based robotics in education & research</li>
            </ul>


            {/* Research Images */}
            <div className="grid md:grid-cols-2 gap-6 mt-14 mb-16">

              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/krover1.png"
                  alt="K Rover Research"
                  className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                />
              </div>

              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/krover2.png"
                  alt="K Rover Testing"
                  className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                />
              </div>

            </div>

            {/* Impact */}
            <h3 className="text-lg font-semibold text-black mb-6">
              Impact / Outcome
            </h3>

            <div className="grid grid-cols-2 gap-6 mb-12 text-sm">

              <div>
                <h4 className="font-semibold text-black">STEM Advancement</h4>
                <p className="text-gray-400 text-xs">EDUCATIONAL IMPACT</p>
              </div>

              <div>
                <h4 className="font-semibold text-black">Autonomous Terrain</h4>
                <p className="text-gray-400 text-xs">TECHNICAL RESULT</p>
              </div>

              <div>
                <h4 className="font-semibold text-black">Smart Sensing</h4>
                <p className="text-gray-400 text-xs">SYSTEM PERFORMANCE</p>
              </div>

              <div>
                <h4 className="font-semibold text-black">Applied Robotics</h4>
                <p className="text-gray-400 text-xs">RESEARCH VALUE</p>
              </div>

            </div>


            {/* Timeline */}
            <h3 className="text-lg font-semibold text-black mb-6">
              Development Timeline
            </h3>

            <div className="space-y-6 text-sm text-gray-600 mb-12">

              <div>
                <h4 className="font-semibold text-black">
                  Phase 01 – Research & Concept Design
                </h4>
                <p className="mt-2">
                  Mission inspiration analysis, terrain simulation planning, system architecture design.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-black">
                  Phase 02 – Hardware Integration
                </h4>
                <p className="mt-2">
                  Chassis assembly, soil moisture sensor setup, ultrasonic sensor integration.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-black">
                  Phase 03 – Programming & Calibration
                </h4>
                <p className="mt-2">
                  Microcontroller coding, navigation logic implementation, sensor calibration.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-black">
                  Phase 04 – Testing & Deployment
                </h4>
                <p className="mt-2">
                  Autonomous terrain trials, obstacle validation, final prototype optimization.
                </p>
              </div>

            </div>


            {/* Technical Stack */}
            <h3 className="text-lg font-semibold text-black mb-4">
              Technical Stack
            </h3>

            <ul className="space-y-2 text-gray-600 text-sm mb-10">
              <li>• Arduino / Embedded Microcontroller</li>
              <li>• Soil Moisture Sensor</li>
              <li>• Ultrasonic Sensor (Obstacle Detection)</li>
              <li>• Motor Driver Modules</li>
              <li>• Chassis + Wheel Mobility System</li>
            </ul>


            {/* Key Highlights Accordion */}
            <h3 className="text-lg font-semibold text-black mb-4">
              Key Highlights
            </h3>

            {[
              "Autonomous Navigation",
              "Soil Analysis Integration",
              "Obstacle Detection System",
              "Space-Inspired Robotics Design"
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => setOpen(open === i ? null : i)}
                className="bg-white border rounded-xl p-4 mb-3 cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-black">{item}</p>
                  <span className="text-orange-500">
                    {open === i ? "−" : "+"}
                  </span>
                </div>

                {open === i && (
                  <p className="text-gray-500 text-xs mt-3">
                    Advanced robotics implementation combining embedded systems,
                    real-time sensing and autonomous decision-making.
                  </p>
                )}
              </div>
            ))}

          </div>


          {/* RIGHT PANEL */}
          <div className="bg-white rounded-xl p-6 shadow-sm sticky top-32 h-fit">

            <h4 className="text-sm font-semibold border-b pb-4 mb-6 text-black">
              Project Details
            </h4>

            <div className="space-y-5 text-xs">

              <div>
                <p className="text-gray-400">Project</p>
                <p className="font-medium text-black">PROJECT K ROVER</p>
              </div>

              <div>
                <p className="text-gray-400">Category</p>
                <p className="font-medium text-black">Robotics Research</p>
              </div>

              <div>
                <p className="text-gray-400">Technology</p>
                <p className="font-medium text-black">
                  Arduino, Sensors, Embedded Systems
                </p>
              </div>

              <div>
                <p className="text-gray-400">Focus</p>
                <p className="font-medium text-black">
                  Autonomous Terrain Exploration
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
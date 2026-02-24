import { useState } from "react";

export default function Sabrika() {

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
            SABRIKAA
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Where Robotics Meets Human Expression
          </p>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
            SABRIKAA is a second-generation humanoid robot designed for expressive interaction and autonomous movement.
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
                SABRIKAA represents the fusion of robotics, digital fabrication, and AI-driven human interaction systems. Designed for expressive movement and public deployment, it demonstrates the future of humanoid engineering.
              </p>
            </div>



            {/* Research Objectives */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Research Objectives
              </h2>

              <ul className="space-y-3 text-gray-600">
                <li>• Develop articulated humanoid motion</li>
                <li>• Implement gesture-based interaction</li>
                <li>• Explore 3D-printed structural engineering</li>
                <li>• Combine entertainment robotics with AI programming</li>
              </ul>
            </div>


            {/* Research Images */}
            <div className="grid md:grid-cols-2 gap-6 mt-14 mb-16">

              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/sabrika1.png"
                  alt="Sabrikaa Design"
                  className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                />
              </div>

              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/sabrika2.png"
                  alt="Sabrikaa Deployment"
                  className="w-full h-[260px] object-cover transition duration-700 hover:scale-105"
                />
              </div>

            </div>


            {/* Development Timeline */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Development Timeline
              </h2>

              <div className="space-y-6 text-gray-600">

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 01 – Structural Design & 3D Modeling
                  </h4>
                  <p>
                    Humanoid architecture planning, digital modeling, mechanical layout design.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 02 – Fabrication & Assembly
                  </h4>
                  <p>
                    3D printing of body parts, servo motor installation, structural assembly.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 03 – Programming & Motion Mapping
                  </h4>
                  <p>
                    Python coding, gesture synchronization, movement calibration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-black">
                    Phase 04 – Public Demonstration & Optimization
                  </h4>
                  <p>
                    Performance testing, interaction tuning, real-world deployment showcase.
                  </p>
                </div>

              </div>
            </div>



            {/* Key Highlights */}
            <div>
              <h2 className="text-2xl font-semibold text-black mb-6">
                Key Highlights
              </h2>

              {[
                "Full 3D-Printed Body",
                "Articulated Gesture Control",
                "Autonomous Movement",
                "Interactive Media Display"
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
                      Advanced robotics integration combining mechanical precision,
                      embedded systems, and AI-driven expressive interaction.
                    </p>
                  )}
                </div>
              ))}
            </div>

          </div>



          {/* ================= RIGHT PANEL (STICKY) ================= */}
          <div className="bg-white rounded-xl p-6 shadow-sm sticky top-32 h-fit">

            <h4 className="text-sm font-semibold border-b pb-4 mb-6 text-black">
              Project Details
            </h4>

            <div className="space-y-5 text-xs">

              <div>
                <p className="text-gray-400">Project</p>
                <p className="font-medium text-black">SABRIKAA</p>
              </div>

              <div>
                <p className="text-gray-400">Category</p>
                <p className="font-medium text-black">Humanoid Robotics</p>
              </div>

              <div>
                <p className="text-gray-400">Technology</p>
                <p className="font-medium text-black">
                  Python, Arduino, 3D Printing
                </p>
              </div>

              <div>
                <p className="text-gray-400">Focus</p>
                <p className="font-medium text-black">
                  Expressive AI & Gesture Interaction
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import Team from "../components/Team";
import KROVER from "./KROVER";



const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export default function SinglePortfolio() {
    const { slug } = useParams();

    return (
        <div className="w-full overflow-hidden bg-black text-white">

            {/* ================= HERO ================= */}
            <section className="relative pt-36 pb-40">

                {/* Animated Star */}
                <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none"
                >
                    <div className="text-[420px] select-none">✦</div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className="relative z-10 text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-semibold tracking-tight capitalize">
                        {slug?.replace(/-/g, " ")}
                    </h1>
                </motion.div>
            </section>

            {/* ================= IMAGE ================= */}
            <section className="bg-[#111] py-20">
                <div className="max-w-5xl mx-auto px-6">
                    <img
                        src="/images/work1.png"
                        alt="project"
                        className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
                    />
                </div>
            </section>

            {/* ================= DESCRIPTION ================= */}

            <div className="w-full overflow-hidden">

                {/* HERO */}
                <section className="relative bg-black text-white pt-44 pb-44 text-center">

                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                        <div className="text-[420px] select-none">✦</div>
                    </div>

                    <div className="relative z-10">
                        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
                            PROJECT K ROVER
                        </h1>

                        <p className="mt-6 text-lg text-gray-300">
                            Engineering Intelligence. Designing the Future.
                        </p>

                        <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
                            From inspired prototypes to real-world robotic systems, our projects push the boundaries of AI, automation, and human–machine interaction.
                        </p>
                    </div>

                </section>

                {/* CONTENT */}
                <section className="bg-[#f4f4f4] py-32 px-6">

                    <div className="max-w-6xl mx-auto space-y-24">

                        <div>
                            <h2 className="text-3xl font-semibold text-black mb-6">
                                Overview
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                Inspired by India’s Chandrayaan-3 mission, Project K Rover translates space exploration concepts into an autonomous terrain analysis prototype. Designed to simulate planetary surface exploration, the rover combines environmental sensing with intelligent navigation.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-semibold text-black mb-6">
                                Research Objectives
                            </h2>
                            <ul className="space-y-3 text-gray-600">
                                <li>• Develop a terrain-aware robotic prototype</li>
                                <li>• Integrate real-time soil analysis systems</li>
                                <li>• Implement obstacle detection for autonomous mobility</li>
                                <li>• Demonstrate applied sensor-based robotics in education & research</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-3xl font-semibold text-black mb-10">
                                Development Timeline
                            </h2>

                            <div className="space-y-6 text-gray-600">

                                <div>
                                    <h4 className="font-semibold text-black">
                                        Phase 01 – Research & Concept Design
                                    </h4>
                                    <p>
                                        Mission inspiration analysis, terrain simulation planning, system architecture design.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-black">
                                        Phase 02 – Hardware Integration
                                    </h4>
                                    <p>
                                        Chassis assembly, soil moisture sensor setup, ultrasonic sensor integration.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-black">
                                        Phase 03 – Programming & Calibration
                                    </h4>
                                    <p>
                                        Microcontroller coding, navigation logic implementation, sensor calibration.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-black">
                                        Phase 04 – Testing & Deployment
                                    </h4>
                                    <p>
                                        Autonomous terrain trials, obstacle validation, final prototype optimization.
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>

                </section>

            </div>
            <Team />
            <KROVER/>
        </div>
    );
}
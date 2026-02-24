import { motion } from "framer-motion";
import Works from "../components/Works";
import Team from "../components/Team";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function About() {
  return (
    <div className="w-full overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative bg-black text-white pt-36 pb-40">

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
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Company Cases
          </h1>
        </motion.div>
      </section>


      {/* ================= WHITE SECTION ================= */}
      <section className="bg-[#f4f4f4] pt-20 pb-20">

        {/* Floating Image */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto px-6 -mt-20 mb-16 relative z-20"
        >
          <img
            src="/images/gururobo-1.JPG"
            alt="portfolio"
            className="rounded-3xl shadow-xl w-full h-[360px] object-cover"
          />
        </motion.div>

      </section>

      {/* ================= WORKS ================= */}
      <div className="bg-black">
        <Works />
      </div>

      {/* ================= TEAM ================= */}
      <Team />

    </div>
  );
}
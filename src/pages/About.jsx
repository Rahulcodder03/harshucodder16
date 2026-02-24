import { motion } from "framer-motion";
import Team from "../components/Team";
import ExploreServices from "../components/ExploreServices";
import WorkLogos from "../components/WorkLogos";


const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function About() {
  return (
    <div className="w-full overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative bg-black text-white pt-40 pb-72">

        {/* Animated Star */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none"
        >
          <div className="text-[520px] select-none">✦</div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
            About Company
          </h1>
        </motion.div>
      </section>


      {/* ================= WHITE SPLIT SECTION ================= */}
      <section className="bg-[#f4f4f4] pt-32 pb-32">

        {/* Floating Image */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto px-6 -mt-64 mb-24 relative z-20"
        >
          <img
            src="/images/abouthero.avif"
            alt="about"
            className="rounded-3xl shadow-2xl w-full h-[380px] object-cover"
          />
        </motion.div>

        <div className="max-w-6xl mx-auto px-6">

          {/* Agenzi Split Layout */}
          <div className="grid md:grid-cols-2 gap-20 items-start mb-24">

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="text-orange-500 mb-4 text-2xl">✦</div>

              <h2 className="text-4xl md:text-5xl font-semibold leading-tight text-black">
                We Engineer the Future of <br />  Intelligent Machines.
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-gray-500 leading-relaxed text-lg">
                 <br /> <br />   <br /> 
              We don’t follow automation trends.
              We build what comes next.
              From humanoid robotics to autonomous drone systems and custom AI-driven machines, we design technologies that think, adapt, and evolve in the real world.
              <br /> <br />        This isn’t robotics as a service. <br /> 
              This is robotics as a revolution.
            </motion.p>
          </div>


          {/* Magnetic Cards */}
          <div className="grid md:grid-cols-3 gap-12">

            {[
              { title: "MISSION", text: "To push the boundaries of artificial intelligence and mechanical engineering.We build machines that don’t just execute commands — " },
              {
                title: "OUR VISION", text: "To lead the next era of robotics by building autonomous systems that think, adapt, and evolve — seamlessly integrating intelligence into everyday environments."
              },
              { title: "VALUE & GOAL", text: "Driven by innovation, precision, and integrity, we build scalable AI-powered robotics that enable organizations to move smarter, faster, and beyond limits.." }
            ].map((item, i) => (
              <MagneticCard key={i} item={item} />
            ))}

          </div>

        </div>
      </section>

      {/* PREMIUM ANIMATED TIMELINE */}
      

      <WorkLogos />

      {/* TEAM */}
      <Team />

      {/* SERVICES CTA */}
      <ExploreServices />

 


    </div>
  );
}


/* ================= MAGNETIC CARD COMPONENT ================= */
function MagneticCard({ item }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition cursor-pointer"
    >
      <h4 className="text-orange-500 text-sm tracking-widest mb-5">
        {item.title}
      </h4>

      <p className="text-gray-500 leading-relaxed">
        {item.text}
      </p>
    </motion.div>
  );
}
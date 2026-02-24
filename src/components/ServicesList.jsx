import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Humanoid Robotics",
    desc: "Designing intelligent humanoid robots engineered to think, interact, and operate in real-world environments. Built with advanced AI integration and precision mechanics."
  },
  {
    title: "AI & Robotics Lab",
    desc: "A research-driven innovation lab focused on developing next-generation automation systems. Where artificial intelligence meets real-world engineering."
  },
  {
    title: "UI / UX & Web Designing",
    desc: "Creating intuitive digital experiences that blend technology with human-centered design. We design interfaces that are intelligent, scalable, and impactful."
  },
  {
    title: "Custom Robotics",
    desc: "From concept to deployment, we build tailored robotic systems designed to solve specific industrial and institutional challenges."
  },
  {
    title: "Drone & Aeromodelling",
    desc: "Advanced unmanned aerial systems built using aerodynamics and control technologies. Enabling aerial photography, surveillance, mapping, and aerospace innovation."
  },
  {
    title: "3D Design & Printing",
    desc: "Precision CAD modeling transformed into physical objects through additive manufacturing. Driving rapid prototyping, customization, and cost-effective production."
  }
];

export default function ServicesList() {
  return (
    <section className="bg-[#f5f5f5] py-32">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-semibold text-center text-black mb-20 tracking-tight">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group border border-gray-200 rounded-xl p-10 bg-white hover:border-black transition-all duration-300"
            >
              <div className="text-orange-500 text-xl mb-6">✦</div>

              <h3 className="text-2xl font-semibold text-black mb-4 leading-snug">
                {service.title}
              </h3>

              <p className="text-gray-500 mb-8 leading-relaxed">
                {service.desc}
              </p>

              <Link
                to="/single-service"
                className=""
              >
             
               
              </Link>
            </motion.div>
          ))}

        </div>

        <div className="flex justify-center mt-20">
          <button className="bg-orange-600 text-white px-8 py-3 rounded-xl hover:bg-orange-700 transition">
            Load More
          </button>
        </div>

      </div>
    </section>
  );
}
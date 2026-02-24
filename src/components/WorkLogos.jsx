import { motion } from "framer-motion";

const logos = [
  "/logos/bansal.jpeg",
  "/logos/bhis.png",
  "/logos/mist.png",
  "/logos/dwps.png",
  "/logos/svs.jpeg",
 
];

export default function WorkLogos() {
  return (
    <section className="bg-transparent py-32">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold mb-20"
        >
          Companies We Work With
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-12 items-center opacity-70">
          {logos.map((logo, i) => (
            <motion.img
              key={i}
              src={logo}
              alt="company"
              whileHover={{ scale: 1.15 }}
              className="mx-auto grayscale hover:grayscale-0 transition duration-500"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
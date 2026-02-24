import { motion } from "framer-motion";

const awards = [
  { img: "/awards/award1.jpg", name: "Best Robotics Startup", year: "2021" },
  { img: "/awards/award2.jpg", name: "AI Innovation Award", year: "2022" },
  { img: "/awards/award3.jpg", name: "Tech Excellence Award", year: "2022" },
  { img: "/awards/award4.jpg", name: "Automation Leader Award", year: "2023" },
  { img: "/awards/award5.jpg", name: "Web3 Innovation Award", year: "2023" },
  { img: "/awards/award6.jpg", name: "Startup Growth Award", year: "2023" },
  { img: "/awards/award7.jpg", name: "Industry Impact Award", year: "2024" },
  { img: "/awards/award8.jpg", name: "Global Tech Award", year: "2024" },
  { img: "/awards/award9.jpg", name: "AI Research Award", year: "2024" },
  { img: "/awards/award10.jpg", name: "Innovation Excellence", year: "2024" },
];

export default function Achievements() {
  return (
    <section className="bg-[#f8f8f8] py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-center mb-6 text-black"
        >
          Our Awards & Achievements
        </motion.h2>

        <p className="text-center text-gray-500 mb-20 max-w-2xl mx-auto">
          Recognized globally for innovation and excellence in robotics and technology.
        </p>

        {/* Award Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">

          {awards.map((award, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition text-center cursor-pointer"
            >
              {/* Image */}
              <img
                src={award.img}
                alt={award.name}
                className="w-full h-28 object-contain mb-6 grayscale hover:grayscale-0 transition duration-500"
              />

              {/* Award Name */}
              <h4 className="text-sm font-semibold text-black">
                {award.name}
              </h4>

              {/* Year */}
              <p className="text-xs text-gray-400 mt-2">
                {award.year}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
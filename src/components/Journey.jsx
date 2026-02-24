import { motion } from "framer-motion";

const events = [
  { year: "2021", text: "Company founded with robotics vision." },
  { year: "2022", text: "Expanded into AI & automation systems." },
  { year: "2023", text: "Won startup innovation awards." },
  { year: "2024", text: "Global partnerships established." }
];

export default function Journey() {
  return (
    <section className="bg-black text-white py-32">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl text-center mb-20 font-semibold">
          Our Journey
        </h2>

        <div className="relative border-l border-gray-700 ml-6 space-y-16">

          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative pl-10"
            >
              <div className="absolute -left-3 top-2 w-6 h-6 bg-orange-500 rounded-full" />

              <h3 className="text-xl font-semibold">
                {event.year}
              </h3>

              <p className="text-gray-400 mt-2">
                {event.text}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
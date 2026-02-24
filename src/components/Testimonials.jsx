import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="relative h-[735px] bg-[#F4F4F4] overflow-hidden">

      {/* ROTATING GREY STAR */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute left-24 top-78 text-[130px] text-gray-300"
      >
        ✦
      </motion.div>

      {/* ROTATING ORANGE STAR */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 -translate-x-1/2 top-60 text-orange-500 text-[60px]"
      >
        ✦
      </motion.div>

      {/* NOTES AREA */}
      <div className="relative h-[420px] mt-20">

        {/* CENTER → TOP NOTE */}
        <motion.div
          initial={{ top: "50%", left: "50%", x: "-50%", y: "-50%", opacity: 0 }}
          whileInView={{ top: "10px", left: "80%", opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="bg-white rounded-2xl shadow-md px-6 py-4 w-[340px] rotate-[-2deg]"
          >
            <p className="text-gray-800 text-sm mb-3">
              From concept to execution, their custom robotics solutions were delivered with precision and professionalism. The team understands both innovation and real-world implementation."
            </p>
            <div className="text-sm font-medium text-gray-600">
              Arjun Verma
            </div>
          </motion.div>
        </motion.div>

        {/* LEFT NOTE (closer) */}
        <motion.div
          initial={{ top: "50%", left: "50%", x: "-50%", y: "-50%", opacity: 0 }}
          whileInView={{ top: "70px", left: "22%", opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="absolute"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="bg-white rounded-2xl shadow-md px-6 py-4 w-[360px] rotate-[-6deg]"
          >
            <p className="text-gray-800 text-sm mb-3">
              "Their humanoid robotics program has completely transformed how our students experience technology. The hands-on AI and robotics exposure has made learning future-ready and practical."
            </p>
            <div className="text-sm font-medium text-gray-600">
              Dr. Rajeev Sharma
              Founder, DPS School Dhar
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT NOTE (closer) */}
        <motion.div
          initial={{ top: "50%", left: "50%", x: "-50%", y: "-50%", opacity: 0 }}
          whileInView={{ top: "90px", right: "22%", left: "auto", opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="absolute"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="bg-white rounded-2xl shadow-md px-6 py-4 w-[360px] rotate-[6deg]"
          >
            <p className="text-gray-800 text-sm mb-3">
              What sets them apart is their deep AI integration with robotics. Their lab doesn't just build machines — they build intelligent systems that evolve with use."
            </p>
            <div className="text-sm font-medium text-gray-600">
              Ritika Nair
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* TEXT BOTTOM */}
      <div className="absolute bottom-68 left-1/2 -translate-x-1/2 text-center max-w-3xl">
        <h2 className="text-5xl font-semibold text-black leading-tight mb-4">
          Our clients can’t <br /> say enough about Us.
        </h2>

        <p className="text-gray-500 text-lg">
          Take a look for yourself. No Slack messages were harmed
          in the making of this component.
        </p>
      </div>

      {/* LOGOS */}
      <div className="absolute bottom-48 left-1/2 -translate-x-1/2 flex gap-14 opacity-70">
        <img src="/logos/logos1.svg" className="h-6" />
        <img src="/logos/logos2.svg" className="h-6" />
        <img src="/logos/logos3.svg" className="h-6" />
      </div>

    </section>
  );
}
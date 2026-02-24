export default function ExploreServices() {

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
      desc: "Precision CAD modeling transformed into physical objects through additive manufacturing. Driving rapid prototyping and cost-effective production."
    }
  ];

  return (
    <section className="bg-[#f4f4f4] py-24 px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5 items-start">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src="/images/sevices.avif"
            alt="services"
            className="rounded-2xl w-[440px] h-[580px] object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>

          {/* Heading */}
          <div className="mb-12">
            <div className="text-orange-500 mb-2 text-base">✦</div>
            <h2 className="text-3xl font-semibold text-black tracking-tight">
              Explore Our Services
            </h2>
          </div>

          {/* Services List */}
          <div className="space-y-6">

            {services.map((service, i) => (
              <div
                key={i}
                className="group border-b border-gray-200 pb-1"
              >
                <h3 className="text-base font-semibold text-black mb-2 relative inline-block">
                  {service.title}

                  {/* Underline Hover Effect */}
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-orange-500 w-0 group-hover:w-full transition-all duration-500 ease-out"></span>
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed mt-2">
                  {service.desc}
                </p>

              </div>
            ))}

          </div>

          {/* Button */}
          <button className="mt-8 border border-black rounded-xl px-6 py-2 text-sm text-black hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
            More Service →
          </button>

        </div>

      </div>

    </section>
  );
}
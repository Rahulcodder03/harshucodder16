export default function LabSection() {
  return (
    <section className="bg-black text-white py-32">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        <div>
          <h2 className="text-4xl font-semibold mb-6">
            Robotics Lab & Humanoid Innovation
          </h2>
          <p className="text-gray-400 leading-relaxed">
            We design advanced robotics labs and humanoid systems
            that empower education, research and industrial automation.
          </p>
        </div>

        <img
          src="/images/6.jpg"
          alt="lab"
          className="rounded-3xl shadow-2xl"
        />

      </div>
    </section>
  );
}
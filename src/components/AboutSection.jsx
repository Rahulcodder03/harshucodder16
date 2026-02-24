export default function AboutSection() {
  return (
    <section className="bg-[#f3f3f3] text-black py-28 px-6">

      {/* HEADING */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-orange-500 text-2xl mb-6">✦</div>
        <h2 className="font-clash text-xl md:text-6xl font-semibold">
          Industry-recognized <span className="text-orange-500">AI & Robotics Lab</span>
        </h2>
        <p className="font-satoshi text-gray-500 text-lg">
          , driven to redefine intelligent automation.
          We transform bold engineering ideas into humanoid robots, custom robotics systems, and advanced drone technologies.

          Our research-driven approach combines artificial intelligence, mechanical precision, and real-world testing to deliver machines that don’t just function — they evolve.
        </p>
      </div>

      {/* IMAGE */}
      <div className="max-w-6xl mx-auto mt-16">
        <img
          src="/images/team.png"
          alt="team"
          className="rounded-2xl w-full object-cover shadow-xl"
        />
      </div>

      {/* STATS */}
      <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

        {/* CARD 1 */}
        <div className="border-r border-gray-300 md:pr-10">
          <div className="text-orange-500 text-xl mb-4">◻</div>
          <p className="text-gray-500">Engineering Excellence</p>
          <h3 className="text-5xl font-semibold mt-3">50+</h3>
          <p className="text-gray-500 mt-2">Dedicated Robotics & AI Teams</p>
        </div>

        {/* CARD 2 */}
        <div className="border-r border-gray-300 md:px-10">
          <div className="text-orange-500 text-xl mb-4">◻</div>
          <p className="text-gray-500">Innovation in Action</p>
          <h3 className="text-5xl font-semibold mt-3">10+</h3>
          <p className="text-gray-500 mt-2">Advanced Robotics Deployments</p>
        </div>

        {/* CARD 3 */}
        <div className="md:pl-10">
          <div className="text-orange-500 text-xl mb-4">◻</div>
          <p className="text-gray-500">Industry Trust</p>
          <h3 className="text-5xl font-semibold mt-3">60+</h3>
          <p className="text-gray-500 mt-2">Brands Empowered with Intelligent Automation</p>
        </div>

      </div>
    </section>
  );
}
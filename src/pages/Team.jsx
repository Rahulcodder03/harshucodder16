import Star from "../components/Star";

export default function Team() {
  return (
    <section className="bg-black text-white min-h-screen overflow-hidden relative">
      
      <Star />

      <div className="pt-40 pb-20 text-center relative z-10">
        <h1 className="text-5xl sm:text-7xl lg:text-[90px] font-bold tracking-tight">
          Our Team
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24 relative z-10">
        <img
          src="/images/TEAM.webp"
          alt="team"
          className="w-full rounded-3xl object-cover"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-32 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {["John", "Emma", "Michael"].map((name, i) => (
          <div key={i} className="bg-[#111] p-8 rounded-2xl hover:bg-[#1a1a1a] transition">
            <div className="h-64 bg-gray-800 rounded-xl mb-6" />
            <h3 className="text-2xl font-semibold">{name}</h3>
            <p className="text-gray-400 mt-2">Creative Developer</p>
          </div>
        ))}
      </div>
    </section>
  );
}
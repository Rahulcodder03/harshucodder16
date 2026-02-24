export default function CTA() {
  return (
    <section className="relative w-full h-[520px] overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <img
        src="/images/CTA.jpg"
        alt="cta"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-between px-10">

        {/* LEFT TEXT */}
        <h2 className="text-white text-[70px] font-semibold tracking-tight">
          Let’s chat!
        </h2>

        {/* BUTTON */}
        <button className="bg-white text-black px-7 py-4 rounded-xl font-medium hover:bg-orange-500 hover:text-white transition flex items-center gap-3">
          Get In Touch →
        </button>

      </div>
    </section>
  );
}
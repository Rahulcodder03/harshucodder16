import RequestSection from "../components/RequestSection";

export default function Contact() {
  return (
    <div className="w-full">

      {/* ================= BLACK SECTION ================= */}
      <section className="relative bg-black text-white pt-40 pb-56">

        {/* background star */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="text-[520px] select-none">✦</div>
        </div>

        {/* heading */}
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold">
            Get in touch
          </h1>
        </div>

      </section>


      {/* ================= WHITE SECTION ================= */}
      <section className="relative bg-[#f4f4f4] pt-40 pb-32">

        {/* MAP (floating between black & white) */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-40 w-[85%] max-w-6xl z-20">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18..."
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="map"
            ></iframe>
          </div>
        </div>


        {/* CONTENT BELOW MAP */}
        <div className="max-w-6xl mx-auto px-6 pt-60 grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGE */}
          <div>
            <img
              src="/images/contactimage.avif"
              alt="contact"
              className="rounded-2xl shadow-xl w-full h-[450px] object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>

            <div className="text-orange-500 mb-4">✦</div>

            <h2 className="text-4xl font-semibold text-black mb-6">
              Choose our excellent company services
            </h2>

            <p className="text-gray-500 mb-10">
              We offer a wide range of digital marketing services that cater to
              businesses of all sizes.
            </p>

            <div className="space-y-8">

              <div>
                <h4 className="text-black font-semibold">gururobos@gmail.com</h4>
                <p className="text-gray-500 text-sm">
                  Media strategy encapsulates your intentions.
                </p>
              </div>

              <div>
                <h4 className="text-black font-semibold">
                  +91 9806182058 <br/> +91 9131872190
                </h4>
                <p className="text-gray-500 text-sm">
                  Media strategy encapsulates your intentions.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      <RequestSection />
    </div>
  );
}


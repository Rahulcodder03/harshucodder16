export default function RequestSection() {
  return (
    <section className="bg-[#f4f4f4] py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-start">

        {/* LEFT CONTENT */}
        <div>
          <div className="text-orange-500 mb-6 text-xl">✦</div>

          <h2 className="text-5xl font-semibold text-black leading-tight mb-8">
            Let’s Build the  <br /> Future Together
          </h2>

          <p className="text-gray-500 leading-relaxed mb-10 max-w-md">
            Have an idea in robotics, AI, drones, or intelligent automation?<br /> <br />
            We transform ambitious concepts into high-performance intelligent systems — from humanoid robots and custom automation to drone engineering and 3D innovation.<br />
            <br />If you're ready to innovate, scale, or collaborate —
            let’s make it happen.

          </p>

          <div className="flex items-center gap-4">
            <div className="bg-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full">
              ☎
            </div>
            <div>
              <p className="text-black font-semibold">📞 +91 9806182058</p>
              <p className="text-gray-400 text-sm">gururobos@gmail.com</p>
            </div>
          </div>
        </div>


        {/* RIGHT FORM */}
        <div className="bg-white p-10 rounded-2xl shadow-xl">

          <form className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-gray-500 tracking-wide">
                  FULL NAME
                </label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 tracking-wide">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>


            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-gray-500 tracking-wide">
                  PHONE NUMBER
                </label>
                <input
                  type="text"
                  placeholder="+(00) 000 000 000 0"
                  className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 tracking-wide">
                  SUBJECT
                </label>
                <select className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:ring-2 focus:ring-orange-500 outline-none">
                  <option>Select your services</option>
                  <option>UI/UX Design</option>
                  <option>Web Development</option>
                  <option>Branding</option>
                </select>
              </div>
            </div>


            <div>
              <label className="text-xs text-gray-500 tracking-wide">
                MESSAGE
              </label>
              <textarea
                rows="5"
                placeholder="Type Here"
                className="w-full mt-2 p-4 rounded-lg bg-[#f4f4f4] focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl transition-all duration-300"
            >
              Submit →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
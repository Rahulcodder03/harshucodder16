{/* ================= CONTACT FORM SECTION ================= */}
<section className="bg-[#f4f4f4] py-32">

  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20">

    {/* LEFT CONTENT */}
    <div>

      <div className="text-orange-500 mb-6 text-xl">✦</div>

      <h2 className="text-4xl md:text-5xl font-semibold text-black mb-8 leading-tight">
        Let’s talk! if you have any project
      </h2>

      <p className="text-gray-500 leading-relaxed mb-10">
        Turn bold ideas into impactful brand experiences with the handiwork
        and help of our collective bunch. Front's AI-powered CX platform
        gives your team superpowers.
      </p>

      <div className="flex items-center gap-4">
        <div className="text-orange-500 text-xl">☎</div>
        <div>
          <h4 className="text-black font-semibold">+(123) 456 789 00</h4>
          <p className="text-gray-400 text-sm">Phone number</p>
        </div>
      </div>

    </div>


    {/* RIGHT FORM */}
    <div className="bg-white p-10 rounded-2xl shadow-xl">

      <form className="space-y-6">

        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="text-xs text-gray-500 tracking-wider">
              FULL NAME
            </label>
            <input
              type="text"
              placeholder="Enter Your Name"
              className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 tracking-wider">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

        </div>


        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="text-xs text-gray-500 tracking-wider">
              PHONE NUMBER
            </label>
            <input
              type="text"
              placeholder="+(00) 000 000 000 0"
              className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 tracking-wider">
              SUBJECT
            </label>
            <select className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>Select your services</option>
              <option>UI/UX Design</option>
              <option>Web Development</option>
              <option>Branding</option>
            </select>
          </div>

        </div>


        <div>
          <label className="text-xs text-gray-500 tracking-wider">
            MESSAGE
          </label>
          <textarea
            rows="5"
            placeholder="Type Here"
            className="w-full mt-2 p-3 rounded-lg bg-[#f4f4f4] focus:outline-none focus:ring-2 focus:ring-orange-500"
          ></textarea>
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
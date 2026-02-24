export default function Team() {
  const members = [
    {
      name: "Chandrashekhar Kushwah ",
      role: "FOUNDER",
      img: "/images/team1.jpeg",
    },
    {
      name: "Rahul Rathore",
      role: "CO-FOUNDER",
      img: "/images/team2.jpeg",
    },
    {
      name: "Gourav Pandey ",
      role: "Backend",
      img: "/images/gorav.jpg",
    },
    {
      name: "alfaiz  ",
      role: "DESIGNER",
      img: "/images/team4.jpg",
    },
  ];

  return (
    <section className="bg-[#f4f4f4] py-28">

      {/* heading */}
      <div className="text-center mb-20">
        <div className="text-orange-500 text-xl mb-3">✦</div>
        <h2 className="text-4xl font-semibold text-black">
          TEAMS
        </h2>
      </div>

      {/* grid */}
      <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-10">

        {members.map((m, i) => (
          <div key={i} className="group cursor-pointer">

            {/* image */}
            <div className="overflow-hidden rounded-2xl">
              <img
                src={m.img}
                alt={m.name}
                className="w-full h-[260px] object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* role */}
            <p className="text-xs tracking-widest left-1-translate-x-1/2 text-center text-orange-500 mt-5 mb-2">
              {m.role}
            </p>

            {/* name */}
            <h3 className="text-lg font-medium  left-1-translate-x-1/2 text-center text-black group-hover:text-orange-500 transition">
              {m.name}
            </h3>

          </div>
        ))}

      </div>
    </section>
  );
}
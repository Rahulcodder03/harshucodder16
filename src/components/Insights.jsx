export default function Insights() {
  const posts = [
    {
      date: "JUNE24, 2025",
      category: "TECH",
      title: "Aladdin: unlocking the magic of imaginative design top-notch",
      img: "/images/blog1.png",
    },
    {
      date: "JUNE20, 2025",
      category: "TECH",
      title: "Wonder Woman: harnessing strength and creativity in design",
      img: "/images/blog2.png",
    },
    {
      date: "JUNE18, 2025",
      category: "TECH",
      title: "The Crown: royal elegance in architectural design unrevealed",
      img: "/images/blog3.png",
    },
  ];

  return (
    <section className="bg-[#f4f4f4] py-28 px-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <div className="text-orange-500 text-2xl mb-3">✦</div>
            <h2 className="text-5xl font-semibold text-black">
              Company insights
            </h2>
          </div>

          <button className="border border-black px-6 py-3 rounded-xl text-black font-medium hover:bg-orange-500 hover:text-white transition">
            More News →
          </button>
        </div>

        {/* POSTS */}
        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <div key={i} className="group cursor-pointer">

              {/* IMAGE */}
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src={post.img}
                  alt="blog"
                  className="w-full h-[260px] object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* META */}
              <div className="flex gap-6 text-sm mb-4">
                <span className="text-orange-500 font-medium">
                  {post.date}
                </span>
                <span className="text-gray-600">{post.category}</span>
              </div>

              {/* TITLE */}
              <h3 className="text-xl text-black leading-snug transition duration-300 group-hover:text-orange-500">
                {post.title}
              </h3>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
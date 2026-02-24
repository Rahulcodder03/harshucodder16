import works1 from "/images/work1.png";
import works2 from "/images/work2.png";
import works3 from "/images/work3.png";
import works4 from "/images/work4.png";
import { Link } from "react-router-dom";

export default function Works() {

  const works = [
    {
      year: "2014",
      client: "PROJECT K ROVER",
      title: "Engineering Intelligence. Designing the Future.",
      img: works1,
      slug: "krover",
      
    },
    {
      year: "2015",
      client: "SABRIKAA",
      title: "Where Robotics Meets Human Expression",
      img: works2,
      slug: "sabrika",
    },
    {
      year: "2016",
      client: "KIYARA",
      title: "Intelligence at the Core.",
      img: works3,
      slug: "KIYARA",
    },
    {
      year: "2017",
      client: "CLEANSWEEP",
      title: "Everyday Automation, Reimagined.",
      img: works4,
      slug: "CLEANSWEEP",
    },
     {
      year: "2017",
      client: "MATIC ROBOT",
      title: "Intelligent Cleaning. Zero Effort.",
      img: works4,
      slug: "MATICROBOT",
    }, 
  ];

  return (
    <section className="bg-[#f3f3f3] py-28 px-8">

      <div className="max-w-7xl mx-auto">

        {/* TOP TITLE */}
        <div className="flex justify-between items-end mb-16">

          <h2 className="text-3xl font-semibold text-black flex items-center gap-3">
            <span className="text-orange-500 text-xl">✦</span>
            Selected works
          </h2>

          <p className="text-gray-400 max-w-md text-sm text-right">
            Industry-recognized AI & Robotics Lab, driven to amplify the value of your brand.
          </p>

        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">

          {works.map((work, index) => (
            <Link
              key={index}
              to={`/portfolio/${work.slug}`}
              className="group relative block cursor-pointer"
            >

              {/* NUMBER */}
              <span className="
                outline-number
                absolute
                -top-14
                -left-6
                text-[120px]
                leading-none
                pointer-events-none
                select-none
              ">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* IMAGE */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={work.img}
                  alt={work.title}
                  className="w-full h-[320px] object-cover rounded-xl transition duration-700 group-hover:scale-105"
                />
              </div>

              {/* META */}
              <div className="mt-6 text-xs tracking-widest text-gray-400 uppercase">
                {work.year} &nbsp;&nbsp; {work.client}
              </div>

              {/* TITLE */}
              <h3 className="mt-3 text-xl font-semibold text-black transition-colors duration-300 group-hover:text-orange-500">
                {work.title}
              </h3>

            </Link>
          ))}

        </div>

        {/* BUTTON */}
        <div className="text-center mt-20">
          <button className="
            border border-black px-8 py-3 rounded-lg
            text-black font-medium
            transition-all duration-300
            hover:bg-orange-500 hover:text-white hover:border-orange-500
          ">
            More Works →
          </button>
        </div>

      </div>
    </section>
  );
}
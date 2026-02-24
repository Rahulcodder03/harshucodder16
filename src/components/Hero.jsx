import Star from "./Star";
import Badge from "./Badge";
import Logos from "./Logos";

export default function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden min-h-screen flex items-center justify-center">

      {/* LEFT STAR */}
      <Star />

      <div className="relative w-full max-w-7xl mx-auto px-6 h-[90vh]">

        {/* CRAFTING (Behind Image) */}
        <h1
          className="
            absolute
            top-[16%]
            left-1/2
            -translate-x-1/2
            text-[clamp(40px,8vw,120px)]
            font-bold
            tracking-tight
            z-10
            pointer-events-none
          "
        >
          Build
        </h1>

        {/* HERO IMAGE */}
        <div
          className="
            absolute
            left-1/2
            top-[58%]
            -translate-x-1/2
            -translate-y-1/2
            z-20
          "
        >
          <img
            src="/images/robot.png"
            alt="robot"
            className="
              w-[260px]
              sm:w-[360px]
              md:w-[480px]
              lg:w-[600px]
              xl:w-[680px]
              select-none
            "
          />
        </div>

        {/* WEB3 */}
        <span
          className="
            absolute
            left-[8%]
            sm:left-[12%]
            top-[60%]
            text-[clamp(28px,6vw,110px)]
            font-semibold
            z-30
          "
        >
          Think
        </span>

        {/* THINGS */}
        <span
          className="
            absolute
            right-[8%]
            sm:right-[12%]
            top-[60%]
            text-[clamp(28px,6vw,110px)]
            font-semibold
            z-30
          "
        >
          Innovate
        </span>

        {/* BADGE */}
        <Badge />

        {/* LOGOS */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full z-30">
          <Logos />
        </div>

      </div>
    </section>
  );
}
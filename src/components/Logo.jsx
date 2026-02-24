export default function Logo() {
  return (
    <div className="fixed top-8 left-10 z-[9999] flex items-center gap-3 select-none">

      {/* orange icon */}
      <div className="w-7 h-7 bg-orange-600 rounded-sm rotate-45"></div>

      {/* brand name */}
      <span className="text-white font-semibold tracking-wider text-lg">
        GURUROBOS.
      </span>

    </div>
  );
}
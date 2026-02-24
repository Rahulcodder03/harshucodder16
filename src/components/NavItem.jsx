export default function NavItem({ label }) {
  return (
    <div className="relative group cursor-pointer text-sm font-semibold tracking-wide">

      {label}

      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-orange-600 transition-all duration-300 group-hover:w-full"></span>

    </div>
  );
}
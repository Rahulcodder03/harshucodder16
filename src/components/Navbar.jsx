import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* LOGO */}
      <div className="fixed top-6 left-6 z-50 text-white text-2xl font-bold">
        GURU<span className="text-orange-500">ROBOS</span>
      </div>

      {/* RIGHT NAV */}
      <div className="fixed top-6 right-6 z-50 ">

        {/* DESKTOP NAV */}
        <div
          className={`
            hidden md:flex items-center bg-white rounded-2xl shadow-2xl
            transition-all duration-500 ease-in-out
            ${open ? "px-6 py-3 gap-6" : "px-5 py-3 gap-4"}
          `}
        >
          {!open ? (
            <>
              <button
                onClick={() => setOpen(true)}
                className="text-black text-xl"
              >
                ☰
              </button>

              <Link
                to="/contact"
                className="bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-orange-700 transition"
              >
                Let’s talk
              </Link>
            </>
          ) : (
            <>
              <NavItem to="/" label="HOME" />
              <NavItem to="/about" label="ABOUT" />
              <NavItem to="/services" label="SERVICES" />
              <NavItem to="/portfolio" label="PORTFOLIO" />
              <NavItem to="/contact" label="CONTACT" />

              <button
                onClick={() => setOpen(false)}
                className="text-black text-xl"
              >
                ✕
              </button>

              <Link
                to="/contact"
                className="bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-orange-700 transition"
              >
                Let’s talk
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU ICON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? "✕" : "☰"}
        </button>

        {/* MOBILE SLIDE DOWN MENU */}
        <div
          className={`
            md:hidden absolute right-0 mt-6 w-30
            bg-black/95 backdrop-blur-lg text-white
            rounded-2xl shadow-2xl overflow-hidden
            transition-all duration-500 ease-in-out
            ${open ? "max-h-96 opacity-100 p-6" : "max-h-0 opacity-0 p-0"}
          `}
        >
          <div className="flex flex-col gap-4 font-medium text-sm">
            <MobileItem to="/" label="HOME" close={() => setOpen(false)} />
            <MobileItem to="/about" label="ABOUT" close={() => setOpen(false)} />
            <MobileItem to="/services" label="SERVICES" close={() => setOpen(false)} />
            <MobileItem to="/portfolio" label="SINGLE SERVICES" close={() => setOpen(false)} />
            <MobileItem to="/portfolio" label="PORTFOLIO" close={() => setOpen(false)} />
            <MobileItem to="/contact" label="CONTACT" close={() => setOpen(false)} />
          </div>
        </div>

      </div>
    </>
  );
}

/* DESKTOP NAV ITEM */
function NavItem({ to, label }) {
  return (
    <Link
      to={to}
      className="relative group text-black font-medium text-sm"
    >
      {label}
      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </Link>
  );
}

/* MOBILE NAV ITEM */
function MobileItem({ to, label, close }) {
  return (
    <Link
      to={to}
      onClick={close}
      className="relative group"
    >
      {label}
      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </Link>
  );
}